// Builds index.html (the whole game in one file) from the pieces in src/.
//   node build.js          rebuild index.html
//   node build.js --check  only check that index.html matches src/ (exit code 1 if not)
// Edit the files in src/, never index.html directly: the next build overwrites it.
const fs = require('fs'),
  path = require('path');
const dir = path.join(__dirname, 'src');
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n');

// the game's code, in load order: the files share one scope, so order matters
const scripts = path.join(dir, 'js');
function inventory(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) return inventory(file);
    return entry.name.endsWith('.js') ? [path.relative(scripts, file).split(path.sep).join('/')] : [];
  });
}
const js = read('scripts.txt')
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);
const remaining = new Set(inventory(scripts));
const seen = new Set();
for (const file of js) {
  if (seen.has(file)) throw new Error('Duplicate script in manifest: ' + file);
  if (!remaining.delete(file)) throw new Error('Missing script: ' + file);
  seen.add(file);
}
if (remaining.size) throw new Error('Unlisted scripts: ' + [...remaining].join(', '));
const script = '{\n' + js.map((f) => read('js/' + f)).join('\n') + '\n}';

// Check the combined scope before overwriting a playable build.
new (require('node:vm').Script)(script, { filename: 'Tinytown.js' });

const page = read('page.html');
if (!page.includes('/*@STYLE@*/') || !page.includes('/*@SCRIPT@*/'))
  throw new Error('src/page.html is missing a /*@STYLE@*/ or /*@SCRIPT@*/ marker');
const out = page.replace('/*@STYLE@*/', () => read('style.css')).replace('/*@SCRIPT@*/', () => script);

const target = path.join(__dirname, 'index.html');
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(target) ? fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : '';
  if (cur !== out) {
    console.error('index.html is out of date: run  node build.js');
    process.exit(1);
  }
  console.log('index.html matches src/');
} else {
  fs.writeFileSync(target, out);
  console.log(
    'built index.html from ' + js.length + ' script files (' + Math.round(out.length / 1024) + ' KB)'
  );
}
