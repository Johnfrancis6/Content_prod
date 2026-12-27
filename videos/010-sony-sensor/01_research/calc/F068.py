"""F068: 39.1 / 2.9
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F001 = facts["F001"]["value"]
F002 = facts["F002"]["value"]
value = F001 / F002
print(round(value, 1))
