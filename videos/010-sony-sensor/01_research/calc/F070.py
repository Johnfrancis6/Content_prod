"""F070: 357.3 / 150.7
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F015 = facts["F015"]["value"]
F017 = facts["F017"]["value"]
value = F015 / F017
print(round(value, 1))
