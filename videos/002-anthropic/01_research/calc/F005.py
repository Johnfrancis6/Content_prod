"""F005: total_ipo_shares * ipo_price
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F004 = facts["F004"]["value"]
F001 = facts["F001"]["value"]
value = F004 * F001
print(round(value, 0))
