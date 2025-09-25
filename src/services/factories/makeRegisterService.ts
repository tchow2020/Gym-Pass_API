import { PrismaUsersRepository } from "@/repositories/prisma/prismaUsersRepository";
import { RegisterUserService } from "../register";

export function makeRegisterService() {
    const prismaUsersRepository = new PrismaUsersRepository();
    const registerUserService = new RegisterUserService(prismaUsersRepository);

    return registerUserService;
}