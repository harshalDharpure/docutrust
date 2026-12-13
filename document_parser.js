/* Synthetic text parsing runs only in the visitor's browser. */
function parseSyntheticText(text) {
  const fields = {};
  for (const name of ['Name', 'Reference']) {
    const match = text.match(new RegExp('^' + name + ':[ \\t]*([^\\r\\n]+)$', 'mi'));
    const value = match ? match[1].trim() : '';
    fields[name.toLowerCase()] = value || null;
  }
  const redacted = text.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '[EMAIL]');
  return {fields, redacted_text: redacted, review_required: Object.values(fields).some(value => value === null)};
}

if (typeof module !== 'undefined') module.exports = {parseSyntheticText};
if (typeof document !== 'undefined') {
  const form = document.querySelector('#local-file-form');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const output = document.querySelector('#local-file-result');
    const file = document.querySelector('#local-file').files[0];
    if (!file || !file.name.toLowerCase().endsWith('.txt') || file.size > 32768) {
      output.textContent = 'Choose a synthetic .txt file no larger than 32 KB.';
      return;
    }
    try {
      const result = parseSyntheticText(await file.text());
      output.textContent = `Name: ${result.fields.name || 'Not found'}\nReference: ${result.fields.reference || 'Not found'}\nManual review needed: ${result.review_required ? 'Yes' : 'No'}\n\nRedacted text:\n${result.redacted_text}`;
    } catch {
      output.textContent = 'The file could not be read. Please try another synthetic text file.';
    }
  });
}
