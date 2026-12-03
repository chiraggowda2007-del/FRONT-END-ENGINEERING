import { spawnSync, exec } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import { MODULE_METADATA, renderStandaloneHtml } from './ui_renderer.mjs';

const modArg = process.argv[2] || '1';
const modNum = parseInt(modArg, 10);

if (!MODULE_METADATA[modNum]) {
  console.error(`Invalid module number "${modArg}". Use 1 to 10.`);
  process.exit(1);
}

process.stdout.write(`⏳ Loading Standalone Module ${modNum}...\n`);

const tsxCli = path.resolve('node_modules/tsx/dist/cli.mjs');

function executeStandaloneFile(targetModNum) {
  const meta = MODULE_METADATA[targetModNum];
  const filePath = path.resolve(meta.file);
  const res = spawnSync(process.execPath, [tsxCli, filePath], {
    encoding: 'utf-8'
  });
  const output = (res.stdout || '') + (res.stderr ? '\n[STDERR]\n' + res.stderr : '');
  return { output, status: res.status };
}

// 1. Run requested module once and print cleanly in VS Code Terminal
const initialRun = executeStandaloneFile(modNum);
console.log(initialRun.output);

// 2. Serve all Standalone Modules on dedicated port 5180 (completely separate from 5171 Day 1 Teaching UI)
const PORT = 5180;
const url = `http://localhost:${PORT}/?mod=${modNum}`;

function openBrowser(targetUrl) {
  const cmd =
    process.platform === 'win32'
      ? `start "" "${targetUrl}"`
      : process.platform === 'darwin'
      ? `open "${targetUrl}"`
      : `xdg-open "${targetUrl}"`;
  exec(cmd);
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const reqModParam = parseInt(parsedUrl.searchParams.get('mod') || String(modNum), 10);
  const activeMod = MODULE_METADATA[reqModParam] ? reqModParam : modNum;

  if (parsedUrl.pathname === '/api/rerun') {
    const fresh = executeStandaloneFile(activeMod);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ output: fresh.output }));
    return;
  }

  const latest = executeStandaloneFile(activeMod);
  const html = renderStandaloneHtml(activeMod, latest.output);
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`\n🌐 Standalone Runner already active! Opening Module ${modNum} at: ${url}\n`);
    openBrowser(url);
    process.exit(0);
  } else {
    console.error(err);
    process.exit(1);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\n🌐 Standalone Interactive UI ready at: ${url}`);
  console.log(`   (Separate from Main Day 1 Teaching UI • Press Ctrl+C to stop)\n`);
  openBrowser(url);
});
