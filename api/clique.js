export default function handler(req, res) {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    console.log(`[CLIQUE] 1x: ${ip} - Data: ${new Date().toISOString()}`);
    res.status(200).send('OK');
}