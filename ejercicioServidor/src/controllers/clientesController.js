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

  const lastId = clientes.reduce((max, c) => (c.id > max ? c.id : max), 0);

  const newCliente = {
    id: lastId + 1,
    nombre,
    apellido,
    correo,
    telefono,
    direccion,
    estado
  };

  clientes.push(newCliente);
  writeClientes(clientes);

  res.writeHead(201, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(newCliente));
};

const update = (req, res) => {
  const id = req.params.id;
  const clientes = readClientes();
  const index = clientes.findIndex(c => c.id == id);

  if (index === -1) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Cliente no encontrado' }));
  }

  clientes[index] = {
    ...clientes[index],
    ...req.body,
    id: Number(id)
  };

  writeClientes(clientes);

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(clientes[index]));
};

const deleteCliente = (req, res) => {
  const id = req.params.id;
  const clientes = readClientes();
  const index = clientes.findIndex(c => c.id == id);

  if (index === -1) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Cliente no encontrado' }));
  }

  clientes.splice(index, 1);
  writeClientes(clientes);

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Cliente eliminado' }));
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: deleteCliente
};