import { FetchNearbyGymService } from "../fetchNearbyGyms";
import { PrismaGymsRepository } from "@/repositories/prisma/prismaGymsRepository";

export function makeFetchNearbyGymsService() {
    const gymsRepository = new PrismaGymsRepository();
    const fetchNearbyGymsService = new FetchNearbyGymService(gymsRepository);

    return fetchNearbyGymsService;
}