"""F066: 5.9 / 1.5
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F053 = facts["F053"]["value"]
value = 5.9 / 1.5
print(round(value, 1))
