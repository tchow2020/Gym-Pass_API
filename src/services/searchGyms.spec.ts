import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/inMemoryGymsRepository'
import { SearchGymService } from './searchGyms'

// Unit Test

let gymsRepository: InMemoryGymsRepository
let searchGymsService: SearchGymService

describe('Search Gyms Service', () => {
    beforeEach(async () => {
        gymsRepository = new InMemoryGymsRepository()
        searchGymsService = new SearchGymService(gymsRepository)
    })

    it('should be able to fetch to search for Gyms', async () => {
        await gymsRepository.create({
            title: 'JavaScript-Gym',
            description: 'Some description',
            phone: '11999999999',
            latitude: -27.2092052,
            longitude: -49.6401091,
        })

        await gymsRepository.create({
            title: 'TypeScript-Gym-2',
            description: 'Some description',
            phone: '11999999999',
            latitude: -27.2092052,
            longitude: -49.6401091,
        })

        const { gyms } = await searchGymsService.execute({
            query: 'JavaScript',
            page: 1,
        })
        expect(gyms).toHaveLength(1);
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'JavaScript-Gym' }),
        ]);
    });

    it('should be able to fetch paginated gym search', async () => {
        for (let i = 1; i <= 22; i++) {
            await gymsRepository.create({
                title: `JavaScript-Gym ${i}`,
                description: 'Some description',
                phone: '11999999999',
                latitude: -27.2092052,
                longitude: -49.6401091,
            })
        }

        const { gyms } = await searchGymsService.execute({
            query: 'JavaScript',
            page: 2,
        })

        expect(gyms).toHaveLength(2);
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'JavaScript-Gym 21' }),
            expect.objectContaining({ title: 'JavaScript-Gym 22' }),
        ]);
    });

})
