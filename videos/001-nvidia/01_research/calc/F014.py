"""F014: IPO price per share × shares offered
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F012 = facts["F012"]["value"]
F013 = facts["F013"]["value"]
value = F012 * F013
print(round(value, 0))
