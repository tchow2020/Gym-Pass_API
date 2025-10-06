import { PrismaGymsRepository } from "@/repositories/prisma/prismaGymsRepository";
import { CheckInService } from "../checkIn";
import { PrismaCheckInsRepository } from "@/repositories/prisma/prismaCheckInsRepository";


export function makeCheckInService() {
    const checkInsRepository = new PrismaCheckInsRepository();
    const gymsRepository = new PrismaGymsRepository();
    const checkInService = new CheckInService(checkInsRepository, gymsRepository);

    return checkInService;
}