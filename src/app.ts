import fastify from 'fastify';

import { PrismaClient } from 'generated/prisma';

const prisma = new PrismaClient();

prisma.user.create({
    data: {
        name: "Guga",
        email: "guga@ig.com.br"
    }
})

export const app = fastify();