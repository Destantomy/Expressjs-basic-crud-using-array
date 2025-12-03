const express = require('express');
const router = express.Router();

const { add, getAll, getByName, updateById, deleteById } = require('../handler/handler');

router.post('/add', add);
router.get('/get', getAll);
router.get('/getByName/:name', getByName);
router.put('/updateById/:id', updateById);
router.delete('/deleteById/:id', deleteById);

module.exports = router;