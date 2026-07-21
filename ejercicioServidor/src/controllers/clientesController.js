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
  // correo repetido
  if (clientes.some(c => c.correo === correo.trim())) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'El correo ya está registrado' }));
  }

  const lastId = clientes.reduce((max, c) => (c.id > max ? c.id : max), 0);
  const newCliente = {
    id: lastId + 1,
    nombre: nombre.trim(),
    apellido: apellido.trim(),
    correo: correo.trim(),
    telefono: telefono.trim(),
    direccion: direccion ? direccion.trim() : '',
    estado: estado !== undefined ? estado : true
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

  const { nombre, apellido, correo, telefono, direccion, estado } = req.body;
  const cliente = clientes[index];

  if (nombre !== undefined) {
    if (nombre.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El nombre no puede estar vacío' }));
    }
    cliente.nombre = nombre.trim();
  }
  if (apellido !== undefined) {
    if (apellido.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El apellido no puede estar vacío' }));
    }
    cliente.apellido = apellido.trim();
  }
  if (correo !== undefined) {
    if (correo.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El correo no puede estar vacío' }));
    }
    // Verificar que no esté repetido (excepto el mismo)
    const existing = clientes.find(c => c.correo === correo.trim() && c.id != id);
    if (existing) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El correo ya está registrado' }));
    }
    cliente.correo = correo.trim();
  }
  if (telefono !== undefined) {
    if (telefono.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'El teléfono no puede estar vacío' }));
    }
    cliente.telefono = telefono.trim();
  }
  if (direccion !== undefined) {
    cliente.direccion = direccion.trim();
  }
  if (estado !== undefined) {
    cliente.estado = estado;
  }

  writeClientes(clientes);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(cliente));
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