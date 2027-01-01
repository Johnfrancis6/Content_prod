"""F060: F058 - F059
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F058 = facts["F058"]["value"]
F059 = facts["F059"]["value"]
value = F058 - F059
print(round(value, 2))
