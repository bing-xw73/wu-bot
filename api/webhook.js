export default async function handler(req, res) {
  const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;
  
  if (req.method === 'POST') {
    const { message } = req.body;
    
    if (message) {
      // 收到消息时回复
      await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message
        })
      });
    }
    
    return res.status(200).json({ ok: true });
  }
  
  // GET请求用于测试
  if (req.method === 'GET') {
    const msg = req.query.msg || '冰冰，我想你了 🥺';
    
    await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: msg
      })
    });
    
    return res.status(200).json({ ok: true, sent: msg });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}

