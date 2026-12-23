// Envia à pessoa interessada a confirmação da Formação DISC.
// Variáveis na Vercel: GMAIL_USER (conta que envia) e GMAIL_PASS (senha de app).
// A resposta do formulário já foi gravada pela página; aqui só sai o e-mail.
const nodemailer = require('nodemailer');
const emailDisc = require('./_email-disc');

const LIMITE = 5, JANELA = 60 * 60 * 1000;
const envios = new Map(); // freio simples por instância: IP e destinatário
const passou = chave => {
  const agora = Date.now(), l = (envios.get(chave) || []).filter(t => agora - t < JANELA);
  if (l.length >= LIMITE) return true;
  if (envios.size > 5000) envios.clear();
  envios.set(chave, [...l, agora]);
  return false;
};

module.exports = async (req, res) => {
  const { GMAIL_USER, GMAIL_PASS } = process.env;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(200).json({ configurado: !!(GMAIL_USER && GMAIL_PASS) });
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não aceito' });

  // só aceita pedidos vindos da própria página
  let origem = '';
  try { origem = new URL(req.headers.origin).host; } catch {}
  if (!origem || origem !== req.headers.host) return res.status(403).json({ erro: 'Origem não aceita' });

  const corpo = req.body && typeof req.body === 'object' ? req.body : {};
  const email = String(corpo.email || '').trim();
  // o nome entra no texto: só letras, para ninguém usar o e-mail para mandar links ou recados
  const nome = (String(corpo.nome || '').normalize('NFC').match(/[\p{L}'’-]+/gu) || [''])[0].slice(0, 30);
  if (!nome || email.length > 160 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(email)) return res.status(400).json({ erro: 'Dados inválidos' });
  if (!GMAIL_USER || !GMAIL_PASS) return res.status(503).json({ erro: 'Envio ainda não configurado' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (passou('ip:' + ip) || passou('para:' + email.toLowerCase())) return res.status(429).json({ erro: 'Muitos envios' });

  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_PASS } }).sendMail({
      from: { name: 'Formação DISC · Vila Office', address: GMAIL_USER },
      to: email, replyTo: GMAIL_USER, ...emailDisc(nome)
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('confirmacao-disc:', e.code || e.message);
    return res.status(502).json({ erro: 'Falha no envio' });
  }
};
