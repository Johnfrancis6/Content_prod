"""F059: F016 - 1.40 (low end of rewards, F017)
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F016 = facts["F016"]["value"]
value = F016 - 1.40
print(round(value, 2))
