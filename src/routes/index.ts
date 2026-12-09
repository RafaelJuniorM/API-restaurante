// responsavel por armazenas todas as rotas da aplicação
import { Router } from "express"
import { productsRoutes } from "./product-routes"
import {tablesRoutes} from "./table-routes"


const routes = Router()

routes.use("/products", productsRoutes)
routes.use("/tables", tablesRoutes)

export { routes}