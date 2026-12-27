"""Joga partidas completas num navegador de verdade.

Uso: pip install playwright && playwright install chromium && python testes/partida.py
Para usar um Chrome já instalado: CHROME=/caminho/do/chrome python testes/partida.py
"""
import functools
import http.server
import os
import pathlib
import re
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
    a.click("#tops [data-k=b]")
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

    # 4. Partida mista: marcar tópicos, jogar, mandar o link e enfrentar a mesma mistura.
    d = abre(viewport={"width": 360, "height": 720})
    d.fill("#nick", "Bia")
    d.click("[data-a=junta]")
    d.click("#tops [data-k=b]")
    d.click("#tops [data-k=c]")
    d.click("#tops [data-k=b]")
    d.click("#tops [data-k=b]")
    d.click("[data-a=grupo][data-i='1']")
    assert d.inner_text("#bq") == "6 tópicos: Capitais, Bandeiras e mais 4", d.inner_text("#bq")
    d.click("[data-a=vai]")
    assert d.inner_text("#topico h1") == "Partida mista"
    assert d.locator("#topico .mt span").count() == 6
    d.click("[data-n=facil]")
    eu, _ = joga(d, "#ops button:nth-child(3)")
    assert d.locator("#fim .xt li").count() == 6
    link = d.inner_text("#cc")
    e = abre(link)
    assert e.inner_text("#convite h1") == "Bia desafiou você em Bandeiras de cidades, Bandeiras e mais 4", e.inner_text("#convite h1")
    e.click("[data-a=aceita]")
    _, rival = joga(e, "#ops button:nth-child(1)")
    assert rival == eu, (rival, eu)
    perguntas = [x.locator("#fim .rev li b").all_inner_texts() for x in (d, e)]
    assert perguntas[0] == perguntas[1] and len(perguntas[0]) == 7
    d.locator("#fim [data-a=casa]").click()
    assert not d.is_visible("#barra")

    # Tópicos aleatórios: sete tópicos diferentes por partida, outros sete na seguinte, e o link repete a mesma partida.
    d.click("[data-a=sorte]")
    d.click("[data-n=facil]")
    eu, _ = joga(d, "#ops button:nth-child(2)")
    antes = d.locator("#fim .xt li b").all_inner_texts()
    assert len(set(antes)) == 7, antes
    link = d.inner_text("#cc")
    d.click("[data-a=denovo]")
    joga(d, "#ops button:nth-child(2)")
    assert not set(antes) & set(d.locator("#fim .xt li b").all_inner_texts())
    e = abre(link)
    e.click("[data-a=aceita]")
    _, rival = joga(e, "#ops button:nth-child(1)")
    assert rival == eu, (rival, eu)
    d.locator("#fim [data-a=topico]").click()
    assert "Seu recorde" in d.inner_text("#topico .cab")
    d.click("#topico [data-a=eu]")
    d.wait_for_selector("#ops button", timeout=9000)
    d.click("[data-a=desistir]")
    assert d.inner_text("#topico h1") == "Tópicos aleatórios"
    d.click("#topico [data-a=casa]")

    # 5. Visual sóbrio: liga pelo botão ou pelo endereço, fica guardado e não muda a partida.
    d.click("#bvis")
    d.reload()
    d.wait_for_timeout(400)
    assert d.evaluate("document.documentElement.classList.contains('sob')")
    f = abre(url + "#sobrio", viewport={"width": 360, "height": 640})
    assert f.evaluate("document.documentElement.scrollWidth") <= 360
    f.click("#tops [data-k=h]")
    f.click("[data-n=medio]")
    eu, rival = joga(f, "#ops button:nth-child(4)")
    assert 0 <= eu <= 160 and 0 <= rival <= 160

    # 6. Imagem do placar: aparece no fim, no tamanho certo, e vai para o compartilhamento do celular com o texto.
    f.wait_for_selector("#plim img", timeout=15000)
    assert f.evaluate("(i => [i.naturalWidth, i.naturalHeight])(document.querySelector('#plim img'))") == [1080, 1350]
    f.locator("#fim [data-a=casa]").click()
    f.evaluate("() => { navigator.canShare = () => true; navigator.share = async d => { window.enviado = [d.files[0].type, d.files[0].size > 20000, d.text] } }")
    f.click("#tops [data-k=B]")
    f.click("[data-n=medio]")
    eu, rival = joga(f, "#ops button:nth-child(1)")
    f.click("[data-a=mandaPlacar]")
    f.wait_for_function("window.enviado")
    tipo, cheio, frase = f.evaluate("window.enviado")
    assert tipo == "image/png" and cheio and f"Eu {eu}, Máquina Prata {rival}" in frase and "#tt-" in frase, frase
    f.locator("#fim [data-a=casa]").click()
    assert re.match(r"Nível \d+, \w+", f.locator("#tops [data-k=h] small").inner_text())
    assert f.locator("#painel b").nth(1).inner_text() == "2"
    f.click("#rapido [data-a=ja] >> nth=0")
    f.wait_for_selector("#ops button", timeout=9000)
    f.click("[data-a=desistir]")
    f.click("#topico [data-a=casa]")
    f.click("#bvis")
    assert "Novato" in f.locator("#tops [data-k=h] small").inner_text() or "Curioso" in f.locator("#tops [data-k=h] small").inner_text()
    assert not f.evaluate("document.documentElement.classList.contains('sob')")
    assert not erros, erros
    nav.close()
print("Tudo certo.")
