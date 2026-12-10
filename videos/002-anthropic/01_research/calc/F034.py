"""F034: revenue_2025 / revenue_2024
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F024 = facts["F024"]["value"]
F023 = facts["F023"]["value"]
value = F024 / F023
print(round(value, 1))
