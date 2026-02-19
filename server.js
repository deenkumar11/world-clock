const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
  } else if (req.url === '/time') {
    const cities = [
      { name: 'New York', timezone: 'America/New_York', country: 'USA' },
      { name: 'London', timezone: 'Europe/London', country: 'UK' },
      { name: 'Paris', timezone: 'Europe/Paris', country: 'France' },
      { name: 'Dubai', timezone: 'Asia/Dubai', country: 'UAE' },
      { name: 'Mumbai', timezone: 'Asia/Kolkata', country: 'India' },
      { name: 'Singapore', timezone: 'Asia/Singapore', country: 'Singapore' },
      { name: 'Tokyo', timezone: 'Asia/Tokyo', country: 'Japan' },
      { name: 'Sydney', timezone: 'Australia/Sydney', country: 'Australia' },
      { name: 'São Paulo', timezone: 'America/Sao_Paulo', country: 'Brazil' },
      { name: 'Los Angeles', timezone: 'America/Los_Angeles', country: 'USA' },
      { name: 'Berlin', timezone: 'Europe/Berlin', country: 'Germany' },
      { name: 'Cairo', timezone: 'Africa/Cairo', country: 'Egypt' },
    ];

    const data = cities.map(city => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: city.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const dateStr = now.toLocaleDateString('en-US', {
        timeZone: city.timezone,
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
      const hour = parseInt(now.toLocaleString('en-US', { timeZone: city.timezone, hour: 'numeric', hour12: false }));
      return { ...city, time: timeStr, date: dateStr, hour };
    });

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`🌍 World Time app running at http://localhost:${PORT}`);
});