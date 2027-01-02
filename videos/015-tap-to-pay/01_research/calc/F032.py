"""F032: F007 / F031
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F007 = facts["F007"]["value"]
F031 = facts["F031"]["value"]
value = F007 / F031
print(round(value, 2))
