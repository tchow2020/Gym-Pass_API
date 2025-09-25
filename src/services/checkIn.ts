import { CheckIn, User } from "generated/prisma/wasm";
import { CheckInsRepository } from "@/repositories/checkInsRepository";

interface CheckInServiceRequest {
    userId: string,
    gymId: string,
}

interface CheckInServiceResponse {
    checkIn: CheckIn,
}

export class CheckInService {
    constructor(
        private checkInsRepository: CheckInsRepository,
    ) { }

    async execute({ userId, gymId }: CheckInServiceRequest): Promise<CheckInServiceResponse> {

        const checkIn = await this.checkInsRepository.create({
            gym_Id: gymId,
            user_Id: userId,
        })

        return {
            checkIn,
        }
    }
}