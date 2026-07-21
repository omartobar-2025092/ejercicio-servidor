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

  // Validaciones
  if (!nombre || nombre.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El nombre es obligatorio' }));
  }
  if (!categoria || categoria.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'La categoría es obligatoria' }));
  }
  if (precio === undefined || precio < 0) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El precio no puede ser negativo' }));
  }
  if (stock === undefined || stock < 0) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El stock no puede ser negativo' }));
  }

  const lastId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
  const newProduct = {
    id: lastId + 1,
    nombre: nombre.trim(),
    descripcion: descripcion ? descripcion.trim() : '',
    precio,
    stock,
    categoria: categoria.trim(),
    estado: estado !== undefined ? estado : true
  };

  // Evitar id duplicado (por si acaso)
  while (products.some(p => p.id === newProduct.id)) {
    newProduct.id++;
  }

  products.push(newProduct);
  writeProducts(products);
  res.writeHead(201, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(newProduct));
};

const update = (req, res) => {
  const id = req.params.id;
  const products = readProducts();
  const index = products.findIndex(p => p.id == id);
  if (index === -1) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Producto no encontrado' }));
  }

  const { nombre, descripcion, precio, stock, categoria, estado } = req.body;
  const product = products[index];

  if (nombre !== undefined) {
    if (nombre.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El nombre no puede estar vacío' }));
    }
    product.nombre = nombre.trim();
  }
  if (categoria !== undefined) {
    if (categoria.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'La categoría no puede estar vacía' }));
    }
    product.categoria = categoria.trim();
  }
  if (precio !== undefined) {
    if (precio < 0) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El precio no puede ser negativo' }));
    }
    product.precio = precio;
  }
  if (stock !== undefined) {
    if (stock < 0) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El stock no puede ser negativo' }));
    }
    product.stock = stock;
  }
  if (descripcion !== undefined) {
    product.descripcion = descripcion.trim();
  }
  if (estado !== undefined) {
    product.estado = estado;
  }

  writeProducts(products);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(product));
};

const deleteProduct = (req, res) => {
  const id = req.params.id;
  const products = readProducts();
  const index = products.findIndex(p => p.id == id);
  if (index === -1) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Producto no encontrado' }));
  }
  products.splice(index, 1);
  writeProducts(products);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Producto eliminado' }));
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: deleteProduct
};