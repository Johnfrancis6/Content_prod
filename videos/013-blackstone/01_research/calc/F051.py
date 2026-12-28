"""F051: (F049 + F050) / F001 * 100
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F049 = facts["F049"]["value"]
F050 = facts["F050"]["value"]
F001 = facts["F001"]["value"]
print(round((F049 + F050) / F001 * 100, 0))
