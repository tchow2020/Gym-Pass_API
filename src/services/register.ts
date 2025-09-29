import { usersRepository } from "@/repositories/usersRepository";
import { hash } from "bcryptjs"
import { UserAlreadyExistsError } from "./errors/userAlreadyExists";
import { User } from "generated/prisma";

interface registerUserServiceRequest {
    name: string;
    email: string;
    password: string;
}

interface registerUserServiceResponse {
    user: User
}

export class RegisterUserService {
    constructor(private usersRepository: usersRepository) { }

    async execute({
        name, email, password
    }: registerUserServiceRequest): Promise<registerUserServiceResponse> {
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
