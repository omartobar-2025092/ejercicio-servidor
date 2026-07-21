const http = require('http');
const url = require('url');

const productosRoutes = require('./src/routes/productos');
const clientesRoutes = require('./src/routes/clientes');

const routes = { ...productosRoutes, ...clientesRoutes };

//Crea el servidor HTTP//
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  const sendJSON = (res, statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };

  let routeKey = `${method} ${pathname}`;
  let handler = routes[routeKey];

  if (!handler) {
    for (let key in routes) {
      const [routeMethod, routePath] = key.split(' ');

      if (routeMethod !== method) continue;

      const regex = new RegExp('^' + routePath.replace(/:\w+/g, '([^/]+)') + '$');
      const match = pathname.match(regex);

      if (match) {
        const id = match[1];

        handler = (req, res) => {
          req.params = { id };
          routes[key](req, res);
        };

        break;
      }
    }
  }

  if (handler) {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        req.body = body ? JSON.parse(body) : {};
      } catch (error) {
        sendJSON(res, 400, { error: 'JSON inválido' });
        return;
      }

      handler(req, res);
    });

  } else {
    sendJSON(res, 404, { error: 'Ruta no encontrada' });
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});