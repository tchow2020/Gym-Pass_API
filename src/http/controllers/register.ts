import { FastifyRequest, FastifyReply } from "fastify";
import { hash } from 'bcryptjs'
import { prisma } from "@/lib/prisma";
import z from "zod";
import { RegisterUserService } from "@/services/register";
import { Prisma } from "generated/prisma";
import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository";

export async function registerUser(request: FastifyRequest, reply: FastifyReply) {
    const registerBodySchema = z.object({
        name: z.string(),
        email: z.email(),
        password: z.string().min(6),
    })

    const { name, email, password } = registerBodySchema.parse(request.body);

    try {
        const prismaUsersRepository = new PrismaUsersRepository();
        const registerUserService = new RegisterUserService(prismaUsersRepository);

        await registerUserService.execute({ name, email, password });
    } catch (error) {
        return reply.status(409).send({
            message: 'error registering user'
        })
    }
    return reply.status(201).send();
}