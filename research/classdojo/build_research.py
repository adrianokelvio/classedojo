"""Rebuild the local research bundle from reviewed Markdown and screenshot catalogs."""
from pathlib import Path
import csv
import json
import os
import re

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent.parent
manifest = json.loads((ROOT / "screenshots/manifest.json").read_text())
catalog = []
for part in sorted((ROOT / "screenshots").glob("catalog-*-*.json")):
    catalog.extend(json.loads(part.read_text()))
catalog.sort(key=lambda r: r["index"])
assert [r["index"] for r in catalog] == list(range(1, 148))
for row in catalog:
    source = manifest[row["index"] - 1]
    assert row["file"] == source["file"]
    assert Path(source["path"]).is_file()
    assert (ROOT / "screenshots/previews" / row["file"]).is_file()
    row["originalPath"] = source["path"]
(ROOT / "screenshots/catalog-completo.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=2))
with (ROOT / "screenshots/catalog-completo.csv").open("w", newline="", encoding="utf-8-sig") as stream:
    writer = csv.DictWriter(stream, fieldnames=list(catalog[0]))
    writer.writeheader()
    writer.writerows(catalog)
data = json.dumps(catalog, ensure_ascii=False).replace("</", "<\\/")
template = (ROOT / "atlas-template.html").read_text()
assert template.count("__DATA__") == 1
(ROOT / "atlas-telas.html").write_text(template.replace("__DATA__", data))

chapters = [
    PROJECT / "competitor-profiles/classdojo.md",
    ROOT / "01-produto-papeis.md",
    ROOT / "02-negocio-assinaturas.md",
    ROOT / "03-brasil-concorrencia.md",
    ROOT / "04-mascotes-engajamento.md",
    ROOT / "05-proposta-brasil.md",
    ROOT / "07-telas-001-050.md",
    ROOT / "08-telas-051-100.md",
    ROOT / "09-telas-101-147.md",
]
def rebase_links(text, source):
    def substitute(match):
        label, target = match.groups()
        if target.startswith(("http:", "https:", "mailto:", "#", "/")):
            return match.group(0)
        path, sep, fragment = target.partition("#")
        rebased = os.path.relpath((source.parent / path).resolve(), ROOT)
        return f"[{label}]({rebased}{sep}{fragment})"
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", substitute, text)

intro = """# Pesquisa completa ClassDojo e proposta para o Brasil

**Data: 18/10/2026 · Foco confirmado: educação infantil e anos iniciais.**

Este documento reúne a síntese estratégica, os cinco capítulos da pesquisa e a leitura dos três blocos de capturas. Fatos públicos, elementos vistos nas imagens e hipóteses para o novo produto estão identificados separadamente. As imagens são referência de experiência; não comprovam preço atual ou cobertura de todos os perfis.

- [Abrir atlas pesquisável das 147 capturas](atlas-telas.html)
- [Abrir matriz de 44 funcionalidades](06-matriz-funcionalidades.csv)
- [Abrir catálogo completo de imagens](screenshots/catalog-completo.csv)

As recomendações passaram por revisão independente de consistência de produto, negócio e adaptação brasileira. Nenhuma conta, compra, teste de assinatura ou contato com terceiros foi realizado. As capturas foram processadas localmente.
"""
parts = [intro]
for position, chapter in enumerate(chapters, 1):
    assert chapter.is_file(), chapter
    parts.append(f"\n\n---\n\nParte {position} de {len(chapters)}\n\n" + rebase_links(chapter.read_text(), chapter))
(ROOT / "RELATORIO-COMPLETO.md").write_text("".join(parts))

urls = set()
for chapter in chapters:
    urls.update(re.findall(r"https?://[^\s)<>]+", chapter.read_text()))
(ROOT / "fontes-publicas.txt").write_text("\n".join(sorted(urls)) + "\n")
summary = json.loads((ROOT / "verificacao.json").read_text()) if (ROOT / "verificacao.json").exists() else {}
summary.update({"captures": len(catalog), "modules_in_catalog": len({r["module"] for r in catalog}), "public_source_urls": len(urls), "chapters": len(chapters), "all_preview_files_exist": True})
(ROOT / "verificacao.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2))
print(json.dumps(summary, ensure_ascii=False))
