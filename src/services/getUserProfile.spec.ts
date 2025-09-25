import { expect, describe, it, beforeEach } from 'vitest'
import { hash } from 'bcryptjs'
import { InMemoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository'
import { GetUserProfileService } from './getUserProfile'
import { ResourceNotFoundError } from './errors/resourceNotFoundError'

// Unit Test

let usersRepository: InMemoryUsersRepository
let getUserProfileService: GetUserProfileService

describe('Get User Profile Service', () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        getUserProfileService = new GetUserProfileService(usersRepository)
    })

    it('should be able to get user profile', async () => {
        const createdUser = await usersRepository.create({
            name: 'Ironman',
            email: 'mark1@example.com',
            password_hash: await hash('123456', 6)
        })

        const { user } = await getUserProfileService.execute({
            userId: createdUser.id
        })

        expect(user.name).toEqual('Ironman');
    });

    it('should not be able to get user profile with wrong id', async () => {
        await expect(() => getUserProfileService.execute({
            userId: 'non-existent-id'
        })).rejects.toBeInstanceOf(ResourceNotFoundError);
    });
})
