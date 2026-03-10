const express=require('express');
const productController = require('../controller/productController');
const authCheck = require('../middleware/authMiddleware');


const router =express.Router()

router.post('/create/products', authCheck, productController.createProduct)
router.get('/products', authCheck, productController.getProduct)
router.get('/edit/:id', authCheck, productController.getEditProduct)
router.put('/update/:id', authCheck, productController.updateProduct)
router.delete('/delete/:id', authCheck, productController.deleteProduct)
router.get('/filter/products',authCheck, productController.filterProduct)
router.get('/search/products', authCheck, productController.searchProducts)
router.put('/restore/:id', authCheck, productController.restoreProducts)

module.exports=router


