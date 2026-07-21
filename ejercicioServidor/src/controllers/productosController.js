const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/productos.json');

const readProducts = () => {
  const data = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(data);
};

const writeProducts = (products) => {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
};

const getAll = (req, res) => {
  const products = readProducts();
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(products));
};

const getById = (req, res) => {
  const id = req.params.id;
  const products = readProducts();
  const product = products.find(p => p.id == id);
  if (product) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(product));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Producto no encontrado' }));
  }
};

const create = (req, res) => {
  const products = readProducts();
  const { nombre, descripcion, precio, stock, categoria, estado } = req.body;

};