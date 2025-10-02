import { Gym } from "generated/prisma";
import { GymsRepository } from "@/repositories/gymsRepository";

interface fetchNearbyGymServiceRequest {
    userLatitude: number
    userLongitude: number
}

interface fetchNearbyGymServiceResponse {
    gyms: Gym[]
}

export class FetchNearbyGymService {
    constructor(private gymsRepository: GymsRepository) { }

    async execute({
        userLatitude, userLongitude
    }: fetchNearbyGymServiceRequest): Promise<fetchNearbyGymServiceResponse> {
        const gyms = await this.gymsRepository.findManyNearby({
            latitude: userLatitude,
            longitude: userLongitude
        })

        return {
            gyms
        }
    }
}
