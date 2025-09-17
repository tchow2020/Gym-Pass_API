import { prisma } from "@/lib/prisma"
import { usersRepository } from "@/repositories/users-repository";
import { hash } from "bcryptjs"

interface registerUserService {
    name: string;
    email: string;
    password: string;
}

export class RegisterUserService {
    constructor(private usersRepository: usersRepository) { }

    async execute({
        name, email, password
    }: registerUserService) {
        const password_hash = await hash(password, 6)

        const userWithSameEmail = await this.usersRepository.findByEmail(email);

        if (userWithSameEmail) {
            throw new Error('E-mail already exists!')
        }

        await this.usersRepository.create({
            name,
            email,
            password_hash,
        })
    }
}
