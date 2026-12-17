// Servidor do site: sem dependências, só Node.js
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import loja from './loja.config.js';

const PASTA = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const PORTA = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

// só o que o site precisa vai para o navegador
const dados = { nome: loja.nome, whatsapp: String(loja.whatsapp || '').replace(/\D/g, ''), planos: loja.planos };
const dadosJs = `window.LOJA=${JSON.stringify(dados).replace(/</g, '\\u003c')};`;

http.createServer((req, res) => {
  const enviar = (status, tipo, corpo) => {
    res.writeHead(status, { 'Content-Type': tipo, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : corpo);
  };
  if (req.method !== 'GET' && req.method !== 'HEAD') return enviar(405, 'text/plain; charset=utf-8', 'Método não permitido');
  let rota;
  try { rota = decodeURIComponent(req.url.split('?')[0]); } catch { return enviar(400, 'text/plain; charset=utf-8', 'Endereço inválido'); }
  if (rota === '/dados.js') return enviar(200, TIPOS['.js'], dadosJs);
  const arquivo = path.join(PASTA, rota === '/' ? 'index.html' : rota);
  if (rota.includes('\0') || !arquivo.startsWith(PASTA + path.sep)) return enviar(404, 'text/plain; charset=utf-8', 'Página não encontrada');
  fs.readFile(arquivo, (erro, corpo) => {
    if (erro) return enviar(404, 'text/plain; charset=utf-8', 'Página não encontrada');
    enviar(200, TIPOS[path.extname(arquivo)] || 'application/octet-stream', corpo);
  });
}).listen(PORTA, '0.0.0.0', () => console.log(`[OK] Site "${loja.nome}" no ar na porta ${PORTA}`));
