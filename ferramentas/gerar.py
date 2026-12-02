#!/usr/bin/env python3
"""Gera index.html, projetos.html e curriculo.html do site Recupere Minha Conta.

Fontes (pasta fonte/):
  base.css + extra.css  -> estilo.css
  guia-main.html        -> conteúdo principal do guia (index.html)
  guia-scripts.html     -> scripts do guia
  ecossistema.json      -> projetos do autor e currículo (mesma base dos outros sites)

Uso:  python3 ferramentas/gerar.py   (rodar na raiz do repositório)
"""
import json
import html
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
F = RAIZ / "fonte"
SITE = "https://recupereminhaconta.com.br"
UTM = "utm_source=recupereminhaconta&utm_medium=site&utm_campaign=projetos"
ESTE_PROJETO = "recupere-minha-conta"

eco = json.loads((F / "ecossistema.json").read_text(encoding="utf-8"))
# Projetos que não devem aparecer neste site (o ecossistema.json continua igual nos demais sites).
OCULTAR = {"th-numismatica"}
eco["projetos"] = [p for p in eco["projetos"] if p["id"] not in OCULTAR]
e = html.escape


def com_utm(url: str) -> str:
    if "recupereminhaconta.com.br" in url:
        return url
    return url + ("&" if "?" in url else "?") + UTM


def link_projeto(p) -> str:
    """No menu, cada projeto leva ao seu cartão na página Projetos."""
    if p["id"] == ESTE_PROJETO:
        return "./"
    return f"projetos.html#{p['id']}"


def cabecalho(atual: str) -> str:
    itens_proj = "".join(
        f'<li><a href="{link_projeto(p)}">{e(p["menu"])}</a></li>' for p in eco["projetos"]
    )
    def cur(nome):
        return ' aria-current="page"' if nome == atual else ""
    gaveta_proj = "".join(
        f'<li class="sub"><a href="{link_projeto(p)}">{e(p["menu"])}</a></li>' for p in eco["projetos"]
    )
    return f'''<header class="top" id="topo">
  <div class="wrap">
    <a class="brand" href="./" aria-label="Recupere Minha Conta, início">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect x="5" y="13" width="20" height="14" rx="3" fill="var(--accent)"/><path d="M10 13V9a5 5 0 0 1 9.6-2" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/><path d="M17 4l3 3-3.6 1.6" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="20" r="2.2" fill="var(--accent-ink)"/></svg>
      Recupere Minha Conta
    </a>
    <nav class="menu" aria-label="Navegação principal">
      <a href="./#triagem">Contas</a>
      <a href="./#outros">Outros golpes</a>
      <a href="./#golpes">Golpes</a>
      <a href="./#direitos">Provas e direitos</a>
      <a href="./#cartilha">Cartilha</a>
      <details class="drop">
        <summary{cur("projetos")}>Projetos</summary>
        <ul class="drop-menu">{itens_proj}<li><a class="todos" href="projetos.html">Ver todos os projetos</a></li></ul>
      </details>
      <a href="curriculo.html"{cur("curriculo")}>Currículo</a>
    </nav>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="gaveta">Menu</button>
  </div>
  <div class="gaveta" id="gaveta">
    <div class="wrap"><ul>
      <li><a href="./">Início do guia</a></li>
      <li><a href="./#triagem">Recuperar uma conta</a></li>
      <li><a href="./#outros">Outros golpes e crimes digitais</a></li>
      <li><a href="./#socorro">Primeiros passos</a></li>
      <li><a href="./#golpes">Golpes</a></li>
      <li><a href="./#direitos">Provas e direitos</a></li>
      <li><a href="./#prevencao">Prevenção</a></li>
      <li><a href="./#cartilha">Cartilha em PDF</a></li>
      <li><a href="./#duvidas">Dúvidas frequentes</a></li>
      <li class="grupo">Projetos do autor</li>
      {gaveta_proj}
      <li class="sub"><a href="projetos.html">Ver todos os projetos</a></li>
      <li class="grupo">O autor</li>
      <li><a href="curriculo.html">Currículo</a></li>
    </ul></div>
  </div>
</header>'''


def rodape() -> str:
    proj = "".join(
        f'<li><a href="{e(com_utm(p["url"]))}"' + ("" if p["id"] == ESTE_PROJETO else ' target="_blank" rel="noopener"')
        + f'>{e(p["menu"])}</a></li>'
        for p in eco["projetos"] if p["id"] != ESTE_PROJETO
    )
    return f'''<footer class="pe">
  <div class="wrap">
    <div class="pe-grade">
      <div>
        <p><b>Recupere Minha Conta</b> (recupereminhaconta.com.br): guia gratuito de recuperação de contas. Organização: Higor Vinicius Nogueira Jorge, Delegado de Polícia.</p>
        <p id="revisao"></p>
        <p id="credito-fotos"></p>
      </div>
      <div>
        <h3>Outros projetos do autor</h3>
        <ul>{proj}</ul>
      </div>
      <div>
        <h3>O autor</h3>
        <ul>
          <li><a href="curriculo.html">Currículo</a></li>
          <li><a href="projetos.html">Todos os projetos</a></li>
          <li><a href="{e(com_utm(eco["siteAutor"]))}" target="_blank" rel="noopener">higorjorge.com.br</a></li>
          <li><a href="cartilha/Cartilha-Recupere-Minha-Conta.pdf" download>Cartilha em PDF</a></li>
        </ul>
      </div>
    </div>
    <p>Este guia tem caráter orientativo e não substitui o atendimento da autoridade policial nem a assessoria jurídica para o caso concreto. As plataformas alteram nomes de menus com frequência: se um item não aparecer exatamente como descrito, procure a opção de nome equivalente na mesma área de segurança.</p>
  </div>
</footer>'''


SCRIPT_MENU = '''<script>
(function(){
  var h=document.getElementById("topo"), b=h&&h.querySelector(".menu-btn");
  if(b){b.addEventListener("click",function(){var a=h.classList.toggle("aberto");b.setAttribute("aria-expanded",a?"true":"false");b.textContent=a?"Fechar":"Menu";});
    h.querySelectorAll(".gaveta a").forEach(function(l){l.addEventListener("click",function(){h.classList.remove("aberto");b.setAttribute("aria-expanded","false");b.textContent="Menu";});});}
  document.addEventListener("click",function(ev){document.querySelectorAll("details.drop[open]").forEach(function(d){if(!d.contains(ev.target))d.removeAttribute("open");});});
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape")document.querySelectorAll("details.drop[open]").forEach(function(d){d.removeAttribute("open");});});
  document.querySelectorAll(".drop-menu a").forEach(function(l){l.addEventListener("click",function(){var d=l.closest("details");if(d)d.removeAttribute("open");});});
})();
</script>'''


def documento(titulo, descricao, caminho, atual, corpo, scripts="", imagem="img/abertura.jpg"):
    url = SITE + "/" + caminho
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(titulo)}</title>
<meta name="description" content="{e(descricao)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Recupere Minha Conta">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(descricao)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/{imagem}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b6e5a">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Crect x='5' y='13' width='20' height='14' rx='3' fill='%230b6e5a'/%3E%3Cpath d='M10 13V9a5 5 0 0 1 9.6-2' fill='none' stroke='%230b6e5a' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=JetBrains+Mono:wght@500&display=swap">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
{cabecalho(atual)}
{corpo}
{rodape()}
{scripts}
{SCRIPT_MENU}
</body>
</html>
'''


def pagina_projetos() -> str:
    cards = []
    for p in eco["projetos"]:
        aqui = p["id"] == ESTE_PROJETO
        url = "./" if aqui else com_utm(p["url"])
        alvo = "" if aqui else ' target="_blank" rel="noopener"'
        dest = "".join(f"<li>{e(d)}</li>" for d in p["destaques"])
        selo = '<span class="aqui">Você está aqui</span>' if aqui else ""
        cta = "Voltar ao guia" if aqui else p["cta"]
        seta = "" if aqui else "&nbsp;↗"
        cards.append(f'''<article class="projeto" id="{p["id"]}">
        <div class="projeto-img"><img src="img/projetos/{p["imagem"]}" alt="{e(p["alt"])}" width="960" height="504" loading="lazy">{selo}</div>
        <div class="projeto-corpo">
          <span class="sobretitulo">{e(p["etiqueta"])}</span>
          <h2>{e(p["nome"])}</h2>
          <p class="projeto-lema">{e(p["lema"])}</p>
          <p>{e(p["resumo"])}</p>
          <ul>{dest}</ul>
          <a class="btn-primario" href="{e(url)}"{alvo}>{e(cta)}{seta}</a>
        </div>
      </article>''')
    corpo = f'''<main>
  <div class="wrap">
    <section class="pagina-hero">
      <div class="trilha"><a href="./">Início</a> / Projetos</div>
      <span class="sobretitulo">Projetos de Higor Vinicius Nogueira Jorge</span>
      <h1>Projetos do autor</h1>
      <p class="lead">Além deste guia, o autor mantém outros projetos gratuitos e educativos, todos guiados pelo mesmo critério da investigação criminal: informação verificável, linguagem clara e utilidade prática. Conheça cada um deles.</p>
    </section>
    <div class="projetos-grade">
      {"".join(cards)}
    </div>
    <aside class="faixa-autor">
      <img src="img/higor-jorge.jpg" alt="Higor Vinicius Nogueira Jorge" width="600" height="800" loading="lazy">
      <div>
        <h2 style="font-size:1.2rem">Higor Vinicius Nogueira Jorge</h2>
        <p>Delegado de Polícia, professor e autor de mais de 100 livros sobre investigação criminal tecnológica, crimes cibernéticos e direito digital.</p>
      </div>
      <a class="btn-secundario" href="curriculo.html">Ver currículo</a>
    </aside>
  </div>
</main>'''
    return documento(
        "Projetos do autor | Recupere Minha Conta",
        "Conheça os projetos de Higor Vinicius Nogueira Jorge: Recupere Minha Conta, Sobrevivencialismo Moderno, Método PAR, A arquitetura da felicidade e Falsário Digital.",
        "projetos.html", "projetos", corpo, imagem="img/projetos/recupere-minha-conta.jpg")


def pagina_curriculo() -> str:
    c = eco["curriculo"]
    secoes = "".join(f'<section class="cv-secao"><h3>{e(s["titulo"])}</h3><p>{e(s["texto"])}</p></section>' for s in c["secoes"])
    tempo = "".join(f'<li><span class="ano">{e(t["ano"])}</span><h3>{e(t["titulo"])}</h3><p>{e(t["texto"])}</p></li>' for t in c["linhaDoTempo"])
    perfis = "".join(
        f'<a href="{e(com_utm(x["url"]) if "higorjorge" in x["url"] else x["url"])}" target="_blank" rel="noopener"><b>{e(x["nome"])} ↗</b><span>{e(x["descricao"])}</span></a>'
        for x in c["perfis"])
    corpo = f'''<main>
  <div class="wrap">
    <div class="trilha" style="padding-top:28px"><a href="./">Início</a> / Currículo</div>
    <section class="cv-topo">
      <div class="cv-foto"><img src="img/{c["foto"]}" alt="Retrato de {e(c["nome"])}" width="600" height="800"></div>
      <div class="cv-intro">
        <span class="cv-cargo">{e(c["cargo"])}</span>
        <h1>{e(c["nome"])}</h1>
        <p class="lead">{e(c["resumo"])}</p>
        <p>{e(c["apresentacao"])}</p>
        <div class="acoes-cartilha">
          <a class="btn-primario" href="{e(com_utm("https://www.higorjorge.com.br/?p=contato"))}" target="_blank" rel="noopener">Convidar para palestra ou capacitação ↗</a>
          <a class="btn-secundario" href="{e(com_utm("https://www.higorjorge.com.br/?p=livros"))}" target="_blank" rel="noopener">Ver os livros ↗</a>
        </div>
      </div>
    </section>
    <h2 class="secao-titulo">Formação e atuação</h2>
    <div class="cv-secoes">{secoes}</div>
    <h2 class="secao-titulo">Trajetória profissional</h2>
    <ol class="linha-tempo">{tempo}</ol>
    <h2 class="secao-titulo">Perfis e currículo acadêmico</h2>
    <div class="perfis">{perfis}</div>
  </div>
</main>'''
    return documento(
        "Currículo de Higor Vinicius Nogueira Jorge | Recupere Minha Conta",
        "Currículo de Higor Vinicius Nogueira Jorge, Delegado de Polícia, professor e escritor: formação, docência, produção editorial e trajetória profissional.",
        "curriculo.html", "curriculo", corpo, imagem="img/higor-jorge.jpg")


def pagina_guia() -> str:
    main = (F / "guia-main.html").read_text(encoding="utf-8")
    scripts = (F / "guia-scripts.html").read_text(encoding="utf-8")
    return documento(
        "Recupere Minha Conta: guia para vítimas de golpes e crimes digitais",
        "Guia gratuito para vítimas de golpes digitais: contas invadidas, Pix por golpe (MED), dinheiro que sumiu, celular controlado, perfil falso, sextorsão e mais. Com cartilha em PDF.",
        "", "guia", main, scripts)


(RAIZ / "estilo.css").write_text((F / "base.css").read_text(encoding="utf-8") + "\n" + (F / "extra.css").read_text(encoding="utf-8"), encoding="utf-8")
(RAIZ / "index.html").write_text(pagina_guia(), encoding="utf-8")
(RAIZ / "projetos.html").write_text(pagina_projetos(), encoding="utf-8")
(RAIZ / "curriculo.html").write_text(pagina_curriculo(), encoding="utf-8")
print("Gerados: index.html, projetos.html, curriculo.html, estilo.css")
