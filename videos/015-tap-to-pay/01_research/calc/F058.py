"""F058: 100 * (5 * F056 / 100 + 0.15) / 5
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F056 = facts["F056"]["value"]
value = 100 * (5 * F056 / 100 + 0.15) / 5
print(round(value, 1))
