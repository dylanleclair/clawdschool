import mongoose from 'mongoose';
import { singleton } from 'tsyringe';

@singleton()
export class DatabaseModule {
    async connect(uri: string): Promise<void> {
        try {
            await mongoose.connect(uri);
            console.log('Connected to MongoDB');
        } catch (error) {
            console.error('Error connecting to MongoDB', error);
            process.exit(1);
        }
    }

    async disconnect(): Promise<void> {
        await mongoose.disconnect();
    }
}
