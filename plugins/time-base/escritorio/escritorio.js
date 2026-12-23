#!/usr/bin/env node
// Escritório ao vivo do time base.
// Recebe os eventos dos hooks do Claude Code e mostra o escritório em http://localhost:4747.
// Tudo fica no seu computador: escuta só em 127.0.0.1 e não grava nada em disco.
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { novoEstado, aplicar, foto } = require('./estado.js');

const PORTA_PADRAO = 4747;
const LIMITE = 1024 * 1024;
const PAGINA = path.join(__dirname, 'index.html');

function criarServidor() {
  const estado = novoEstado();
  const ouvintes = new Set();
  const envia = (res) => res.write(`data: ${JSON.stringify(foto(estado))}\n\n`);

  const servidor = http.createServer((req, res) => {
    // Só aceita quem chama pelo próprio computador (evita que um site qualquer fale com o servidor).
    const porta = servidor.address()?.port;
    const hostOk = [`localhost:${porta}`, `127.0.0.1:${porta}`].includes(String(req.headers.host).toLowerCase());
    if (!hostOk) { res.writeHead(403).end(); return; }

    const url = req.url.split('?')[0];
    if (req.method === 'POST' && url === '/evento') {
      if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) { res.writeHead(415).end(); return; }
      let corpo = '', grande = false;
      req.on('data', c => {
        if (grande) return;
        corpo += c;
        if (corpo.length > LIMITE) { grande = true; res.writeHead(413).end(); }
      });
      req.on('end', () => {
        if (grande) return;
        let ev;
        try { ev = JSON.parse(corpo); } catch { res.writeHead(400).end(); return; }
        res.writeHead(204).end();
        if (aplicar(estado, ev)) for (const o of ouvintes) envia(o);
      });
      return;
    }
    if (req.method === 'GET' && url === '/eventos') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
      res.write('retry: 2000\n\n');
      envia(res);
      ouvintes.add(res);
      const ping = setInterval(() => res.write(': ping\n\n'), 25000);
      req.on('close', () => { clearInterval(ping); ouvintes.delete(res); });
      return;
    }
    if (req.method === 'GET' && (url === '/' || url === '/index.html')) {
      fs.readFile(PAGINA, (erro, html) => {
        if (erro) { res.writeHead(500).end('Página do escritório não encontrada.'); return; }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }).end(html);
      });
      return;
    }
    res.writeHead(404).end();
  });
  return servidor;
}

if (require.main === module) {
  const porta = PORTA_PADRAO; // fixa: os hooks do plugin enviam para esta porta
  criarServidor()
    .on('error', e => {
      console.error(e.code === 'EADDRINUSE' ? `A porta ${porta} já está em uso. O escritório já está aberto em outra janela?` : e.message);
      process.exit(1);
    })
    .listen(porta, '127.0.0.1', () => {
      console.log(`Escritório ao vivo: http://localhost:${porta}`);
      console.log('Deixe esta janela aberta. Para fechar, aperte Ctrl+C.');
    });
}

module.exports = { criarServidor, PORTA_PADRAO };
