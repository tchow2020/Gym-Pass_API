import { SearchGymService } from "../searchGyms";
import { PrismaGymsRepository } from "@/repositories/prisma/prismaGymsRepository";

export function makeSearchGymsService() {
    const gymsRepository = new PrismaGymsRepository();
    const searchGymsService = new SearchGymService(gymsRepository);

    return searchGymsService;
}