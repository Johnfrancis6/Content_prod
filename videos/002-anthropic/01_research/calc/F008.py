"""F008: ipo_gross_with_option_bn + private_placement_bn
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F005 = facts["F005"]["value"]
F006 = facts["F006"]["value"]
value = F005 / 1e9 + F006
print(round(value, 1))
