// Run against the actual offline page in a disposable Chrome profile.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const chrome = process.env.CHROME || (process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
  : process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'tinytown-'));
try {
  const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const tests = fs.readdirSync(__dirname).filter(f => f.endsWith('.browser.js')).sort()
    .map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
  // Inject inside the game's shared scope after normal startup.
  const end = page.lastIndexOf('}', page.lastIndexOf('</script>'));
  const harness = [
    'function check(ok, label) { if (!ok) throw new Error(label); }',
    'const results = [];',
    'try {', tests, 'results.push("PASS");',
    '} catch (err) { results.push(err.stack || String(err)); }',
    'document.body.textContent = "REPORT=" + encodeURIComponent(results.join("\\n")) + "=END";',
  ].join('\n');
  const file = path.join(temp, 'game.html');
  fs.writeFileSync(file, page.slice(0, end) + '\n' + harness + '\n' + page.slice(end));
  const dom = execFileSync(chrome, ['--headless', '--disable-gpu', '--no-first-run',
    '--disable-background-networking', '--window-size=1200,800', '--user-data-dir=' + path.join(temp, 'profile'),
    '--dump-dom', pathToFileURL(file).href],
    { windowsHide: true, encoding: 'utf8', maxBuffer: 8000000, timeout: 60000, stdio: ['ignore','pipe','pipe'] });
  const report = dom.match(/<body[^>]*>REPORT=([^<]+?)=END/);
  if (!report) throw new Error('Game failed to start or did not reach the test harness');
  const output = decodeURIComponent(report[1]);
  console.log(output);
  if (!output.endsWith('\nPASS')) process.exitCode = 1;
} finally {
  fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5 });
}
