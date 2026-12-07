// Builds reports/summary.md and reports/summary.html from Playwright's JSON results.
const fs = require('fs');
const path = require('path');

const input = path.join(__dirname, '..', 'test-results', 'results.json');
const outDir = path.join(__dirname, '..', 'reports');
const data = JSON.parse(fs.readFileSync(input, 'utf8'));

const rows = [];
(function walk(suite, file) {
  const f = suite.file || file;
  for (const spec of suite.specs || []) {
    for (const t of spec.tests) {
      const r = t.results[t.results.length - 1] || {};
      rows.push({
        file: f,
        title: spec.title,
        project: t.projectName,
        status: t.status,
        ms: r.duration || 0,
      });
    }
  }
  for (const s of suite.suites || []) walk(s, f);
})({ suites: data.suites }, '');

const count = (s) => rows.filter((r) => r.status === s).length;
const total = rows.length;
const passed = count('expected');
const failed = count('unexpected');
const flaky = count('flaky');
const skipped = count('skipped');
const rate = total ? ((passed / total) * 100).toFixed(1) : '0';
const duration = (data.stats?.duration / 1000 || 0).toFixed(1);

const byProject = {};
for (const r of rows) {
  byProject[r.project] ||= { total: 0, passed: 0 };
  byProject[r.project].total++;
  if (r.status === 'expected') byProject[r.project].passed++;
}
const slowest = [...rows].sort((a, b) => b.ms - a.ms).slice(0, 5);
const generated = new Date().toISOString();

const md = `# Test Execution Summary

Generated: ${generated}

| Metric | Value |
| --- | --- |
| Total | ${total} |
| Passed | ${passed} |
| Failed | ${failed} |
| Flaky | ${flaky} |
| Skipped | ${skipped} |
| Pass rate | ${rate}% |
| Duration | ${duration}s |

## By browser / device

| Project | Passed | Total |
| --- | --- | --- |
${Object.entries(byProject)
  .map(([p, v]) => `| ${p} | ${v.passed} | ${v.total} |`)
  .join('\n')}

## Slowest tests

| Test | Project | Time (ms) |
| --- | --- | --- |
${slowest.map((r) => `| ${r.title} | ${r.project} | ${r.ms} |`).join('\n')}

## Failures

${
  rows
    .filter((r) => r.status === 'unexpected')
    .map((r) => `- [${r.project}] ${r.file} › ${r.title}`)
    .join('\n') || 'None'
}
`;

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Test Summary</title>
<style>body{font-family:system-ui;margin:2rem;max-width:900px}table{border-collapse:collapse;width:100%;margin:1rem 0}
td,th{border:1px solid #ccc;padding:6px 10px;text-align:left}.pass{color:#0a7d33}.fail{color:#c00}</style></head><body>
<h1>Test Execution Summary</h1><p>Generated: ${generated}</p>
<p><b class="${failed ? 'fail' : 'pass'}">${passed}/${total} passed (${rate}%)</b> &middot; ${failed} failed &middot; ${flaky} flaky &middot; ${skipped} skipped &middot; ${duration}s</p>
<h2>By browser / device</h2><table><tr><th>Project</th><th>Passed</th><th>Total</th></tr>
${Object.entries(byProject)
  .map(([p, v]) => `<tr><td>${p}</td><td>${v.passed}</td><td>${v.total}</td></tr>`)
  .join('')}</table>
<h2>All tests</h2><table><tr><th>File</th><th>Test</th><th>Project</th><th>Status</th><th>ms</th></tr>
${rows
  .map(
    (r) =>
      `<tr><td>${r.file}</td><td>${r.title}</td><td>${r.project}</td><td class="${r.status === 'expected' ? 'pass' : 'fail'}">${r.status}</td><td>${r.ms}</td></tr>`,
  )
  .join('')}</table></body></html>`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'summary.md'), md);
fs.writeFileSync(path.join(outDir, 'summary.html'), html);
console.log(`Summary: ${passed}/${total} passed, ${failed} failed -> reports/summary.{md,html}`);
