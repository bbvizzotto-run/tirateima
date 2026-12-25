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

    def abre(**opcoes):
        pg = nav.new_context(**opcoes).new_page()
        pg.on("pageerror", lambda e: erros.append(str(e)))
        pg.goto(url)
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

    # 2. Desafio por código: outro navegador enfrenta a gravação e vê a mesma pontuação.
    a.locator("#fim [data-a=casa]").click()
    a.click("[data-k=b]")
    a.click("[data-n=medio]")
    eu, _ = joga(a, "#ops button:nth-child(2)")
    codigo = a.inner_text("#cc")
    b = abre(viewport={"width": 360, "height": 720}, color_scheme="dark")
    assert b.evaluate("document.documentElement.scrollWidth") <= 360
    b.fill("#codigo", codigo)
    b.click("#fcod button")
    _, rival = joga(b, "#ops button:nth-child(1)")
    assert rival == eu, (rival, eu)

    # 3. O progresso continua depois de recarregar.
    a.reload()
    a.wait_for_timeout(500)
    assert "2 partidas" in a.inner_text("#placar")
    assert not erros, erros
    nav.close()
print("Tudo certo.")
