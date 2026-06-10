import Product from '../models/product.model.js'
import express from 'express'

import {
    getProducts,
    addProduct,
    getOneProduct,
    updateAProduct,
    deleteAProduct
} from '../controllers/products.controllers.js'

const router = express.Router()

router.get('/', getProducts)
router.get('/:id', getOneProduct)
router.post('/', addProduct)
router.put('/:id', updateAProduct)
router.delete('/:id', deleteAProduct)

export default router