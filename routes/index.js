var express = require('express');
const ProductModel = require('../models/Product');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/add-product', function(req, res, next) {
  res.render('add-product');
});

router.post('/add-product-process', function(req, res, next) 
{
  var mydata = {
    pname: req.body.name,
    pdetail: req.body.detail,
    pprice: req.body.price
  }

  var data = new ProductModel(mydata)
  data.save()
  .then(()=>{
    res.send("Data Added")
  })
  .catch((err)=>console.log("Err in Add Record"+err))

});


router.get('/display-product', function(req, res, next) {
  ProductModel.find()
    .then((mydata)=>{
      console.log(mydata)
      res.render('display-product',{mydata:mydata})
    })
    .catch((err)=>console.log(err))
});


router.get('/delete-product/:id', function(req, res, next) {
  var myid = req.params.id

  ProductModel.findByIdAndDelete(myid)

    .then(()=>{
      res.redirect('/display-product')
    })
    .catch((err)=>console.log(err))
});


router.get('/edit-product/:id', function(req, res, next) {
  var myid = req.params.id

  ProductModel.findById(myid)
    .then((mydata)=>{
      console.log(mydata)
      res.render('edit-product',{mydata:mydata})
    })
    .catch((err)=>console.log(err))
});

router.post('/update-product/:id', function(req, res, next) {
  var myid = req.params.id

  var mydata = {
    pname: req.body.name,
    pdetail: req.body.detail,
    pprice: req.body.price
  }

  ProductModel.findByIdAndUpdate(myid, mydata)
    .then(()=>{
      res.redirect('/display-product')
    })
    .catch((err)=>console.log(err))
});

module.exports = router;
