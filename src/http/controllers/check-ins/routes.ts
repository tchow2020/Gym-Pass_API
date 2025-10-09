import { FastifyInstance } from "fastify";
import { verifyJwt } from "../../middlewares/verifyJWT";
import { createCheckIn } from "./create";
import { validate } from "./validate";
import { fetchUserCheckInsHistory } from "./history";
import { fetchUserCheckInsMetrics } from "./metrics";
import { verifyUserRole } from "@/http/middlewares/verifyUserRole";


export async function checkInsRoutes(app: FastifyInstance) {
    app.addHook('onRequest', verifyJwt);

    app.get('/check-ins/history', fetchUserCheckInsHistory);
    app.get('/check-ins/metrics', fetchUserCheckInsMetrics);

    app.post('/gyms/:gymId/check-ins', createCheckIn);
    app.patch('/check-ins/:checkInId/validate',
        { onRequest: [verifyUserRole('ADMIN')] },
        validate
    );
}