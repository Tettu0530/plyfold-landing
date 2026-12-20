// Publishes the demo slide deck (deck/) to an Open Artifact daemon kept apart from your own, and prints its view URL
// for the open-artifact scene (OA_VIEW). See README.md.
//   OPEN_ARTIFACT_HOME=/tmp/plyfold-shots/oa node scripts/screens/deck.cjs <path to the open-artifact.mjs script>
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const cli = process.argv[2];
if (!cli || !process.env.OPEN_ARTIFACT_HOME) {
  console.error('usage: OPEN_ARTIFACT_HOME=<dir> node deck.cjs <.../@open-artifact/cli/scripts/open-artifact.mjs>');
  process.exit(1);
}
// The daemon makes the artifact's folder under the current directory, so work in a scratch one
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'plyfold-deck-'));
const out = execFileSync('node', [cli, 'artifact', JSON.stringify({ action: 'publish', type_url: 'open-artifact://type/slides', title: 'Forecast cache rollout', open: 'never' })], { cwd: work, encoding: 'utf8' });
const { root, view_url } = JSON.parse(out);
const project = path.join(root, 'project');
fs.mkdirSync(path.join(project, 'slides'), { recursive: true });
for (const f of ['deck.json', 'deck.css']) fs.copyFileSync(path.join(__dirname, 'deck', f), path.join(project, f));
for (const f of fs.readdirSync(path.join(__dirname, 'deck/slides'))) fs.copyFileSync(path.join(__dirname, 'deck/slides', f), path.join(project, 'slides', f));
console.log(view_url);
