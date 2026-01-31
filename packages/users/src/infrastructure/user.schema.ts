import mongoose, { Schema, Document } from 'mongoose';
import { User } from '../domain/user.entity';

export type UserDocument = User & Document;

const UserSchema = new Schema<UserDocument>({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
        }
    }
});

export const UserModel = mongoose.model<UserDocument>('User', UserSchema);
