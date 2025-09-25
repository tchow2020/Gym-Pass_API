import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/inMemoryCheckInRepository'
import { CheckInService } from './checkIn'

// Unit Test

let checkInsRepository: InMemoryCheckInsRepository
let checkInService: CheckInService

describe('CheckIn Service', () => {
    beforeEach(() => {
        checkInsRepository = new InMemoryCheckInsRepository()
        checkInService = new CheckInService(checkInsRepository)
    })

    it('should be able to Check In', async () => {
        const { checkIn } = await checkInService.execute({
            gymId: 'gym-01',
            userId: 'user-01'
        })

        expect(checkIn.id).toEqual(expect.any(String));
    });
})
