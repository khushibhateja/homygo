const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html');
    res.write(
      `<html>
    <head><title>First Response Page</title></head>
    <body><h1>Welcome to Home</h1></body>
    </html>`
    );
    return res.end();
  }
  else if (req.url === '/products') {
    res.setHeader('Content-Type', 'text/html');
    res.write(
      `<html>
    <head><title>First Response Page</title></head>
    <body><h1>Checkout Our Products</h1></body>
    </html>`
    );
    return res.end();
  }
  res.setHeader('Content-Type', 'text/html');
  res.write(
    `<html>
    <head><title>First Response Page</title></head>
    <body><h1>Hello Cutieee!</h1></body>
    </html>`
  );
  res.end();
})

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});