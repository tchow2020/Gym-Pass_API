import { FastifyInstance } from "fastify";
import { registerUser } from "./register";
import { authenticate } from "./authenticate";
import { profile } from "./profile";
import { verifyJwt } from "../../middlewares/verifyJWT";

export async function usersRoutes(app: FastifyInstance) {
    app.post('/users', registerUser)
    app.post('/sessions', authenticate)

    app.get('/me', { onRequest: [verifyJwt] }, profile)
}