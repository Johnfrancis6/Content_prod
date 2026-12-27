"""F069: 220.4 / 109.9
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F006 = facts["F006"]["value"]
F008 = facts["F008"]["value"]
value = F006 / F008
print(round(value, 1))
