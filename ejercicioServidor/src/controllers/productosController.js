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

  if (!nombre || nombre.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El nombre es obligatorio' }));
  }

  const nuevoProducto = {
    id: products.length + 1,
    nombre,
    descripcion,
    precio,
    stock,
    categoria,
    estado
  };

  products.push(nuevoProducto);
  writeProducts(products);

  res.writeHead(201, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(nuevoProducto));
};

const update = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ mensaje: 'Actualizar producto' }));
};

const deleteProducto = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ mensaje: 'Eliminar producto' }));
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: deleteProducto
};