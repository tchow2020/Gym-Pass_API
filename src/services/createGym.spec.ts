import { expect, describe, it, beforeEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/inMemoryGymsRepository'
import { CreateGymService } from './createGym'

// Unit Test
let gymsRepository: InMemoryGymsRepository
let createGymService: CreateGymService

describe('Create Gym Service', () => {
    beforeEach(() => {
        gymsRepository = new InMemoryGymsRepository()
        createGymService = new CreateGymService(gymsRepository)
    })

    it('should be able to create gym', async () => {
        const { gym } = await createGymService.execute({
            title: 'Ironman gym',
            description: 'ironman gym',
            phone: '123456',
            latitude: -9.6996504,
            longitude: -35.7932489,
        })

        expect(gym.id).toEqual(expect.any(String));
    });

})
