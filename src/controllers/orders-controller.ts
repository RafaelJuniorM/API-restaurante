import { Request, Response, NextFunction } from "express"
import {z} from "zod"
import {knex} from "@/database/knex"
import { AppError } from "@/utils/AppError"

// criando metodos
class OrdersController {
    async create(request: Request, response: Response, next: NextFunction) {
        try {
            const bodySchema = z.object({
                table_session_id:z.number(),
                product_id: z.number(),
                quantity: z.number(),
            })
              const {table_session_id, product_id, quantity } = bodySchema.parse(request.body)
            // validaçoes 
            // pegando a sessao da mesa 
            const session = await knex<TablesSessionsType>("tables_sessions").where({id: table_session_id}).first()

            if(!session){
                throw new AppError("Session table not found")
            }

            if(session.closed_at){
                throw new AppError("this tables is closed ")
            }

            // verifcando de fato se o produto existe
            const product = await knex<ProductType>("products").where({id: product_id}).first()

            if(!product){
                throw new AppError("product not found")
            }
            
            // salvando o pedido no banco de dados
            await knex<OrderType>("orders").insert({
                product_id,
                table_session_id,
                quantity,
                price: product.price
            })


            
            return response.status(201).json(product)

        } catch(error){
            next(error);
        }

    }

    async index(request: Request, response: Response, next: NextFunction) {
        try{

            const {table_session_id} = request.params

            // pega no banco de dados da tabela orders o pedido com o ID selecionado 
            const orders = await knex("orders")
            .select("orders.id", "orders.table_session_id", "orders.product_id","products.name","orders.price", "orders.quantity")
            .join("products","products.id", "orders.product_id")
            .where({table_session_id})

            return response.json(orders)
        }catch(error){
            next(error)
        }
    }

}
export { OrdersController }