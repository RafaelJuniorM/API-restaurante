import {NextFunction, Request, Response} from "express"

// funções que cada rota irá executar
class ProductsController {
    async index(request: Request, response: Response, next: NextFunction) {
        try{
            return response.json({message: "Hello World!"})

        }catch(error){
            next(error)
        }
    }
}

export{   ProductsController}