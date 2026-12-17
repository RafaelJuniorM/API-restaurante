import {Request, Response, NextFunction} from "express"
import {z} from "zod"
import {knex} from "@/database/knex"
import { AppError } from "@/utils/AppError"


class TablesSessionsController {
    async create(request: Request, response: Response, next: NextFunction) {
        try{
            // validando os dados recebidos na requisição se é um number
            const bodySchema = z.object({
                table_id:z.number(),
            })
            
            // coleta os dados validados no body e armazena na constante table_id
            const {table_id} = bodySchema.parse(request.body)
            
            await knex<TablesSessionsType>("tables_sessions").insert({
                table_id,
                opened_at: knex.fn.now(),
            })
            
            return response.status(200).json()
        }catch(error){
            // passa o erro para frente. 
            next(error)
        }
    }

    async index(request: Request, response: Response, next: NextFunction) {
        try{
            const sessions = await knex<TablesSessionsType>("tables_sessions").orderBy("closed_at")

            return response.status(200).json(sessions)
        }catch(error){
            // passa o erro para frente. 
            next(error)
        }
    }
    // atualiza a sessão de uma mesa, fechando a sessão 
    async update(request: Request, response: Response, next: NextFunction) {
        try{
            const id = z.string().transform((value) => Number(value)).refine((value) => !isNaN(value),{message:"id must be a number" }).parse(request.params.id)

            const session = await knex<TablesSessionsType>("tables_sessions").where({id}).first()

            if(!session ) {
                throw new AppError("Session Table not found", 404)
            }

            if (session.closed_at) {
                throw new AppError("this session is already closed")
            }

            await knex<TablesSessionsType>("tables_sessions").update({
                closed_at: knex.fn.now(),
            }).where({id})

            return response.json()
        }catch(error){
            next(error)
        }
    }

}
export { TablesSessionsController }