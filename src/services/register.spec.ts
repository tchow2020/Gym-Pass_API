import { expect, describe, it } from 'vitest'
import { RegisterUserService } from './register'
import { compare } from 'bcryptjs'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory-users-repository'
import { UserAlreadyExistsError } from './errors/user-already-exists'

// Unit Test

describe('Register Service', () => {
    it('should be able to register', async () => {
        const usersRepository = new InMemoryUsersRepository()
        const registerUserService = new RegisterUserService(usersRepository)

        const { user } = await registerUserService.execute({
            name: 'Ironman',
            email: 'mark1@example.com',
            password: '123456'
        })

        expect(user.id).toEqual(expect.any(String));
    });

    it('should hash user password upon registration', async () => {
        const usersRepository = new InMemoryUsersRepository()
        const registerUserService = new RegisterUserService(usersRepository)

        const { user } = await registerUserService.execute({
            name: 'Ironman',
            email: 'mark1@example.com',
            password: '123456'
        })

        console.log("User password hash:", user.password_hash)

        const isPasswordCorrectlyHashed = await compare('123456', user.password_hash)

        expect(isPasswordCorrectlyHashed).toBe(true)
    });

    it('should not be able to register with same email', async () => {
        const usersRepository = new InMemoryUsersRepository()
        const registerUserService = new RegisterUserService(usersRepository)

        const email = 'mark1@example.com'

        await registerUserService.execute({
            name: 'Ironman',
            email,
            password: '123456'
        })

        expect(() =>
            registerUserService.execute({
                name: 'Ironman',
                email,
                password: '123456'
            })).rejects.toBeInstanceOf(UserAlreadyExistsError)
    });
})
