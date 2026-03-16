export default function handler(req, res) {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    console.log(`[ACESSO] Data: ${new Date().toISOString()} - IP: ${ip}`);
    res.status(200).send('OK');
}