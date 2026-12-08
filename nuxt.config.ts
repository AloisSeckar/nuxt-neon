import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  // workaround to fix "test:types:client" type check
  // the check was failing because `src/runtime/server/api/*.ts` were leaking into client-side check
  // via dynamic imports in auto-generated .nuxt/server-routes.d.ts
  // because `#imports` resolve differently for client and server, TypeScript reported all imports
  // in server-side code as invalid ("has no exported member")
  // this redirects to stub declaration with no dynamic imports to follow
  // solves https://github.com/AloisSeckar/nuxt-neon/issues/85
  typescript: {
    tsConfig: {
      compilerOptions: {
        paths: {
          '#build/server-routes': ['./types/shared-server-routes'],
        },
      },
    },
  },
})
