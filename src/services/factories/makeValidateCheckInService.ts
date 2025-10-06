import { PrismaCheckInsRepository } from "@/repositories/prisma/prismaCheckInsRepository";
import { ValidateCheckInService } from "../validateCheckIn";

export function makeValidateCheckInService() {
    const checkInsRepository = new PrismaCheckInsRepository();
    const validateCheckInService = new ValidateCheckInService(checkInsRepository);

    return validateCheckInService;
}