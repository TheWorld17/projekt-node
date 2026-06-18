const fs = require('fs');
const path = require('path');
const { mimeTypes } = require('./mime');

const staticFile = function (res, filePath, extname, headers = {}) {
  const safePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(__dirname, '..', 'public', safePath);

  fs.readFile(fullPath, function (error, data) {
    if (error) {
      res.statusCode = 404;
      res.end('404 Not Found');
      return;
    }

    res.writeHead(200, { 'Content-Type': mimeTypes[extname], ...headers });
    res.end(data);
  });
};

module.exports = { staticFile };
