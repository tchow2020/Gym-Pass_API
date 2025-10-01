import { CheckIn } from "generated/prisma";
import { CheckInsRepository } from "@/repositories/checkInsRepository";

interface FetchUserCheckInHistoryServiceRequest {
    userId: string,
    page: number,
}

interface FetchUserCheckInHistoryServiceResponse {
    checkIns: CheckIn[],
}

export class FetchUserCheckInHistoryService {
    constructor(
        private checkInsRepository: CheckInsRepository,
    ) { }

    async execute({ userId, page }: FetchUserCheckInHistoryServiceRequest): Promise<FetchUserCheckInHistoryServiceResponse> {
        const checkIns = await this.checkInsRepository.findManyByUserId(userId, page);

        return {
            checkIns,
        }
    }
}