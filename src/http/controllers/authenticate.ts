import { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { InvalidCredentialsError } from "@/services/errors/invalidCrendentialsError";
import { makeAuthenticateService } from "@/services/factories/makeAuthenticateService";

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
    const authenticateBodySchema = z.object({
        email: z.email(),
        password: z.string().min(6),
    })

    const { email, password } = authenticateBodySchema.parse(request.body);

    try {
        const authenticateService = makeAuthenticateService();

        await authenticateService.execute({ email, password });
    } catch (error) {
        if (error instanceof InvalidCredentialsError) {
            return reply.status(400).send({
                message: error.message,
            })
        }

        throw error
    }
    return reply.status(200).send();
}