import { NextFunction, Request, Response, type Express } from "express";
import { authRouter,userRouter } from "./module";
import { connectDB } from "./DB";
import { AppError } from "./utils/error/error";


export function bootstarp(app: Express, express: any) {

    connectDB();

    app.use(express.json())


    app.use("/auth", authRouter)
    app.use("/user", userRouter)



    app.use("/{*dummy}", (req, res, next) => {
        return res.status(404).json({ message: "invalid route", success: false })
    });

app.use((error:AppError,req:Request,res:Response,next:NextFunction)=>{

return res.status(error.statusCode).json({message:error.message, success:false, errDetails:error.errorDetails})

})

}