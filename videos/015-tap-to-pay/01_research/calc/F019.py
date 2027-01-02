"""F019: 100 * F015 / F018
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F015 = facts["F015"]["value"]
F018 = facts["F018"]["value"]
value = 100 * F015 / F018
print(round(value, 2))
