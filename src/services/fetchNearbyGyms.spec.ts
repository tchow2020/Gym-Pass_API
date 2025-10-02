import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/inMemoryGymsRepository'
import { FetchNearbyGymService } from './fetchNearbyGyms'

// Unit Test

let gymsRepository: InMemoryGymsRepository
let fetchNearbyGymService: FetchNearbyGymService

describe('Fetch Nearby Gyms Service', () => {
    beforeEach(async () => {
        gymsRepository = new InMemoryGymsRepository()
        fetchNearbyGymService = new FetchNearbyGymService(gymsRepository)
    })

    it('should be able to fetch nearby Gyms', async () => {
        await gymsRepository.create({
            title: 'Near Gym',
            description: 'Some description',
            phone: '11999999999',
            latitude: -27.2092052,
            longitude: -49.6401091,
        })

        await gymsRepository.create({
            title: 'Far Gym',
            description: 'Some description',
            phone: '11999999999',
            latitude: -27.0610928,
            longitude: -49.5229501,
        })

        const { gyms } = await fetchNearbyGymService.execute({
            userLatitude: -27.2092052,
            userLongitude: -49.6401091
        })

        expect(gyms).toHaveLength(1);
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'Near Gym' }),
        ]);
    });
})
