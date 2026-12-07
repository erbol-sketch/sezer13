export const runtime = 'nodejs';

const hits = new Map(); // простая защита от спама: 5 заявок в 10 минут с одного IP

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const esc = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  let b;
  try { b = await req.json(); } catch { return Response.json({ ok: false, error: 'bad_json' }, { status: 400 }); }

  // Ловушка для ботов: поле скрыто от людей
  if (b.website) return Response.json({ ok: true, delivered: true });

  const name = clean(b.name, 80);
  const phone = clean(b.phone, 24);
  if (name.length < 2 || phone.replace(/\D/g, '').length < 9) {
    return Response.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  let text;
  if (b.type === 'academy') {
    text = [
      '🎓 <b>Заявка в Академию Sezer 13</b>',
      `Программа: ${esc(clean(b.course, 80))}`,
      `Имя: ${esc(name)}`,
      `Телефон: ${esc(phone)}`,
    ].join('\n');
  } else {
    const price = Number(b.price) ? `${Number(b.price).toLocaleString('ru-RU')} сум` : 'по запросу';
    text = [
      '✂️ <b>Новая запись</b>',
      `Филиал: ${esc(clean(b.branch, 40))}`,
      `Услуга: ${esc(clean(b.service, 100))} (${price})`,
      `Мастер: ${esc(clean(b.master, 60))}`,
      `Дата и время: ${esc(clean(b.date, 12))} ${esc(clean(b.time, 6))}`,
      `Имя: ${esc(name)}`,
      `Телефон: ${esc(phone)}`,
      b.comment ? `Пожелания: ${esc(clean(b.comment, 300))}` : '',
    ].filter(Boolean).join('\n');
  }

  const plain = text.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chat) {
    return Response.json({ ok: true, delivered: false, text: plain });
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    if (!r.ok) return Response.json({ ok: true, delivered: false, text: plain });
    return Response.json({ ok: true, delivered: true });
  } catch {
    return Response.json({ ok: true, delivered: false, text: plain });
  }
}
