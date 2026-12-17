import http from 'http';
const port = 3000;

const server = http.createServer((req, res) => {
  console.log(req);
  res.removeHeader('hell world');
});

server.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
