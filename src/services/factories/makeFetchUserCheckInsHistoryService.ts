import { FetchUserCheckInHistoryService } from "../fetchUserCheckInHistory";
import { PrismaCheckInsRepository } from "@/repositories/prisma/prismaCheckInsRepository";

export function makeFetchUserCheckInsHistoryService() {
    const checkInsRepository = new PrismaCheckInsRepository();
    const fetchUserCheckInsHistoryService = new FetchUserCheckInHistoryService(checkInsRepository);

    return fetchUserCheckInsHistoryService;
}