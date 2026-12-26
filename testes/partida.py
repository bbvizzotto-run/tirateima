"""Joga partidas completas num navegador de verdade.

Uso: pip install playwright && playwright install chromium && python testes/partida.py
Para usar um Chrome já instalado: CHROME=/caminho/do/chrome python testes/partida.py
"""
import functools
import http.server
import os
import pathlib
import threading

from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent


class Quieto(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def joga(pg, alternativa):
    for _ in range(7):
        pg.wait_for_selector("#ops button:not([disabled])", timeout=15000)
        pg.locator(alternativa).first.click()
        pg.wait_for_selector("#ops em", timeout=15000)
        pg.wait_for_timeout(1750)
    pg.wait_for_selector("#fim h1", timeout=9000)
    return [int(b) for b in pg.locator("#fim .final b").all_inner_texts()]


srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quieto, directory=str(RAIZ)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{srv.server_port}/index.html"

with sync_playwright() as p:
    nav = p.chromium.launch(executable_path=os.environ.get("CHROME"))
    erros = []

    def abre(endereco=url, **opcoes):
        pg = nav.new_context(**opcoes).new_page()
        pg.on("pageerror", lambda e: erros.append(str(e)))
        pg.goto(endereco)
        pg.wait_for_function("document.querySelectorAll('.top').length > 6")
        pg.wait_for_timeout(500)
        return pg

    # 1. Tópico próprio, tudo certo e rápido: pontuação máxima.
    a = abre(viewport={"width": 1000, "height": 760})
    a.fill("#nick", "José da Lua")
    a.click("[data-a=editor]")
    a.fill("#tn", "Teste")
    a.fill("#tq", "\n".join(f"Pergunta {i}?|certa {i}|b|c|d" for i in range(8)))
    a.click("[data-a=grava]")
    a.click("[data-n=facil]")
    eu, _ = joga(a, "#ops button:has-text('certa')")
    assert 150 <= eu <= 160, eu

    # 2. Link de desafio: outro navegador abre o convite, enfrenta a gravação e vê a mesma pontuação.
    a.locator("#fim [data-a=casa]").click()
    a.click("[data-k=b]")
    a.click("[data-n=medio]")
    eu, _ = joga(a, "#ops button:nth-child(2)")
    link = a.inner_text("#cc")
    b = abre(link, viewport={"width": 360, "height": 720}, color_scheme="dark")
    assert b.evaluate("document.documentElement.scrollWidth") <= 360
    assert "Jose da Lua desafiou você em Bandeiras" in b.inner_text("#convite h1")
    assert "#" not in b.url
    b.fill("#nick2", "Ana")
    b.click("[data-a=aceita]")
    _, rival = joga(b, "#ops button:nth-child(1)")
    assert rival == eu, (rival, eu)
    assert "Conte para Jose da Lua" in b.inner_text("#fim .cod")

    # Abrir de novo o mesmo link não repete a partida; colar o link na tela inicial também funciona.
    b.goto(link)
    b.reload()
    b.goto(link)
    b.wait_for_selector("#convite h1:has-text('já jogou')")
    c = abre(link[:-30])
    assert "incompleto" in c.inner_text("#ecod")
    c.fill("#codigo", "olha só: " + link)
    c.click("#fcod button")
    c.wait_for_selector("#jogo:not([hidden])")

    # 3. O progresso continua depois de recarregar.
    a.reload()
    a.wait_for_timeout(500)
    assert "2 partidas" in a.inner_text("#placar")
    assert not erros, erros
    nav.close()
print("Tudo certo.")
