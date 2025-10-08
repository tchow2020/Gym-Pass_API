import { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeCreateGymService } from "@/services/factories/makeCreateGymService";

export async function createGym(request: FastifyRequest, reply: FastifyReply) {
    const createGymBodySchema = z.object({
        title: z.string(),
        description: z.string().nullable(),
        phone: z.string().min(6).nullable(),
        latitude: z.number().refine((val) => {
            return Math.abs(val) <= 90
        }),
        longitude: z.number().refine((val) => {
            return Math.abs(val) <= 180
        }),
    })

    const { title, description, phone, latitude, longitude } = createGymBodySchema.parse(request.body);

    const createGymService = makeCreateGymService();

    await createGymService.execute({
        title,
        description,
        phone,
        latitude,
        longitude
    });

    return reply.status(201).send();
}