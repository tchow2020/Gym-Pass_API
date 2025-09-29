import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/inMemoryCheckInRepository'
import { CheckInService } from './checkIn'
import { InMemoryGymsRepository } from '@/repositories/in-memory/inMemoryGymsRepository'
import { Decimal } from '@prisma/client/runtime/library'
import { MaxDistanceError } from './errors/maxDistanceError'
import { MaxNumberOfCheckInsError } from './errors/maxNumberOffCheckInsError'

// Unit Test

let checkInsRepository: InMemoryCheckInsRepository
let gymsRepository: InMemoryGymsRepository
let checkInService: CheckInService

describe('CheckIn Service', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemoryCheckInsRepository()
        gymsRepository = new InMemoryGymsRepository()
        checkInService = new CheckInService(checkInsRepository, gymsRepository)

        await gymsRepository.create({
            id: 'gym-01',
            title: 'Smart Gym',
            description: '',
            phone: '',
            latitude: -9.6996504,
            longitude: -35.7932489,
        })

        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should be able to Check In', async () => {
        const { checkIn } = await checkInService.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -9.6996504,
            userLongitude: -35.7932489
        })
        expect(checkIn.id).toEqual(expect.any(String));
    });

    it('should not be able to Check In in twice in the same day', async () => {
        vi.setSystemTime(new Date(2022, 0, 20, 8, 0, 0))

        await checkInService.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -9.6996504,
            userLongitude: -35.7932489
        })

        await expect(() =>
            checkInService.execute({
                gymId: 'gym-01',
                userId: 'user-01',
                userLatitude: -9.6996504,
                userLongitude: -35.7932489

            })

        ).rejects.toBeInstanceOf(MaxNumberOfCheckInsError);
    });

    it('should be able to Check In in twice in the same day but in different days', async () => {
        vi.setSystemTime(new Date(2022, 0, 20, 8, 0, 0))

        await checkInService.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -9.6996504,
            userLongitude: -35.7932489

        })

        vi.setSystemTime(new Date(2022, 0, 21, 8, 0, 0))

        const { checkIn } = await checkInService.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -9.6996504,
            userLongitude: -35.7932489

        })

        expect(checkIn.id).toEqual(expect.any(String));
    });

    it('should not be able to Check In on distant gym', async () => {
        gymsRepository.items.push({
            id: 'gym-02',
            title: 'Academia Distante',
            description: '',
            phone: '',
            latitude: new Decimal(-9.6771107), // coordenada da academia distante
            longitude: new Decimal(-35.7582481),
        })

        await expect(() =>
            checkInService.execute({
                gymId: 'gym-02',
                userId: 'user-01',
                userLatitude: -9.6996504, // coordenada do usuário (diferente da academia)
                userLongitude: -35.7932489
            })
        ).rejects.toBeInstanceOf(MaxDistanceError);
    });


})
