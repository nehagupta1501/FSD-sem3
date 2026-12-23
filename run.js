// One-command launcher: npm start
const fs = require('fs'), crypto = require('crypto'), { spawn, execSync } = require('child_process');
const run = (c) => execSync(c, { stdio: 'inherit' });
if (!fs.existsSync('node_modules')) { console.log('First run: installing packages...'); run('npm install'); }
if (!fs.existsSync('.env.localkey')) fs.writeFileSync('.env.localkey', crypto.randomBytes(32).toString('hex'));
const env = { ...process.env, VAULT_KEY: fs.readFileSync('.env.localkey', 'utf8').trim(), LOCAL_OTP: '1' };
if (fs.existsSync('.env')) for (const l of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const m = /^\s*([A-Z_]+)\s*=\s*(.+?)\s*$/.exec(l); if (m && !process.env[m[1]]) env[m[1]] = m[2];
}
const api = spawn('node server/index.js', { env, stdio: 'inherit', shell: true });
const web = spawn('npm run dev', { env, stdio: 'inherit', shell: true });
api.on('exit', (c) => { if (c) { web.kill(); process.exit(c); } });
const stop = () => { api.kill(); web.kill(); process.exit(); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);
console.log('\nJivaka: http://127.0.0.1:3000  (login codes appear in this terminal)\n');
