const test = require('node:test');
const assert = require('node:assert/strict');
const {parseSyntheticText} = require('./document_parser.js');
const vm = require('node:vm');
const fs = require('node:fs');

test('extracts fields and masks a synthetic email', () => {
  const result = parseSyntheticText('Name: Example Person\nReference: DEMO-42\nEmail: example@example.com');
  assert.equal(result.fields.name, 'Example Person');
  assert.equal(result.fields.reference, 'DEMO-42');
  assert.equal(result.review_required, false);
  assert.match(result.redacted_text, /\[EMAIL\]/);
  assert.doesNotMatch(result.redacted_text, /example@example\.com/);
});

test('missing fields trigger review and cannot absorb the next line', () => {
  const result = parseSyntheticText('Name:\nEmail: example@example.com');
  assert.equal(result.fields.name, null);
  assert.equal(result.fields.reference, null);
  assert.equal(result.review_required, true);
});

test('browser handler reads only a small text file and displays redacted results', async () => {
  let submit;
  const output = {textContent: ''};
  const input = {files: [{name: 'fictional.txt', size: 60, text: async () => 'Name: Sample\nReference: DEMO\nEmail: sample@example.com'}]};
  const form = {addEventListener: (event, callback) => { assert.equal(event, 'submit'); submit = callback; }};
  const document = {querySelector: selector => ({'#local-file-form': form, '#local-file-result': output, '#local-file': input})[selector]};
  vm.runInNewContext(fs.readFileSync('document_parser.js', 'utf8'), {document});
  await submit({preventDefault() {}});
  assert.match(output.textContent, /Name: Sample/);
  assert.match(output.textContent, /\[EMAIL\]/);
  assert.doesNotMatch(output.textContent, /sample@example\.com/);
  input.files = [{name: 'large.txt', size: 32769, text: () => { throw new Error('must not read'); }}];
  await submit({preventDefault() {}});
  assert.match(output.textContent, /no larger than 32 KB/);
});
