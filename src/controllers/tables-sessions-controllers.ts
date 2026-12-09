import {Request, Response, NextFunction} from "express"

class TablesSessionsController {
    async create(request: Request, response: Response, next: NextFunction) {
        try{


              response.status(200).json()
        }catch(error){
            // passa o erro para frente. 
            next(error)
        }
    }
}
export { TablesSessionsController }