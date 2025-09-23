import { usersRepository } from "@/repositories/usersRepository";
import { InvalidCredentialsError } from "./errors/invalidCrendentialsError";
import { compare } from "bcryptjs";
import { User } from "generated/prisma/wasm";

interface AuthenticateServiceRequest {
    email: string,
    password: string
}

interface AuthenticateServiceResponse {
    user: User
}

export class AuthenticateService {
    constructor(
        private usersRepository: usersRepository,
    ) { }

    async execute({ email, password }: AuthenticateServiceRequest): Promise<AuthenticateServiceResponse> {
        const user = await this.usersRepository.findByEmail(email);

        if (!user) {
            throw new InvalidCredentialsError();
        }

        const doesPasswordMatches = await compare(password, user.password_hash);

        if (!doesPasswordMatches) {
            throw new InvalidCredentialsError();
        }

        return {
            user,
        }
    }
}