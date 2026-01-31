import { Model, Document, FilterQuery, UpdateQuery } from 'mongoose';
import { injectable } from 'tsyringe';

export abstract class BaseMongooseRepository<T> {
    constructor(protected model: Model<T & Document>) { }

    async create(data: Partial<T>): Promise<T> {
        const created = await this.model.create(data);
        return created.toObject() as T;
    }

    async findOne(filter: FilterQuery<T & Document>): Promise<T | null> {
        const found = await this.model.findOne(filter).lean();
        return found as T | null;
    }

    async find(filter: FilterQuery<T & Document> = {}): Promise<T[]> {
        const found = await this.model.find(filter).lean();
        return found as T[];
    }

    async update(filter: FilterQuery<T & Document>, data: UpdateQuery<T & Document>): Promise<T | null> {
        const updated = await this.model.findOneAndUpdate(filter, data, { new: true }).lean();
        return updated as T | null;
    }

    async delete(filter: FilterQuery<T & Document>): Promise<boolean> {
        const result = await this.model.deleteOne(filter);
        return result.deletedCount === 1;
    }
}
