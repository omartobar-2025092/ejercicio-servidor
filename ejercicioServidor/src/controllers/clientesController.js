const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/clientes.json');

const readClientes = () => {
  const data = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(data);
};

const writeClientes = (clientes) => {
  fs.writeFileSync(dataPath, JSON.stringify(clientes, null, 2));
};

const getAll = (req, res) => {
  const clientes = readClientes();
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(clientes));
};

const getById = (req, res) => {
  const id = req.params.id;
  const clientes = readClientes();
  const cliente = clientes.find(c => c.id == id);

  if (cliente) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(cliente));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Cliente no encontrado' }));
  }
};

const create = (req, res) => {
  const clientes = readClientes();
  const { nombre, apellido, correo, telefono, direccion, estado } = req.body;

  if (!nombre || nombre.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El nombre es obligatorio' }));
  }

  if (!apellido || apellido.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El apellido es obligatorio' }));
  }

  if (!correo || correo.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El correo es obligatorio' }));
  }

  if (!telefono || telefono.trim() === '') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El teléfono es obligatorio' }));
  }

  const nuevoCliente = {
    id: clientes.length + 1,
    nombre,
    apellido,
    correo,
    telefono,
    direccion,
    estado
  };

  clientes.push(nuevoCliente);
  writeClientes(clientes);

  res.writeHead(201, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(nuevoCliente));
};

const update = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ mensaje: 'Actualizar cliente' }));
};

const deleteCliente = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ mensaje: 'Eliminar cliente' }));
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: deleteCliente
};