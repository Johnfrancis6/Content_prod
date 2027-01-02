"""F057: F056 percent of 100 + 0.15
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F056 = facts["F056"]["value"]
value = F056 + 0.15
print(round(value, 2))
