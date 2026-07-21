const controller = require('../controllers/productosController');

module.exports = {
  'GET /productos': controller.getAll,
  'GET /productos/:id': controller.getById,
  'POST /productos': controller.create,
  'PUT /productos/:id': controller.update,
  'DELETE /productos/:id': controller.delete
};