import { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeCheckInService } from "@/services/factories/makeCheckInService";
import { makeValidateCheckInService } from "@/services/factories/makeValidateCheckInService";

export async function validate(request: FastifyRequest, reply: FastifyReply) {
    const validateCheckInParamsSchema = z.object({
        checkInId: z.uuid(),
    })

    const { checkInId } = validateCheckInParamsSchema.parse(request.params);

    const validateCheckInService = makeValidateCheckInService();

    await validateCheckInService.execute({
        checkInId,
    });

    return reply.status(204).send();
}