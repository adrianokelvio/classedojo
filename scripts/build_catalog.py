"""Valida os catálogos editoriais e gera a fonte de navegação dos frontends."""
from pathlib import Path
import csv
import json
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs/classoss/planejamento/catalogos"
FIELDS = "id,papel,superficie,modulo,tela,objetivo,entrada,acao_principal,componentes_campos,regras_permissoes,estados_excecoes,saida,prioridade,dependencias,criterio_aceite".split(",")
rows, ids = [], set()
for source in sorted(SOURCE.glob("*.csv")):
    if source.name == "todas-as-telas.csv":
        continue
    reader = csv.DictReader(source.open(encoding="utf-8-sig", newline=""))
    if reader.fieldnames != FIELDS:
        raise ValueError("Colunas incorretas em " + str(source))
    for row in reader:
        if not all((row.get(field) or "").strip() for field in FIELDS):
            raise ValueError("Campo vazio: " + str(row.get("id")))
        if row["id"] in ids:
            raise ValueError("ID duplicado: " + row["id"])
        if row["prioridade"] not in ["P0", "P1", "P2"]:
            raise ValueError("Prioridade inválida: " + row["id"])
        ids.add(row["id"])
        rows.append(row)
rows.sort(key=lambda row: row["id"])
if not rows:
    raise ValueError("Catálogo vazio")
target = ROOT / "packages/core/src/catalog.generated.json"
target.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
with (SOURCE / "todas-as-telas.csv").open("w", encoding="utf-8", newline="") as output:
    writer = csv.DictWriter(output, fieldnames=FIELDS)
    writer.writeheader()
    writer.writerows(rows)
summary = {"total": len(rows), "por_prefixo": dict(Counter(row["id"].split("-")[0] for row in rows)), "por_prioridade": dict(Counter(row["prioridade"] for row in rows))}
(SOURCE.parent / "catalogo-resumo.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps(summary, ensure_ascii=False))
