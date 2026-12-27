"""F045: 1593.87 / 157.20
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F002 = facts["F002"]["value"]
F001 = facts["F001"]["value"]
value = F002 / F001
print(round(value, 1))
