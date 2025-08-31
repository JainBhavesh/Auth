# React Native Authentication App 🔐

## Overview
This React Native app implements a complete authentication system using React Context API for state management and AsyncStorage for data persistence. Built with [Expo](https://expo.dev) using [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## 🚀 Quick Start

### Installation & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Run on your preferred platform**
   - [Development build](https://docs.expo.dev/develop/development-builds/introduction/)
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Expo Go](https://expo.dev/go) for quick testing

## ✨ Features Implemented

### 🔐 Authentication Context (`contexts/AuthContext.tsx`)
- **AuthProvider**: Wraps the entire app to provide authentication state
- **useAuth hook**: Custom hook to access authentication functions and state
- **Functions implemented**:
  - `login(email, password)`: Authenticates existing users
  - `signup(name, email, password)`: Creates new user accounts
  - `logout()`: Logs out the current user
  - `user`: Current authenticated user object
  - `loading`: Loading state for async operations

### 📱 Authentication Screens

#### Login Screen (`app/auth/login.tsx`)
- Email and password input fields
- Form validation for email format and required fields
- Error handling for invalid credentials
- Password visibility toggle (eye icon)
- Navigation to signup screen
- Beautiful UI with proper styling

#### Signup Screen (`app/auth/signup.tsx`)
- Name, email, and password input fields
- Form validation including:
  - Required field validation
  - Email format validation
  - Password minimum length (6 characters)
- Error handling for existing users
- Password visibility toggle
- Navigation to login screen
- Success alert on account creation

#### Home Screen (`app/(tabs)/index.tsx`)
- Displays user information (name, email, ID)
- User-friendly interface with icons
- Account actions section
- Logout functionality with confirmation dialog

### 🧭 Navigation & Flow
- Automatic navigation based on authentication state
- Protected routes that require authentication
- Smooth transitions between login/signup/home screens
- Navigation guards in root layout using [Expo Router](https://docs.expo.dev/router/introduction)

### 💾 Data Persistence (AsyncStorage)
- User data stored in AsyncStorage
- Authentication state persists across app restarts
- Registered users are saved and can log in later
- Secure storage of user credentials (simplified for demo)

### ✅ Form Validation & Error Handling
- Real-time form validation
- Clear error messages for users
- Email format validation using regex
- Password strength requirements
- Duplicate email prevention

### 🎨 UI/UX Design
- Modern, clean interface
- Consistent color scheme and typography
- Proper spacing and layouts
- Loading states and feedback
- Responsive design
- Icon integration with Ionicons

### 🌟 Bonus Features
- **Password Visibility Toggle**: Eye icon to show/hide passwords
- **User Profile Display**: Complete user information on home screen
- **Confirmation Dialogs**: Logout confirmation for better UX
- **Loading States**: Visual feedback during async operations

## 🏗️ Technical Implementation

### Architecture
```
app/
├── _layout.tsx           # Root layout with AuthProvider and navigation guards
├── auth/
│   ├── login.tsx         # Login screen
│   └── signup.tsx        # Signup screen
├── (tabs)/
│   └── index.tsx         # Home screen (protected)
contexts/
└── AuthContext.tsx       # Authentication context and logic
```

### Key Technologies
- **React Context API**: Global state management for authentication
- **AsyncStorage**: Local data persistence
- **Expo Router**: File-based navigation
- **TypeScript**: Type safety throughout the app
- **Ionicons**: Beautiful icons for UI

### Data Storage Structure
- `@auth_users`: Array of registered users
- `@auth_passwords`: Array of user passwords (same index as users)
- `@auth_current_user`: Currently logged-in user data

## 📱 How to Use

1. **First Time**: Register a new account on the signup screen
2. **Returning Users**: Login with your registered credentials
3. **Home Screen**: View your profile and logout when needed
4. **Persistence**: Your login state is saved, so you stay logged in between app restarts

## 🔒 Security Notes
- In a production app, passwords should be properly hashed
- Consider using more secure storage solutions for sensitive data
- Implement proper API authentication with tokens
- Add additional security measures like password complexity requirements

## 🛠️ Development Commands

```bash
npm start          # Start Expo development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run on web browser
npm run lint       # Run ESLint
```

## 🔄 Authentication Flow

The app automatically redirects users based on their authentication state:
- **Unauthenticated users** → Login screen
- **Authenticated users** → Home screen

## 📁 Project Structure

This project uses [file-based routing](https://docs.expo.dev/router/introduction). You can start developing by editing the files inside the **app** directory.

## 🚀 Getting a Fresh Project

When you're ready to start a new project, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## 📚 Learn More

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## 🤝 Join the Community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## 📄 License

This project is for educational purposes and demonstrates React Native authentication implementation using Context API and AsyncStorage.