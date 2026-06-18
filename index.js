const http = require('http');
const path = require('path');
const { mimeTypes } = require('./utilities/mime');
const { staticFile } = require('./utilities/static_file');

const PORT = process.env.PORT || 3500;

http.createServer(function (req, res) {
  const url = decodeURI(req.url.split('?')[0]);

  if (url === '/') {
    staticFile(res, '/html/main_page.html', '.html');
    return;
  }

  const extname = String(path.extname(url)).toLowerCase();

  if (extname in mimeTypes) {
    staticFile(res, url, extname);
    return;
  }

  res.statusCode = 404;
  res.end('404 Not Found');
}).listen(PORT, '0.0.0.0', function () {
  console.log(`Server running at http://localhost:${PORT}/`);
});
