const router = require('express').Router();
const c = require('../controllers/studentController');
router.post('/register', require('../validators/studentValidator'), require('../middleware/validationMiddleware'), c.register);
router.get('/', c.getAll);
router.get('/:id', c.getById);
module.exports = router;
