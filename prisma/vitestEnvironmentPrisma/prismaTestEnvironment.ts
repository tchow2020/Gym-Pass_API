import 'dotenv/config'
import type { Environment } from 'vitest/environments'
import { randomUUID } from 'crypto'
import { execSync } from 'child_process'
import { prisma } from '@/lib/prisma'

function generateDatabseUrl(schema: string) {
    if (!process.env.DATABASE_URL) {
        throw new Error('DATABASE_URL is not defined')
    }

    const url = new URL(process.env.DATABASE_URL)

    url.searchParams.set('schema', schema)

    return url.toString()
}

export default <Environment>{
    name: 'prisma',
    transformMode: 'ssr',
    async setup() {
        const schema = randomUUID()
        const databaseUrl = generateDatabseUrl(schema)

        // console.log(databaseUrl)

        process.env.DATABASE_URL = databaseUrl

        execSync('npx prisma db push')

        return {
            async teardown() {
                await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`)
                await prisma.$disconnect()
            }
        }
    }
}