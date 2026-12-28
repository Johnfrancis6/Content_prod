"""F012: F007 / (F004 + F005 - F006) * 100
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F007 = facts["F007"]["value"]
F004 = facts["F004"]["value"]
F005 = facts["F005"]["value"]
F006 = facts["F006"]["value"]
print(round(F007 / (F004 + F005 - F006) * 100, 0))
