const express = require('express');
const Controller = require('../controllers/movieController');
const routes = express.Router()

routes.post('/add',Controller.add)
routes.get('/',Controller.shows)
routes.put('/:id',Controller.update)
routes.get('/:id',Controller.show)
routes.delete('/:id',Controller.deleteMovie )

module.exports = routes