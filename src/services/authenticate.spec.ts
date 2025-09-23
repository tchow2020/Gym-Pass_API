import { expect, describe, it } from 'vitest'
import { hash } from 'bcryptjs'
import { InMemoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository'
import { AuthenticateService } from './authenticate'
import { InvalidCredentialsError } from './errors/invalidCrendentialsError'

// Unit Test

describe('Authenticate Service', () => {
    it('should be able to authenticate', async () => {
        const usersRepository = new InMemoryUsersRepository()
        const sut = new AuthenticateService(usersRepository)

        await usersRepository.create({
            name: 'Ironman',
            email: 'mark1@example.com',
            password_hash: await hash('123456', 6)
        })

        const { user } = await sut.execute({
            email: 'mark1@example.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String));
    });

    it('should not be able to authenticate with wrong email', async () => {
        const usersRepository = new InMemoryUsersRepository()
        const sut = new AuthenticateService(usersRepository)

        expect(() => sut.execute({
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

        expect(() => sut.execute({
            email: 'wrong@example.com',
            password: '5375678'
        })).rejects.toBeInstanceOf(InvalidCredentialsError);
    });
})
