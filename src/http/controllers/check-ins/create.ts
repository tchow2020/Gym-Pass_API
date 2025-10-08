import { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeCheckInService } from "@/services/factories/makeCheckInService";

export async function createCheckIn(request: FastifyRequest, reply: FastifyReply) {
    const createCheckInParamsSchema = z.object({
        gymId: z.uuid(),
    })

    const createCheckInBodySchema = z.object({
        latitude: z.number().refine((val) => {
            return Math.abs(val) <= 90
        }),
        longitude: z.number().refine((val) => {
            return Math.abs(val) <= 180
        }),
    })

    const { latitude, longitude } = createCheckInBodySchema.parse(request.body);
    const { gymId } = createCheckInParamsSchema.parse(request.params);

    const checkInService = makeCheckInService();

    await checkInService.execute({
        gymId,
        userId: request.user.sub,
        userLatitude: latitude,
        userLongitude: longitude
    });

    return reply.status(201).send();
}