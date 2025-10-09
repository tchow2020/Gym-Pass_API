import request from 'supertest'
import { app } from '../../../app'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

describe('Refresh Token (e2e)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should be able to refresh a token', async () => {
        await request(app.server)
            .post('/users')
            .send({
                name: 'mark1',
                description: 'mark1',
                email: 'mark1@example.com',
                password: '123456'
            })

        const authResponse = await request(app.server)
            .post('/sessions')
            .send({
                email: 'mark1@example.com',
                password: '123456'
            })

        const cookies = authResponse.get('Set-Cookie') ?? []

        const responseRefresh = await request(app.server)
            .patch('/token/refresh')
            .set('Cookie', cookies)
            .send()

        expect(responseRefresh.statusCode).toEqual(200)
        expect(responseRefresh.body).toEqual({
            token: expect.any(String)
        });
        expect(responseRefresh.get('Set-Cookie')).toEqual([
            expect.stringContaining('refreshToken='),
        ])
    })
})