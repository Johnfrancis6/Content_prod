"""F051: series_H_price / series_A_price
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F050 = facts["F050"]["value"]
F049 = facts["F049"]["value"]
value = F050 / F049
print(round(value, 0))
