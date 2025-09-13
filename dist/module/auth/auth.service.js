"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("../../utils");
const DB_1 = require("../../DB");
const factory_1 = require("./factory/factory");
class AuthService {
    UserRepository = new DB_1.UserRepository();
    authfactoryservice = new factory_1.AuthFactoryService();
    constructor() {
    }
    register = async (req, res, next) => {
        const registerDTO = req.body;
        const userExist = await this.UserRepository.exist({ email: registerDTO.email });
        if (userExist) {
            throw new utils_1.ConflictException("user already Exist");
        }
        const user = await this.authfactoryservice.register(registerDTO);
        const createUser = await this.UserRepository.Create(user);
        return res.status(201).json({ message: "user created successfully", success: true, data: { createUser } });
    };
}
exports.default = new AuthService();
