import { Response, Request, NextFunction } from "express";
import { registerDTO } from "./auth.dto";
import { ConflictException } from "../../utils";
import { UserRepository } from "../../DB";
import { AuthFactoryService } from './factory/factory';

class AuthService {

  private UserRepository = new UserRepository()

  private authfactoryservice = new AuthFactoryService();

  constructor() {



  }

  register = async (req: Request, res: Response, next: NextFunction) => {

    const registerDTO: registerDTO = req.body;



    const userExist = await this.UserRepository.exist({ email: registerDTO.email })

    if (userExist) {
      throw new ConflictException("user already Exist");


    }

    const user = await this.authfactoryservice.register(registerDTO)

    const createUser = await this.UserRepository.Create(user);

    return res.status(201).json({ message: "user created successfully", success: true, data: { createUser } })


  }
}

export default new AuthService();