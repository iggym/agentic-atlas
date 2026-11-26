import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const js = readFileSync('app.js', 'utf8');

test('essential page and companion files exist', () => {
  for (const id of ['standards','dossier','files','token-count','trace-steps','trace-detail','skill-form','skill-output','lint-output','copy','download']) assert.match(html, new RegExp(`id="${id}"`));
  for (const file of ['styles.css','llms.txt','llms-full.txt','AGENTS.md']) assert.ok(readFileSync(file, 'utf8').length > 100);
});

test('skill builder safely quotes metadata and validates inputs', () => {
  const elements = Object.fromEntries(['skill-name','skill-description','skill-steps','skill-guardrails','skill-output','lint-output'].map(id => [id, {value:'', textContent:''}]));
  elements['skill-name'].value='weekly-synthesis';
  elements['skill-description'].value='Use for "weekly" summaries\nand updates';
  elements['skill-steps'].value='Summarize the notes.';
  const start=js.indexOf('function buildSkill()');
  const end=js.indexOf("$('skill-form').addEventListener",start);
  const context={document:{getElementById:id=>elements[id]}};
  vm.createContext(context);
  vm.runInContext('const $ = id => document.getElementById(id);\n'+js.slice(start,end)+'\nupdateSkill();', context);
  assert.match(elements['skill-output'].textContent, /description: "Use for \\"weekly\\" summaries\\nand updates"/);
  assert.match(elements['lint-output'].textContent, /Basic checks passed/);
  elements['skill-name'].value='Bad name';
  vm.runInContext('updateSkill()',context);
  assert.match(elements['lint-output'].textContent, /lowercase/);
});
