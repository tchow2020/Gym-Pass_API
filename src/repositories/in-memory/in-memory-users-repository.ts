import { Prisma, User } from "generated/prisma";
import { usersRepository } from "../users-repository";


export class InMemoryUsersRepository implements usersRepository {
    public items: User[] = [];

    async create(data: Prisma.UserCreateInput) {
        const user = {
            id: 'ironman-id',
            name: 'Ironman',
            email: 'mark1@example.com',
            password_hash: '123456',
            created_at: new Date(),
        }

        this.items.push(user);

        return user;
    }

    async findByEmail(email: string) {
        const user = this.items.find(item => item.email === email);

        if (!user) {
            return null;
        }
        return user;
    }
}
