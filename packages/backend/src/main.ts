import 'reflect-metadata';
import express from 'express';
import path from 'path';
import { container } from 'tsyringe';
import { DatabaseModule } from '@clawdschool/mongo-common';
import { registerUsersModule, UserService } from '@clawdschool/users';
import dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
    const app = express();
    const port = process.env.PORT || 3000;
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/clawdschool';

    // 1. Database Connection
    const dbModule = container.resolve(DatabaseModule);
    await dbModule.connect(mongoUri);

    // 2. Register Modules
    registerUsersModule(container);

    // 3. Middleware
    app.use(express.json());

    // 4. API Routes
    const userService = container.resolve(UserService);

    app.get('/api/users', async (req, res) => {
        const users = await userService.getAllUsers();
        res.json(users);
    });

    app.post('/api/users', async (req, res) => {
        try {
            const { name, email } = req.body;
            const user = await userService.createUser(name, email);
            res.json(user);
        } catch (e: any) {
            res.status(400).json({ error: e.message });
        }
    });

    // 5. Serve Frontend
    const frontendPath = path.join(__dirname, '../../frontend/dist');
    app.use(express.static(frontendPath));

    app.get('*', (req, res) => {
        res.sendFile(path.join(frontendPath, 'index.html'));
    });

    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

bootstrap().catch(console.error);
