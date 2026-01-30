### Development loop
1. Build and sync before running in Xcode:
   ```bash
   npm run cap:sync
   ```
2. Run the app from Xcode on a simulator or device.

### Notes
- The Capacitor config lives in `capacitor.config.ts`.
- The web build output must remain in `dist` (the Vite default) for Capacitor to bundle correctly.