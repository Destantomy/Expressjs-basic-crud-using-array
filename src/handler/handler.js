const products = require('../db/storage');
const { v4: uuid4 } = require('uuid');

const add = async(req, res) => {
    try {
        const id = uuid4();
        const { name, price } = req.body;
        if(!name || !price) {
            return res.status(400).json({
                error: 'please complete the fields fill'
            });
        }
        if(typeof price !== 'number') {
            return res.status(400).json({
                error: 'price must be number'
            });
        }
        const isExist = products.find(p => p.name.toLowerCase() === name.toLowerCase());
        if(isExist) {
            return res.status(400).json({
                error: 'product already exist'
            });
        }
        const insert = { id, name, price };
        products.push(insert);
        return res.status(201).json({
            message: 'data inserted',
            data: insert
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

const getAll = async(req, res) => {
    try {
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

const getByName = async(req, res) => {
    try {
        const { name } = req.params;
        const item = products.find(p => p.name.toLowerCase() === name.toLowerCase());
        if(item) {
            return res.status(200).json(item);
        }
        return res.status(404).json({
            error: 'data not found'
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

const updateById = async(req, res) => {
    try {
        const { id } = req.params;
        const { name, price } = req.body;
        const isExist = products.find(p => p.name === name);
        if(isExist) {
            return res.status(400).json({
                error: 'name already exist'
            });
        }
        if(typeof price !== 'number') {
            return res.status(400).json({
                error: 'price must be number'
            });
        }
        const item = products.findIndex(p => p.id === id);
        if(item === -1) {
            return res.status(404).json({
                error: 'data not found'
            });
        }
        if(name) { products[item].name = name }
        if(price) { products[item].price = price }
        return res.status(200).json({
            message: 'data updated',
            data: products[item]
        })
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

const deleteById = async(req, res) => {
    try {
        const { id } = req.params;
        const item = products.findIndex(p => p.id === id);
        if(item === -1) {
            return res.status(404).json({
                error: 'data not found'
            });
        }
        const deletedItem = products[item]
        products.splice(item, 1);
        return res.status(200).json({
            message: 'data deleted',
            data: deletedItem
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

module.exports = { add, getAll, getByName, updateById, deleteById };