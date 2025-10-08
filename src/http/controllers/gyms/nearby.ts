import { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeFetchNearbyGymsService } from "@/services/factories/makeFetchNearbyService";

export async function nearbyGyms(request: FastifyRequest, reply: FastifyReply) {
    const nearbyGymQuerySchema = z.object({
        latitude: z.coerce.number().refine((val) => {
            return Math.abs(val) <= 90
        }),
        longitude: z.coerce.number().refine((val) => {
            return Math.abs(val) <= 180
        }),
    })

    const { latitude, longitude } = nearbyGymQuerySchema.parse(request.query);

    const fetchNearbyGymsService = makeFetchNearbyGymsService();

    const { gyms } = await fetchNearbyGymsService.execute({
        userLatitude: latitude,
        userLongitude: longitude
    });

    return reply.status(200).send({
        gyms
    });
}