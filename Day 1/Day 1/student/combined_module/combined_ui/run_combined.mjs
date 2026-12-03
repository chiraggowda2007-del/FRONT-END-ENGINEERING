import http from 'node:http';
import path from 'node:path';
import { spawnSync, exec } from 'node:child_process';
import { renderCombinedHtml } from './ui_renderer.mjs';

const PORT = 5181;
const projectRoot = path.resolve(process.cwd());
const tsxCli = path.resolve(projectRoot, 'node_modules/tsx/dist/cli.mjs');
const moduleFile = path.resolve(projectRoot, 'combined_module/combined_day1.ts');

function runModule() {
  const result = spawnSync(process.execPath, [tsxCli, moduleFile], {
    cwd: projectRoot,
    encoding: 'utf-8'
  });
  return (result.stdout || '') + (result.stderr ? `\n[STDERR]\n${result.stderr}` : '');
}

function openBrowser(url) {
  const command = process.platform === 'win32'
    ? `start "" "${url}"`
    : process.platform === 'darwin'
      ? `open "${url}"`
      : `xdg-open "${url}"`;
  exec(command);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);

  if (url.pathname === '/api/rerun') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ output: runModule() }));
    return;
  }

  if (url.pathname === '/api/report') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ output: runModule() }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(renderCombinedHtml(runModule()));
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.log(`Combined UI already active: http://127.0.0.1:${PORT}`);
    openBrowser(`http://127.0.0.1:${PORT}`);
  } else {
    console.error(error);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${PORT}`;
  console.log(`\nSJBIT Combined 10-Module UI ready: ${url}`);
  openBrowser(url);
});
