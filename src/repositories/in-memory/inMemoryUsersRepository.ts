import { Prisma, User } from "generated/prisma";
import { usersRepository } from "../usersRepository";
import { ResourceNotFoundError } from "@/services/errors/resourceNotFoundError";
import { randomUUID } from "node:crypto";

export class InMemoryUsersRepository implements usersRepository {
    public items: User[] = [];

    async findById(id: string) {
        const user = this.items.find(item => item.id === id);

        if (!user) {
            throw new ResourceNotFoundError();
        }
        return user;
    }

    async create(data: Prisma.UserCreateInput) {
        const user = {
            id: randomUUID(),
            name: data.name,
            email: data.email,
            password_hash: data.password_hash,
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
