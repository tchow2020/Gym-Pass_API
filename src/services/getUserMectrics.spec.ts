import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/inMemoryCheckInRepository'
import { GetUserMetricsService } from './getUserMetrics'

// Unit Test

let checkInsRepository: InMemoryCheckInsRepository
let getUserMetricsService: GetUserMetricsService

describe('Get User Metrics service', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemoryCheckInsRepository()
        getUserMetricsService = new GetUserMetricsService(checkInsRepository)
    })

    it('should be able to get check-ins count from metrics', async () => {
        await checkInsRepository.create({
            gym_Id: 'gym-01',
            user_Id: 'user-01',
        })

        await checkInsRepository.create({
            gym_Id: 'gym-02',
            user_Id: 'user-01',
        })

        const { checkInsCount } = await getUserMetricsService.execute({
            userId: 'user-01',
        })

        expect(checkInsCount).toEqual(2);
    });
})
