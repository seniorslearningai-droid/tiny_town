// Run against the actual offline page in a disposable Chrome profile.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const chrome =
  process.env.CHROME ||
  (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : 'google-chrome');
// Translate test calls only when comparing with the historical build.
const oldNames = {
  drawBuilding: 'bld',
  drawZoneModule: 'zMod',
  drawTechCampus: 'techLot',
  renderInspectorScene: 'inspPic2',
  drawPortObjects: 'portObj',
  drawWorldSlices: 'drawWorldG',
  frontTile: 'frontT',
  tilesByDepth: 'order',
  drawQueue: 'PQ',
  layoutDistrict: 'zLayout',
  utilityOutput: 'utilOut',
  scanDistricts: 'portsScan',
};
function run(html, reference = false) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'tinytown-'));
  try {
    const page = html.replace(
      '<script>',
      '<script>let seed = 452; Math.random = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);'
    );
    let tests = fs
      .readdirSync(__dirname)
      .filter((f) => f.endsWith('.browser.js') || (!reference && f.endsWith('.current.js')))
      .sort()
      .map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'))
      .join('\n');
    if (reference)
      tests = tests.replace(/\b\w+\b/g, (key) => (Object.hasOwn(oldNames, key) ? oldNames[key] : key));
    // Inject inside the game's shared scope after normal startup.
    const end = page.lastIndexOf('}', page.lastIndexOf('</script>'));
    const harness = [
      'function check(ok, label) { if (!ok) throw new Error(label); }',
      'const results = [];',
      'const benchmark = ' + process.argv.includes('--benchmark') + ';',
      'try {',
      tests,
      'check(cityOk("Test Valley"),"Saved city before reopening");',
      'localStorage.setItem(CUR,"Test Valley"); NOSAVE=1;',
      'results.push("PASS");',
      '} catch (err) { results.push(err.stack || String(err)); }',
      'document.body.textContent = "REPORT=" + encodeURIComponent(results.join("\\n")) + "=END";',
    ].join('\n');
    const file = path.join(temp, 'game.html');
    fs.writeFileSync(file, page.slice(0, end) + '\n' + harness + '\n' + page.slice(end));
    const launch = () =>
      execFileSync(
        chrome,
        [
          '--headless',
          '--disable-gpu',
          '--no-first-run',
          '--disable-background-networking',
          '--window-size=1200,800',
          '--user-data-dir=' + path.join(temp, 'profile'),
          '--dump-dom',
          pathToFileURL(file).href,
        ],
        {
          windowsHide: true,
          encoding: 'utf8',
          maxBuffer: 8000000,
          timeout: 60000,
          stdio: ['ignore', 'pipe', 'pipe'],
        }
      );
    const dom = launch();
    const report = dom.match(/<body[^>]*>REPORT=([^<]+?)=END/);
    if (!report) throw new Error('Game failed to start or did not reach the test harness');
    const output = decodeURIComponent(report[1]);
    if (!output.endsWith('\nPASS')) throw new Error(output);
    // Reopen the exact shipping HTML at the same file URL and profile.
    if (!reference) {
      fs.writeFileSync(file, html);
      const reopened = launch();
      if (!reopened.includes('<title>Test Valley · Tinytown</title>'))
        throw new Error('Offline reopen failed');
      console.log('Unmodified offline page reopened Test Valley');
    }
    return output.replace(/^Benchmark: (.+)\n/m, (_, stats) => {
      console.log((reference ? 'Reference' : 'Current') + ' draw times: ' + stats);
      return '';
    });
  } finally {
    fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5 });
  }
}
const current = run(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
console.log(current);
if (process.argv.includes('--compare')) {
  // Last build before moving the JavaScript into directories.
  const old = execFileSync('git', ['show', '458677e64a4ab6c2dd5e9544381378718c2f7b51:index.html'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 4000000,
    windowsHide: true,
  });
  require('node:assert/strict').equal(current, run(old, true));
  console.log('Matches the pre-refactor build in the same browser');
}
