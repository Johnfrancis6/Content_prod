"""F054: ipo_price / amazon_2023_conversion_price
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F001 = facts["F001"]["value"]
F053 = facts["F053"]["value"]
value = F001 / F053
print(round(value, 1))
