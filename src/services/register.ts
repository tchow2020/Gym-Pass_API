import { usersRepository } from "@/repositories/users-repository";
import { hash } from "bcryptjs"
import { UserAlreadyExistsError } from "./errors/user-already-exists";
import { User } from "generated/prisma";

interface registerUserService {
    name: string;
    email: string;
    password: string;
}

interface registerUserResponse {
    user: User
}

export class RegisterUserService {
    constructor(private usersRepository: usersRepository) { }

    async execute({
        name, email, password
    }: registerUserService): Promise<registerUserResponse> {
        const password_hash = await hash(password, 6)

        const userWithSameEmail = await this.usersRepository.findByEmail(email);

        if (userWithSameEmail) {
            throw new UserAlreadyExistsError();
        }

        const user = await this.usersRepository.create({
            name,
            email,
            password_hash,
        })

        return {
            user
        }
    }
}
