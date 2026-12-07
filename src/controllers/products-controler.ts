import {NextFunction, Request, Response} from "express"
import {z}from "zod"

// funções que cada rota irá executar
class ProductsController {
    async index(request: Request, response: Response, next: NextFunction) {
        try{
            return response.json({message: "Hello World!"})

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

            return response.status(201).json({name, price})
        }catch(error){
            next(error)
        }
    }
}

export{   ProductsController}