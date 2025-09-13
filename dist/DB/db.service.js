"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbstarctRepository = void 0;
class AbstarctRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async Create(item) {
        const doc = new this.model(item);
        return await doc.save();
    }
    getOne() { }
    update() { }
    delete() { }
    async getAllUsers() {
        return await this.model.find();
    }
}
exports.AbstarctRepository = AbstarctRepository;
