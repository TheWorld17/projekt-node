const http = require('http');
const path = require('path');
const { mimeTypes } = require('./utilities/mime');
const { staticFile } = require('./utilities/static_file');

const PORT = process.env.PORT || 3500;
const LOGIN = 'admin';
const PASSWORD = 'admin123';

function redirect(res, location, headers = {}) {
  res.writeHead(302, {
    Location: location,
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end();
}

function isLoggedIn(req) {
  const cookie = req.headers.cookie || '';
  return cookie.split(';').some(function (item) {
    return item.trim() === 'auth=1';
  });
}

function handleLogin(req, res) {
  let body = '';

  req.on('data', function (chunk) {
    body += chunk.toString();
  });

  req.on('end', function () {
    const form = new URLSearchParams(body);
    const username = form.get('username');
    const password = form.get('password');

    if (username === LOGIN && password === PASSWORD) {
      redirect(res, '/', {
        'Set-Cookie': 'auth=1; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600',
      });
      return;
    }

    redirect(res, '/login?error=1');
  });
}

function handleLogout(res) {
  redirect(res, '/login', {
    'Set-Cookie': 'auth=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT',
  });
}

http.createServer(function (req, res) {
  const url = decodeURI(req.url.split('?')[0]);

  if (req.method === 'GET' && url === '/login') {
    staticFile(res, '/html/login.html', '.html', { 'Cache-Control': 'no-store' });
    return;
  }

  if (req.method === 'POST' && url === '/login') {
    handleLogin(req, res);
    return;
  }

  if ((req.method === 'GET' || req.method === 'POST') && url === '/logout') {
    handleLogout(res);
    return;
  }

  if (url === '/') {
    if (!isLoggedIn(req)) {
      redirect(res, '/login');
      return;
    }

    staticFile(res, '/html/main_page.html', '.html', { 'Cache-Control': 'no-store' });
    return;
  }

  if (url === '/html/main_page.html') {
    if (!isLoggedIn(req)) {
      redirect(res, '/login');
      return;
    }

    staticFile(res, '/html/main_page.html', '.html', { 'Cache-Control': 'no-store' });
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
