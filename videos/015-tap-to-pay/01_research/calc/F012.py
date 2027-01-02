"""F012: 100 - 100 * F001 / 100
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
print(round(100 - 100 * facts["F001"]["value"] / 100, 2))
