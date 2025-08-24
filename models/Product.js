const mongoose = require('mongoose')

var ProductSchema = mongoos.Schema({
    pname : String,
    pdetail : String,
    pprice : Number
})

var ProductModel = mongoos.model('product',ProductSchema)

module.exports = ProductModel