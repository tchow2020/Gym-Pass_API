import request from 'supertest'
import { app } from '../../../app'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAndAuthenticateUser } from '@/utils/test/createAndAuthenticateUser'
import { prisma } from '@/lib/prisma'

describe('Check-in History Controller (e2e)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should be able to list the history of check-ins', async () => {
        const { token } = await createAndAuthenticateUser(app);

        const user = await prisma.user.findFirstOrThrow();

        const gym = await prisma.gym.create({
            data: {
                title: 'JavaScript Gym',
                description: 'The best gym',
                phone: '11999999999',
                latitude: -23.5489,
                longitude: -46.6388,
            }
        })

        await prisma.checkIn.createMany({
            data: [
                { gym_Id: gym.id, user_Id: user.id },
                { gym_Id: gym.id, user_Id: user.id },
            ]
        })

        const response = await request(app.server)
            .get('/check-ins/history')
            .set('Authorization', `Bearer ${token}`)
            .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.checkIns).toEqual([
            expect.objectContaining({ gym_Id: gym.id, user_Id: user.id }),
            expect.objectContaining({ gym_Id: gym.id, user_Id: user.id }),
        ])
    })
})
