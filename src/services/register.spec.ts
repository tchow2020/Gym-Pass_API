import { expect, describe, it, beforeEach } from 'vitest'
import { RegisterUserService } from './register'
import { compare } from 'bcryptjs'
import { InMemoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository'
import { UserAlreadyExistsError } from './errors/userAlreadyExists'

// Unit Test
let usersRepository: InMemoryUsersRepository
let registerUserService: RegisterUserService

describe('Register Service', () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        registerUserService = new RegisterUserService(usersRepository)
    })

    it('should be able to register', async () => {
        const { user } = await registerUserService.execute({
            name: 'Ironman',
            email: 'mark1@example.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String));
    });

    it('should hash user password upon registration', async () => {
        const { user } = await registerUserService.execute({
            name: 'Ironman',
            email: 'mark1@example.com',
            password: '123456'
        })

        const isPasswordCorrectlyHashed = await compare('123456', user.password_hash)

        expect(isPasswordCorrectlyHashed).toBe(true)
    });

    it('should not be able to register with same email', async () => {
        const email = 'mark1@example.com'

        await registerUserService.execute({
            name: 'Ironman',
            email,
            password: '123456'
        })

        await expect(() =>
            registerUserService.execute({
                name: 'Ironman',
                email,
                password: '123456'
            })).rejects.toBeInstanceOf(UserAlreadyExistsError)
    });
})
