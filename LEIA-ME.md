# Recupere Minha Conta

Guia gratuito para recuperar contas invadidas ou perdidas: https://recupereminhaconta.com.br

## Estrutura

- `index.html`, `projetos.html`, `curriculo.html` e `estilo.css` são **gerados**. Não edite à mão.
- `fonte/guia-main.html` e `fonte/guia-scripts.html`: conteúdo e lógica da página do guia.
- `fonte/base.css` e `fonte/extra.css`: estilo.
- `fonte/ecossistema.json`: projetos do autor e currículo. É a mesma base usada nos sites
  TH Numismática, Sobrevivencialismo Moderno e A arquitetura da felicidade. Neste site, a TH
  Numismática fica oculta (lista OCULTAR em ferramentas/gerar.py).
- `conteudo.js`: roteiros de recuperação, golpes, direitos, perguntas e glossário.
- `cartilha/`: cartilha em PDF. `img/`: fotografias.

## Como atualizar

1. Altere o arquivo de fonte correspondente.
2. Rode `python3 ferramentas/gerar.py` na raiz do repositório.
3. Faça commit e push para `main`. O GitHub Pages publica em poucos minutos.
