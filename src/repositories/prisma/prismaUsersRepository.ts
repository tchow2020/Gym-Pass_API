import { prisma } from "@/lib/prisma";
import { Prisma, User } from "generated/prisma";
import { usersRepository } from "../usersRepository";

export class PrismaUsersRepository implements usersRepository {
    async findById(id: string): Promise<User | null> {
        throw new Error("Method not implemented.");
    }

    async create(data: Prisma.UserCreateInput) {
        const user = await prisma.user.create({
            data,
        })
        return user;
    }

    async findByEmail(email: string) {
        const user = await prisma.user.findUnique({
            where: {
                email,
            }
        })
        return user;
    }
}