import re
DOCS = {"complete": "Name: Sample Person\nReference: DEMO-104\nEmail: example@example.com", "missing": "Name: Sample Person\nEmail: example@example.com"}
def run(choice):
    if choice not in DOCS: raise ValueError("Unknown scenario")
    text = DOCS[choice]
    fields = {}
    for name in ("Name", "Reference"):
        match = re.search(r"^" + name + r":\s*(.+)$", text, re.MULTILINE)
        fields[name.lower()] = {"value": match.group(1) if match else None, "evidence": match.group(0) if match else None}
    return {"fields": fields, "redacted_document": re.sub(r"[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}", "[EMAIL]", text), "review_required": any(v["value"] is None for v in fields.values())}
