# ProfileHub – Student Profile Management App

ProfileHub is a mobile application built with React Native and Expo that allows students to create, manage, and maintain their academic profiles. It provides profile validation, persistent local storage, and customizable light and dark themes.

## Features

- **Student Profile Management:** Add and update personal and academic information.
- **Form Validation:** Field-wise validation with clear error messages.
- **Skills Management:** Add and manage technical skills.
- **Local Data Persistence:** Profile information is stored using AsyncStorage and remains available after restarting the app.
- **Theme Customization:** Switch between Light Mode and Dark Mode.
- **Persistent Theme Preferences:** Selected theme preference is saved locally.
- **Dashboard:** View profile information and completion progress.
- **Navigation:** Easy navigation between Home, Profile, and Settings.

## Technology Stack

- React Native
- Expo
- TypeScript
- React Navigation
- AsyncStorage
- Expo Vector Icons

## Project Structure

```text
ProfileHub/
├── assets/
├── src/
│   ├── components/
│   ├── context/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── theme/
│   └── types/
├── screenshots/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd ProfileHub
```

3. Install dependencies:

```bash
npm install
```

4. Start the Expo development server:

```bash
npx expo start
```

5. Scan the QR code using Expo Go to run the application.

## Screenshots

### Home
![Home](screenshot/home.png)

### Profile
![Profile](screenshot/profile.png)

### Edit Profile
![Edit Profile](screenshot/editprofile.png)

### Validation
![Validation](screenshot/validation.png)

### Light Mode
![Light Mode](screenshot/settingslight.png)

### Dark Mode
![Dark Mode](screenshot/settingsdark.png)

## Testing

The project has been checked for:

- TypeScript compilation errors.
- Expo configuration and dependency compatibility.
- Profile form validation.
- Local data persistence.
- Theme preference persistence.
- Navigation between screens.

Expo Doctor: **20/20 checks passed.**

## Developer

Developed as part of the Edvyro App Development Internship.

**Project:** ProfileHub  
**Framework:** React Native + Expo  
**Language:** TypeScript