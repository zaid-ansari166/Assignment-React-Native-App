# Rydeu Assignment - React Native App

A React Native mobile application built with Expo that features authentication, custom calendar with 6-month view, and time picker functionality.

## Features

- **Authentication Flow**
  - Login screen with email and password validation
  - Persistent authentication using AsyncStorage
  - Secure logout functionality
  - First-time user redirection to login

- **Home Screen**
  - User information display
  - Custom 6-month calendar built with Moment.js
  - Custom time picker
  - Date and time selection with live preview
  - Responsive design for iOS and Android

- **State Management**
  - Redux Toolkit for global state management
  - Separate slices for authentication and date picker state
  - Efficient state updates and persistence

- **Navigation**
  - React Navigation for screen navigation
  - Authentication-based routing
  - Smooth transitions between screens

## Tech Stack

- **Framework**: React Native (Expo)
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation v6
- **Date/Time**: Moment.js
- **Storage**: AsyncStorage
- **HTTP Client**: Axios

## Project Structure

```
RydeuAssignment/
├── src/
│   ├── components/
│   │   ├── CustomCalendar.js      # 6-month calendar component
│   │   └── TimePicker.js          # Custom time picker
│   ├── navigation/
│   │   └── AppNavigator.js        # Navigation setup
│   ├── screens/
│   │   ├── LoginScreen.js         # Login screen
│   │   └── HomeScreen.js          # Home screen
│   ├── services/
│   │   └── authService.js         # Authentication API service
│   ├── store/
│   │   ├── authSlice.js           # Authentication state slice
│   │   ├── datePickerSlice.js     # Date picker state slice
│   │   └── store.js               # Redux store configuration
│   └── utils/                      # Utility functions (if needed)
├── App.js                          # App entry point
├── package.json
└── README.md
```

## Installation & Setup

### Quick Start (Recommended)

**Build and Install on Android Phone:**

```bash
# 1. Install dependencies
npm install

# 2. Generate native code (first time only)
npm run prebuild

# 3. Connect Android phone via USB with USB debugging enabled

# 4. Build and install on phone
npm run android
```

The app will automatically build and install on your connected Android device.

### Alternative: Using Expo Go

**Prerequisites:**
- Node.js (v14 or higher)
- Expo Go app installed on your phone

**Steps:**

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your preferred platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on physical device

### Enable USB Debugging (For Direct Install)

1. Go to **Settings** → **About Phone**
2. Tap **Build Number** 7 times
3. Go to **Settings** → **Developer Options**
4. Enable **USB Debugging**
5. Connect phone via USB and allow debugging when prompted

## Usage

### Login Credentials

Use these test credentials to login:
- **Email**: rydeu@email10p.org
- **Password**: 123456

### Features Guide

1. **Login**
   - Enter your email and password
   - Form validation ensures correct format
   - Successful login redirects to home screen
   - Authentication persists across app restarts

2. **Home Screen**
   - View user information in the header
   - Tap on date field to open custom calendar
   - Tap on time field to open custom time picker
   - Selected date and time are displayed in real-time
   - Tap logout button to sign out

3. **Custom Calendar**
   - Displays 6 months starting from current month
   - Navigate between months using Previous/Next buttons
   - Past dates are disabled
   - Current date is highlighted
   - Tap any future date to select

4. **Time Picker**
   - Scroll through hours (00-23) and minutes (00-59)
   - Preview shows selected time
   - Tap confirm to apply selection

## API Integration

The app integrates with the Rydeu staging API:

**Endpoint**: `https://new-api-staging.rydeu.com/login`

**Request Format**:
```json
{
  "email": "rydeu@email10p.org",
  "password": "123456",
  "type": "customer"
}
```

## State Management

### Redux Slices

1. **authSlice**
   - `isAuthenticated`: Authentication status
   - `user`: User information
   - `token`: Authentication token
   - `loading`: Loading state
   - `error`: Error messages

2. **datePickerSlice**
   - `selectedDate`: Selected date (YYYY-MM-DD)
   - `selectedTime`: Selected time (HH:mm)
   - `isCalendarVisible`: Calendar modal visibility
   - `isTimePickerVisible`: Time picker modal visibility

## Code Quality

- Clean and organized code structure
- Consistent coding style
- Component-based architecture
- Proper separation of concerns
- Error handling and validation
- Responsive design for multiple screen sizes

## Best Practices Implemented

- **Security**: No hardcoded sensitive data, secure storage
- **Performance**: Optimized re-renders with Redux
- **User Experience**: Loading states, error handling, validation
- **Code Organization**: Modular structure, reusable components
- **Styling**: Consistent design system, responsive layouts

## Testing

To test the application:

1. Start the app and verify login screen appears
2. Test form validation with invalid inputs
3. Login with provided credentials
4. Verify navigation to home screen
5. Test date picker functionality
6. Test time picker functionality
7. Verify logout functionality
8. Restart app to test persistent authentication

## Platform Support

- ✅ iOS
- ✅ Android
- ✅ Responsive design for various screen sizes

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm start` | Start Expo development server |
| `npm run prebuild` | Generate native Android/iOS folders (first time only) |
| `npm run android` | Build and install on connected Android device |
| `npm run android:release` | Build optimized release version for Android |
| `npm run android:expo` | Run with Expo Go on Android |
| `npm run ios` | Build and install on iOS device (Mac only) |
| `npm run ios:release` | Build optimized release version for iOS |
| `npm run prebuild:clean` | Clean and regenerate native folders |

## Dependencies

```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/native-stack": "^6.x",
  "@reduxjs/toolkit": "^2.x",
  "@react-native-async-storage/async-storage": "^1.x",
  "axios": "^1.x",
  "moment": "^2.x",
  "react-redux": "^9.x",
  "react-native-screens": "^3.x",
  "react-native-safe-area-context": "^4.x"
}
```

## Future Enhancements

- Add more user profile fields
- Implement password reset functionality
- Add biometric authentication
- Implement dark mode
- Add date range selection
- Include recurring date selection
- Add localization support

## Troubleshooting

### Common Issues

1. **Metro bundler cache issues**
   ```bash
   npm start -- --clear
   ```

2. **Device not detected (adb devices shows nothing)**
   ```bash
   # Restart adb
   adb kill-server
   adb start-server
   adb devices

   # Make sure USB debugging is enabled on your phone
   ```

3. **Build fails after adding native code**
   ```bash
   npm run prebuild:clean
   npm run android
   ```

4. **Module not found errors**
   ```bash
   rm -rf node_modules
   npm install
   ```

5. **Android build errors**
   - Make sure Android SDK is installed
   - Check that USB debugging is enabled
   - Try a different USB cable
   - Select "File Transfer" mode on your phone

6. **First build takes long time**
   - First build downloads dependencies and compiles native code
   - Subsequent builds will be much faster

## Author

Zaid Ansari

## License

This project is for assignment purposes only.
