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
    async exist(filter, projection, options) {
        return await this.model.findOne(filter, projection, options);
    }
    async getOne(filter, projection, options) {
        return await this.model.findOne(filter, projection, options);
    }
    async update(filter, update, options) {
        return await this.model.updateOne(filter, update, options);
    }
    async delete(filter) {
        return await this.model.deleteOne(filter);
    }
    async getAllUsers() {
        return await this.model.find();
    }
}
exports.AbstarctRepository = AbstarctRepository;
