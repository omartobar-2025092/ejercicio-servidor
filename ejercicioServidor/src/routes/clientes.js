const controller = require('../controllers/clientesController');

module.exports = {
  'GET /clientes': controller.getAll,
  'GET /clientes/:id': controller.getById,
  'POST /clientes': controller.create,
  'PUT /clientes/:id': controller.update,
  'DELETE /clientes/:id': controller.delete
};