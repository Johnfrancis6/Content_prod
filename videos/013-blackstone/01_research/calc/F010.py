"""F010: F007 / (F002 * 1000) * 100
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F007 = facts["F007"]["value"]
F002 = facts["F002"]["value"]
print(round(F007 / (F002 * 1000) * 100, 2))
