"""F071: 357.3 / 2151.5 * 100
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F015 = facts["F015"]["value"]
F014 = facts["F014"]["value"]
value = F015 / F014 * 100
print(round(value, 1))
