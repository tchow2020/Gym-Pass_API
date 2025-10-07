import { defineConfig } from "vitest/config";
import tscvonfigPaths from "vitest-tsconfig-paths";

export default defineConfig({
    plugins: [tscvonfigPaths()],
    test: {
        dir: "./src",
        projects: [
            {
                extends: true,
                test: {
                    name: "unit",
                    dir: 'src/services',
                }
            },
            {
                extends: true,
                test: {
                    name: "e2e",
                    dir: 'src/http/controllers',
                    environment: './prisma/vitestEnvironmentPrisma/prismaTestEnvironment.ts'
                }
            }
        ]
    }
})