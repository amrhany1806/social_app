"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const User_repository_1 = require("./../../../DB/model/user/User.repository");
class UserService {
    userRepository = new User_repository_1.UserRepository;
    constructor() { }
    getProfile = async (req, res, next) => {
        let user = await this.userRepository.getOne({ _id: req.params.id });
        return res.status(201).json({ message: "done", success: true, data: { user } });
    };
}
exports.default = new UserService();
