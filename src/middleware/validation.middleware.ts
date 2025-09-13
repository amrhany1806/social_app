import { NextFunction, Request, Response } from "express"
import { BadRequestException } from "../utils/error/error"
import { ZodType } from "zod"

export const isValid =(schema:ZodType) =>{
    return (req:Request, res:Response, next:NextFunction)=>{
        

            let data ={...req.body, ...req.params , ...req.query}
            const result = schema.safeParse(data)
        
        
        
        
            if (result.success == false) {
        
              let errorMessages = result.error.issues.map((issue) => ({
                path: issue.path[0] as string,
                message: issue.message
              }))
        
        
              throw new BadRequestException("validation ", errorMessages as Record<string, string>[]);
        
            }
    }
}