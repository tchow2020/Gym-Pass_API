import { Gym } from "generated/prisma";
import { GymsRepository } from "@/repositories/gymsRepository";

interface searchGymServiceRequest {
    query: string
    page: number
}

interface searchGymServiceResponse {
    gyms: Gym[]
}

export class SearchGymService {
    constructor(private gymsRepository: GymsRepository) { }

    async execute({
        query, page
    }: searchGymServiceRequest): Promise<searchGymServiceResponse> {
        const gyms = await this.gymsRepository.searchMany(query, page)

        return {
            gyms
        }
    }
}
