// Exercise the build in isolation, including failure paths.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const cwd = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'tinytown-build-'));
const write = (file, data) => fs.writeFileSync(path.join(cwd, file), data);
const output = () => fs.readFileSync(path.join(cwd, 'index.html'), 'utf8');
function run(error) {
  const result = spawnSync(process.execPath, ['build.js'], { cwd, encoding: 'utf8' });
  if (!error) assert.equal(result.status, 0, result.stderr);
  else {
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, error);
  }
}
try {
  fs.copyFileSync(path.resolve(__dirname, '../build.js'), path.join(cwd, 'build.js'));
  fs.mkdirSync(path.join(cwd, 'src/js/z'), { recursive: true });
  write('src/page.html', '/*@STYLE@*//*@SCRIPT@*/');
  write('src/style.css', '');
  write('src/js/z/first.js', '{const first = 1;');
  write('src/js/a.js', 'first;}');
  const manifest = 'z/first.js\na.js\n';
  write('src/scripts.txt', manifest);
  run();
  const good = output();
  assert.equal(good, '{\n{const first = 1;\nfirst;}\n}');
  for (const [list, error] of [
    [manifest + 'a.js', /Duplicate/],
    [manifest + 'gone.js', /Missing/],
    ['a.js', /Unlisted/],
  ]) {
    write('src/scripts.txt', list);
    run(error);
    assert.equal(output(), good);
  }
  write('src/scripts.txt', manifest);
  write('src/js/a.js', 'const first = 2;}');
  run(/SyntaxError/);
  assert.equal(output(), good);
  console.log('Build: nested scripts, order, inventory and syntax checks passed');
} finally {
  fs.rmSync(cwd, { recursive: true, force: true });
}
