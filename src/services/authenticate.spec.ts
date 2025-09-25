import { expect, describe, it, beforeEach } from 'vitest'
import { hash } from 'bcryptjs'
import { InMemoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository'
import { AuthenticateService } from './authenticate'
import { InvalidCredentialsError } from './errors/invalidCrendentialsError'

// Unit Test

let usersRepository: InMemoryUsersRepository
let authenticateService: AuthenticateService

describe('Authenticate Service', () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        authenticateService = new AuthenticateService(usersRepository)
    })

    it('should be able to authenticate', async () => {
        await usersRepository.create({
            name: 'Ironman',
            email: 'mark1@example.com',
            password_hash: await hash('123456', 6)
        })

        const { user } = await authenticateService.execute({
            email: 'mark1@example.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String));
    });

    it('should not be able to authenticate with wrong email', async () => {
        await expect(() => authenticateService.execute({
            email: 'wrong@example.com',
            password: '123456'
        })).rejects.toBeInstanceOf(InvalidCredentialsError);
    });


    it('should not be able to authenticate with wrong password', async () => {
        const usersRepository = new InMemoryUsersRepository()
        const sut = new AuthenticateService(usersRepository)

        await usersRepository.create({
            name: 'Ironman',
            email: 'wrong@example.com',
            password_hash: await hash('123456', 6)
        })

        await expect(() => sut.execute({
            email: 'wrong@example.com',
            password: '5375678'
        })).rejects.toBeInstanceOf(InvalidCredentialsError);
    });
})
