import { Router } from "express"
import { ProductsController } from "../controllers/products-controler"


const productsRoutes = Router()
const productsController = new ProductsController()


productsRoutes.get("/", productsController.index)  
productsRoutes.post("/", productsController.create) 
 
export { productsRoutes }

