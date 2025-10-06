import { PrismaUsersRepository } from "@/repositories/prisma/prismaUsersRepository";
import { GetUserProfileService } from "../getUserProfile";

export function makeGetUserProfileService() {
    const prismaUsersRepository = new PrismaUsersRepository();
    const getUserProfileService = new GetUserProfileService(prismaUsersRepository);

    return getUserProfileService;
}