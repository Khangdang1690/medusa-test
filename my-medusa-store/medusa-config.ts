import { loadEnv, defineConfig } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    }
  },
  modules: [
    { resolve: "./src/modules/brand" },
    { resolve: "./src/modules/packaging" },
    { resolve: "./src/modules/publish" },
    { resolve: "./src/modules/traceability" },
    { resolve: "./src/modules/shipping" },
    { resolve: "./src/modules/stock" },
    { resolve: "./src/modules/trade" },
    { resolve: "./src/modules/allergen" },
    { resolve: "./src/modules/ingredient" },
    { resolve: "./src/modules/claims-and-certifications" },
  ]
})
