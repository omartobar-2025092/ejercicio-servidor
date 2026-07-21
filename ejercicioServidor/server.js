const http = require('http');
const url = require('url');

// Importar rutas
const productosRoutes = require('./src/routes/productos');
const clientesRoutes = require('./src/routes/clientes');

// Combinar todas las rutas en un solo objeto
const routes = { ...productosRoutes, ...clientesRoutes };

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Función para enviar respuesta JSON
  const sendJSON = (res, statusCode, data) => {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };

  // Buscar ruta exacta
  let routeKey = `${method} ${pathname}`;
  let handler = routes[routeKey];

  // Si no se encuentra, buscar ruta con parámetro (ej: /productos/123)
  if (!handler) {
    for (let key in routes) {
      const [routeMethod, routePath] = key.split(' ');
      if (routeMethod !== method) continue;
      // Convertir ruta con :id a expresión regular
      const regex = new RegExp('^' + routePath.replace(/:\w+/g, '([^/]+)') + '$');
      const match = pathname.match(regex);
      if (match) {
        // Extraer el id del primer grupo
        const id = match[1];
        // Llamar al handler con un parámetro adicional
        handler = (req, res) => {
          req.params = { id };
          routes[key](req, res);
        };
        break;
      }
    }
  }

  if (handler) {
    // Leer el body (para POST, PUT)
    let body = '';
    req.on('data', chunk => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        if (body) {
          req.body = JSON.parse(body);
        } else {
          req.body = {};
        }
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