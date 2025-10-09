import { FastifyInstance } from "fastify";
import { verifyJwt } from "../../middlewares/verifyJWT";
import { nearbyGyms } from "./nearby";
import { createGym } from "./create";
import { searchGyms } from "./search";
import { verifyUserRole } from "@/http/middlewares/verifyUserRole";

export async function gymsRoutes(app: FastifyInstance) {
    app.addHook('onRequest', verifyJwt);

    app.get('/gyms/search', searchGyms)
    app.get('/gyms/nearby', nearbyGyms)


    app.post('/gyms', { onRequest: [verifyUserRole('ADMIN')] }, createGym)
}