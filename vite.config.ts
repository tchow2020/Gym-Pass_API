import { defineConfig } from "vitest/config";
import tscvonfigPaths from "vitest-tsconfig-paths";

export default defineConfig({
    plugins: [tscvonfigPaths()],
})