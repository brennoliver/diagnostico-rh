// E-mail de confirmação de interesse na Formação DISC.
// Tabelas e estilos inline de propósito: é o que Gmail e Outlook respeitam.
const SITE = 'https://rh-hub-omega.vercel.app/cursodisc';
const IMG = SITE + '/email';
const ZAP = 'https://wa.me/5579998027333?text=' + encodeURIComponent('Olá! Registrei meu interesse na Formação em Analista Comportamental DISC e quero saber o valor e as condições de inscrição.');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONTE = "font-family:'Exo 2','Trebuchet MS',Verdana,Arial,sans-serif;";

const linha = (cor, rotulo, valor) => `
        <tr>
          <td width="8" bgcolor="${cor}" style="background:${cor};font-size:0;line-height:0">&nbsp;</td>
          <td bgcolor="#eaf3fb" style="background:#eaf3fb;padding:14px 18px;${FONTE}color:#051938">
            <span style="font-size:14px;line-height:20px;color:#42536f">${rotulo}</span><br>
            <strong style="font-size:18px;line-height:25px">${valor}</strong>
          </td>
        </tr>
        <tr><td colspan="2" height="6" style="font-size:0;line-height:0">&nbsp;</td></tr>`;

module.exports = function emailDisc(nome) {
  const n = esc(nome);
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<title>Recebemos o seu interesse</title>
<style>@media(max-width:620px){.cx{padding-left:24px!important;padding-right:24px!important}.bt a{display:block!important}}</style>
</head>
<body style="margin:0;padding:0;background:#dfe9f5">
<div style="display:none;max-height:0;overflow:hidden">Seu interesse está registrado. A equipe vai falar com você pelo WhatsApp com o valor e as condições.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#dfe9f5" style="background:#dfe9f5"><tr><td align="center" style="padding:24px 0">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background:#ffffff">
    <tr><td bgcolor="#00288e" style="background:#00288e;font-size:0;line-height:0">
      <a href="${SITE}" style="text-decoration:none"><img src="${IMG}/cabecalho.png" width="600" alt="Vila Office. Recebemos o seu interesse na Formação em Analista Comportamental DISC" style="display:block;width:100%;height:auto;border:0;${FONTE}font-size:24px;line-height:32px;font-weight:bold;color:#ffffff"></a>
    </td></tr>
    <tr><td class="cx" style="padding:36px 44px 8px;${FONTE}color:#051938">
      <p style="margin:0 0 16px;font-size:24px;line-height:31px;font-weight:bold;font-style:italic;color:#00288e">Olá, ${n}!</p>
      <p style="margin:0 0 16px;font-size:17px;line-height:27px">Seu interesse na <strong>Formação em Analista Comportamental DISC</strong> está registrado. Ficamos felizes em ver você mais perto de se tornar um profissional formado em análise comportamental.</p>
      <p style="margin:0 0 26px;font-size:17px;line-height:27px">A equipe vai falar com você pelo WhatsApp com o valor e as condições de inscrição.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${linha('#e8402f', 'Quando', '27 e 28 de fevereiro de 2027, sábado e domingo')}${linha('#ffbe1a', 'Onde', 'Vila Office, Av. Santa Cruz, 1123, Estância/SE')}${linha('#22a06b', 'Com quem', 'Marlon Mello')}${linha('#29abe2', 'Turma', '16 vagas')}
      </table>
    </td></tr>
    <tr><td class="cx bt" align="center" style="padding:20px 44px 12px">
      <a href="${esc(ZAP)}" style="display:inline-block;background:#29abe2;color:#051938;${FONTE}font-size:18px;line-height:24px;font-weight:bold;font-style:italic;text-decoration:none;padding:16px 30px;border-radius:3px">Adiantar a conversa no WhatsApp</a>
    </td></tr>
    <tr><td class="cx" align="center" style="padding:4px 44px 34px;${FONTE}font-size:15px;line-height:23px;color:#42536f">
      O interesse registrado ainda não garante a vaga. A inscrição é confirmada com a equipe.<br><a href="${SITE}" style="color:#00288e">Rever a página da formação</a>
    </td></tr>
    <tr><td class="cx" bgcolor="#00288e" style="background:#00288e;padding:28px 44px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td valign="middle" style="${FONTE}font-size:14px;line-height:22px;color:#ffffff">
          <img src="${IMG}/vila-office.png" width="170" alt="Vila Office" style="display:block;border:0;margin-bottom:10px;color:#ffffff">
          <a href="https://www.instagram.com/vilaofficesantacruz" style="color:#ffffff">@vilaofficesantacruz</a><br>
          <a href="https://wa.me/5579998027333" style="color:#ffffff">WhatsApp (79) 99802-7333</a>
        </td>
        <td width="76" valign="middle" align="right"><img src="${SITE}/img/rh-com-proposito-branca.png" width="70" alt="RH com Propósito" style="display:block;border:0;color:#ffffff"></td>
      </tr></table>
    </td></tr>
  </table>
  <p style="margin:16px 24px 0;${FONTE}font-size:13px;line-height:20px;color:#42536f">Você recebeu este e-mail porque preencheu o formulário na página da formação.<br>Se não foi você, ou se quer excluir seus dados, responda a esta mensagem.</p>
</td></tr></table>
</body>
</html>`;
  const text = `Olá, ${nome}!

Seu interesse na Formação em Analista Comportamental DISC está registrado.
A equipe vai falar com você pelo WhatsApp com o valor e as condições de inscrição.

Quando: 27 e 28 de fevereiro de 2027, sábado e domingo
Onde: Vila Office, Av. Santa Cruz, 1123, Estância/SE
Com quem: Marlon Mello
Turma: 16 vagas

WhatsApp da equipe: https://wa.me/5579998027333
Página da formação: ${SITE}

O interesse registrado ainda não garante a vaga. A inscrição é confirmada com a equipe.
Você recebeu este e-mail porque preencheu o formulário na página da formação. Se não foi você, ou se quer excluir seus dados, responda a esta mensagem.`;
  return { subject: 'Recebemos o seu interesse na Formação DISC', html, text };
};
