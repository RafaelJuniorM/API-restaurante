// responsavel por armazenas todas as rotas da aplicação
import { Router } from "express"
import { productsRoutes } from "./product-routes"
import {tablesRoutes} from "./table-routes"
import {tablesSessionsRoutes} from "./tables-sessions-routes"

const routes = Router()

routes.use("/products", productsRoutes)
routes.use("/tables", tablesRoutes)
routes.use("/tables-sessions", tablesSessionsRoutes)


export { routes}