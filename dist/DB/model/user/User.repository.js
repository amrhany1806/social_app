"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const AbstarctRepository_1 = require("../../AbstarctRepository");
const user_model_1 = require("./user.model");
class UserRepository extends AbstarctRepository_1.AbstarctRepository {
    constructor() {
        super(user_model_1.User);
    }
    async getSpecificUser(filter) {
        return await this.getOne(filter);
    }
}
exports.UserRepository = UserRepository;
