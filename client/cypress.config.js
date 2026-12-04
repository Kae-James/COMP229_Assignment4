import { defineConfig } from 'cypress'

// End-to-end tests (Cypress). Start the app first with "yarn run dev" (or "npm run dev"),
// then run "npm run cy:open" (interactive) or "npm run cy:run" (headless + video recording).
// To test the deployed site instead:  npx cypress run --config baseUrl=https://<your-app>.onrender.com
export default defineConfig({
  projectId: 'ca6rx3',
  e2e: {
    baseUrl: 'http://localhost:5173',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: true,                 // saves an .mp4 recording of every spec in cypress/videos
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000 // allow time for a cold database / free-tier server
  },
  expose: {
    adminEmail: 'admin@portfolio.com',
    adminPassword: 'Admin@12345'
  }
})
