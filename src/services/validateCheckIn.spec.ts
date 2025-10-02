import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/inMemoryCheckInRepository'
import { ValidateCheckInService } from './validateCheckIn'
import { ResourceNotFoundError } from './errors/resourceNotFoundError'

// Unit Test

let checkInsRepository: InMemoryCheckInsRepository
let validateCheckInService: ValidateCheckInService

describe('Validate CheckIn Service', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemoryCheckInsRepository()
        validateCheckInService = new ValidateCheckInService(checkInsRepository)

        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should be able to validate the Check-In', async () => {
        const createdCheckIn = await checkInsRepository.create({
            gym_Id: 'gym-01',
            user_Id: 'user-01',
        })

        const { checkIn } = await validateCheckInService.execute({
            checkInId: createdCheckIn.id,
        })

        expect(checkIn.is_validated).toEqual(expect.any(Date));
        expect(checkInsRepository.items[0]?.is_validated).toEqual(expect.any(Date));
    });

    it('should be not able to validate an inexistent Check-In', async () => {
        await expect(() =>
            validateCheckInService.execute({
                checkInId: 'inexistent-check-in-id',
            })

        ).rejects.toBeInstanceOf(ResourceNotFoundError);
    })

    it('should not be able to validate the Check-In after 20 minutes of its creation', async () => {
        vi.setSystemTime(new Date(2025, 0, 1, 13, 40)) // 1 Jan 2025 13:40:00

        const createdCheckIn = await checkInsRepository.create({
            gym_Id: 'gym-01',
            user_Id: 'user-01',
        })

        const twentyOneMinutesInMs = 1000 * 60 * 21

        vi.advanceTimersByTime(twentyOneMinutesInMs)

        await expect(() =>
            validateCheckInService.execute({
                checkInId: createdCheckIn.id,
            })
        ).rejects.toBeInstanceOf(Error);
    })
})
