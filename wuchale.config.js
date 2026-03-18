// @ts-check
import { adapter as svelte } from "@wuchale/svelte";
import { defineConfig } from "wuchale";

export default defineConfig({
    hmr: false,
    ai: null,
    locales: ["en", "es", "pt"],
    adapters: {
        main: svelte({
            loader: "sveltekit",
            files: {
                include: ["./src/routes/**/*.svelte"],
                ignore: [],
            },
        }),
    },
});
