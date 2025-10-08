import { Gym } from "generated/prisma";
import { GymsRepository } from "@/repositories/gymsRepository";

interface createGymServiceRequest {
    title: string;
    description: string | null;
    phone: string | null;
    latitude: number;
    longitude: number;
}

interface createGymServiceResponse {
    gym: Gym
}

export class CreateGymService {
    constructor(private gymsRepository: GymsRepository) { }

    async execute({
        title, description, phone, latitude, longitude
    }: createGymServiceRequest): Promise<createGymServiceResponse> {
        const gym = await this.gymsRepository.create({
            title, description, phone, latitude, longitude
        })

        return {
            gym
        }
    }
}
