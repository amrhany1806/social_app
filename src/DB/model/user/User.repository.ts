import { IUser } from "../../../utils/common/interface/interface";
import { AbstarctRepository } from "../../AbstarctRepository";
import { User } from "./user.model";
import { model, RootFilterQuery } from 'mongoose';

export class UserRepository extends AbstarctRepository<IUser> {

    constructor(){
        super(User)
    }

   async getSpecificUser(filter:RootFilterQuery<IUser>){
        return await this.getOne(filter)
    }

}