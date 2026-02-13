# Fun Money Tracker - Mobile App

A beautiful mobile app for tracking your fun money and expenses, built with React, Vite, Capacitor, and Supabase.

## Features

- Track multiple budgets with different pay periods
- Add, edit, and delete expenses
- Automatic savings calculation for leftover funds
- Swipe between budgets
- Native iOS and Android support
- Responsive mobile-first design

## Development

### Prerequisites

- Node.js and npm installed
- For iOS development: macOS with Xcode installed
- For Android development: Android Studio installed

### Install Dependencies

```bash
npm install
```

### Run in Web Browser

```bash
npm run dev
```

## Mobile App Development

### Build and Sync

Before running on a mobile device, build the web app and sync with native platforms:

```bash
npm run cap:sync
```

This command will:
1. Build the React app with Vite
2. Copy the built files to iOS and Android projects
3. Update native dependencies

### Run on iOS

**Option 1: Open in Xcode**
```bash
npm run cap:open:ios
```
Then run from Xcode on a simulator or device.

**Option 2: Run directly**
```bash
npm run cap:run:ios
```

### Run on Android

**Option 1: Open in Android Studio**
```bash
npm run cap:open:android
```
Then run from Android Studio on an emulator or device.

**Option 2: Run directly**
```bash
npm run cap:run:android
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run cap:sync` - Build and sync with native platforms
- `npm run cap:open:ios` - Open iOS project in Xcode
- `npm run cap:open:android` - Open Android project in Android Studio
- `npm run cap:run:ios` - Build, sync, and run on iOS
- `npm run cap:run:android` - Build, sync, and run on Android

## Project Structure

```
├── src/                    # React source code
│   ├── components/        # React components
│   ├── lib/              # Utilities and Supabase client
│   ├── App.tsx           # Main app component
│   └── main.tsx          # Entry point
├── ios/                   # Native iOS project
├── android/               # Native Android project
├── dist/                  # Built web files
└── capacitor.config.ts    # Capacitor configuration
```

## Configuration

### Supabase

The app uses Supabase for backend services. Environment variables are configured in `.env`:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key

### App Configuration

Edit `capacitor.config.ts` to customize:
- `appId` - The app bundle identifier
- `appName` - The app display name

## Building for Production

### iOS

1. Run `npm run cap:sync`
2. Open Xcode with `npm run cap:open:ios`
3. Configure signing in Xcode
4. Archive and upload to App Store

### Android

1. Run `npm run cap:sync`
2. Open Android Studio with `npm run cap:open:android`
3. Generate signed APK or AAB
4. Upload to Google Play Store

## Troubleshooting

### iOS Issues

If you encounter issues with iOS:
- Ensure Xcode is up to date
- Clean the build folder in Xcode (Product > Clean Build Folder)
- Delete the `ios` folder and run `npx cap add ios` again

### Android Issues

If you encounter issues with Android:
- Ensure Android Studio is up to date
- Clean the project in Android Studio (Build > Clean Project)
- Delete the `android` folder and run `npx cap add android` again

### Sync Issues

If syncing fails:
1. Make sure the `dist` folder exists: `npm run build`
2. Remove and re-add platforms if needed
3. Check that all dependencies are installed

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Mobile Framework**: Capacitor
- **Backend**: Supabase
- **Icons**: Lucide React

## License

Private project
