"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AuthService {
    constructor() {
    }
    register(req, res, next) {
        return res.status(201).json({ message: "user created successfully", success: true, data: req.body });
    }
}
exports.default = new AuthService();
