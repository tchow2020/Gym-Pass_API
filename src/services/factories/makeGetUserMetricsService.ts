import { GetUserMetricsService } from "../getUserMetrics";
import { PrismaCheckInsRepository } from "@/repositories/prisma/prismaCheckInsRepository";

export function makeGetUserMetricsService() {
    const checkInsRepository = new PrismaCheckInsRepository();
    const getUserMetricsService = new GetUserMetricsService(checkInsRepository);

    return getUserMetricsService;
}