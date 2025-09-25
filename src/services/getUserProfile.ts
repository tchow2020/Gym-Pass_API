import { usersRepository } from "@/repositories/usersRepository";
import { User } from "generated/prisma/wasm";
import { ResourceNotFoundError } from "./errors/resourceNotFoundError";

interface GetUserProfileServiceRequest {
    userId: string
}

interface GetUserProfileServiceResponse {
    user: User
}

export class GetUserProfileService {
    constructor(
        private usersRepository: usersRepository,
    ) { }

    async execute({ userId }: GetUserProfileServiceRequest): Promise<GetUserProfileServiceResponse> {
        const user = await this.usersRepository.findById(userId);

        if (!user) {
            throw new ResourceNotFoundError();
        }

        return {
            user,
        }
    }
}