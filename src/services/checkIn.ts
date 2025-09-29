import { CheckIn } from "generated/prisma";
import { CheckInsRepository } from "@/repositories/checkInsRepository";
import { GymsRepository } from "@/repositories/gymsRepository";
import { ResourceNotFoundError } from "./errors/resourceNotFoundError";
import { getDistanceBetweenCoordinates } from "@/utils/getDistanceBetweenCoordinates";
import { MaxNumberOfCheckInsError } from "./errors/maxNumberOffCheckInsError";
import { MaxDistanceError } from "./errors/maxDistanceError";

interface CheckInServiceRequest {
    userId: string,
    gymId: string,
    userLatitude: number,
    userLongitude: number,
}

interface CheckInServiceResponse {
    checkIn: CheckIn,
}

export class CheckInService {
    constructor(
        private checkInsRepository: CheckInsRepository,
        private gymsRepository: GymsRepository
    ) { }

    async execute({ userId, gymId, userLatitude, userLongitude }: CheckInServiceRequest): Promise<CheckInServiceResponse> {
        const gym = await this.gymsRepository.findById(gymId);

        if (!gym) {
            throw new ResourceNotFoundError();
        }

        const distance = getDistanceBetweenCoordinates(
            { latitude: userLatitude, longitude: userLongitude },
            {
                latitude: gym.latitude.toNumber(),
                longitude: gym.longitude.toNumber(),
            },
        )

        const MAX_DISTANCE = 0.1 // 100 meters

        if (distance > MAX_DISTANCE) {
            throw new MaxDistanceError();
        }

        const checkInOnSameDate = await this.checkInsRepository.findByUserIdOnDate(userId, new Date());

        if (checkInOnSameDate) {
            throw new MaxNumberOfCheckInsError();
        }

        const checkIn = await this.checkInsRepository.create({
            gym_Id: gymId,
            user_Id: userId,
        })

        return {
            checkIn,
        }
    }
}