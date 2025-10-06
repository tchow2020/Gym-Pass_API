import { PrismaGymsRepository } from "@/repositories/prisma/prismaGymsRepository";
import { CreateGymService } from "../createGym";

export function makeCreateGymService() {
    const gymsRepository = new PrismaGymsRepository();
    const createGymService = new CreateGymService(gymsRepository);

    return createGymService;
}