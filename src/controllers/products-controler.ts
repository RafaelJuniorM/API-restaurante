import {NextFunction, Request, Response} from "express"
import {z}from "zod"
import {knex} from "@/database/knex" 

// funções que cada rota irá executar
class ProductsController {
    async index(request: Request, response: Response, next: NextFunction) {
        try{
            const {name} = request.query
            // bsucando os produtos no banco de dados
            const products = await knex<ProductType>("products")
            .select()
            .whereLike("name", `%${name ?? ""}%`)
            .orderBy("name")
            
            return response.json(products)
        }catch(error){
            next(error)
        }
    }

    async create(request: Request, response: Response, next: NextFunction){
        try{
            // criando a validação
            const bodySchema = z.object({
                name: z.string().trim().min(6),
                price: z.number().gt(0)
            })
            
            //realizando a desestruturação do objeto 
            const {name, price} = bodySchema.parse(request.body)

            // adicionando o produto no banco de dados 
            await knex<ProductType>("products").insert({name, price})

            return response.status(201).json({name, price})
        }catch(error){
            next(error)
        }
    }
}

export{   ProductsController}