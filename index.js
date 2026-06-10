import mongoose from 'mongoose'
import express from 'express'
import Product from './models/product.model.js'
import productRoute from './routes/product.route.js'

const app = express()
app.use(express.json());
app.use(express.urlencoded({extended : false}));

//routes
app.use("/api/products", productRoute)

app.get('/', (req, res) => {
    res.send("Hello from the Node API Server")
})


mongoose.connect("mongodb+srv://axh1pher:263145@backenddb.kjvd5zy.mongodb.net/Node-API?appName=BackendDB").then(() => {
    console.log("Connected to database")
    app.listen(3000, () => {
        console.log('Server is running on port 3000')
    })
})
    .catch(() => {
        console.log("DB Connection failed")
    })