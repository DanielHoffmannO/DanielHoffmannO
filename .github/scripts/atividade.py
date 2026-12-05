"""Atualiza no README a lista de repositórios mexidos recentemente (API pública do GitHub)."""
import json
import os
import pathlib
import re
import urllib.request

USUARIO = "DanielHoffmannO"
FORA = {"DanielHoffmannO", "daniel-chat-api", "BingoDosClassificadosAutomotivos"}
QUANTOS = 5

pedido = urllib.request.Request(
    f"https://api.github.com/users/{USUARIO}/repos?per_page=100&sort=pushed",
    headers={"Accept": "application/vnd.github+json", "User-Agent": "readme-atividade"},
)
if os.environ.get("GITHUB_TOKEN"):
    pedido.add_header("Authorization", "Bearer " + os.environ["GITHUB_TOKEN"])
with urllib.request.urlopen(pedido, timeout=30) as resposta:
    repos = json.load(resposta)

repos = [r for r in repos if not r["fork"] and not r["private"] and r["name"] not in FORA][:QUANTOS]
if not repos:
    raise SystemExit("API sem repositórios; README mantido")

linhas = ["| Repositório | Linguagem | Último envio |", "|---|---|---|"]
for r in repos:
    data = "/".join(reversed(r["pushed_at"][:10].split("-")))
    linhas.append(f"| [{r['name']}]({r['html_url']}) | {r['language'] or '-'} | {data} |")
bloco = "<!-- atividade:inicio -->\n" + "\n".join(linhas) + "\n<!-- atividade:fim -->"

readme = pathlib.Path("README.md")
texto, trocas = re.subn(r"<!-- atividade:inicio -->.*?<!-- atividade:fim -->", lambda _: bloco, readme.read_text(encoding="utf-8"), flags=re.S)
if trocas != 1:
    raise SystemExit("marcadores de atividade não encontrados no README")
readme.write_text(texto, encoding="utf-8")
