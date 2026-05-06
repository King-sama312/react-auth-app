# Authentication App

A simple React authentication application that demonstrates frontend authentication with API requests, session management, and user state handling.

## Overview

This project implements a complete authentication flow using the FreeAPI Authentication Module. It includes user registration, login, logout, and profile viewing functionality.

## Features

- **User Registration** - Create new accounts with email, username, password, and role
- **User Login** - Authenticate with username and password
- **User Logout** - Clear the active session
- **Profile Page** - View current user details
- **Loading States** - Visual feedback during API requests
- **Error Handling** - Clear error messages for failed operations
- **Protected Routes** - Automatic redirects based on auth state
- **Clean UI** - Modern design using Tailwind CSS

## Tech Stack

- **React 18** - Frontend framework
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## Project Structure

```
auth-app/
├── src/
│   ├── context/
│   │   └── AuthContext.tsx    # Authentication state management
│   ├── components/
│   │   ├── LoginForm.tsx     # Login form component
│   │   ├── RegisterForm.tsx   # Registration form component
│   │   └── Profile.tsx        # User profile component
│   ├── App.tsx                # Main app with routing
│   ├── main.tsx               # Entry point
│   └── App.css                # Base styles
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## API Endpoints

The app uses the FreeAPI Authentication Module:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/users/register` | POST | Create a new user account |
| `/api/v1/users/login` | POST | Authenticate user |
| `/api/v1/users/logout` | POST | End user session |
| `/api/v1/users/current-user` | GET | Get current user details |

### Request/Response Format

**Register**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "USER",
  "username": "johndoe"
}
```

**Login**
```json
{
  "password": "password123",
  "username": "johndoe"
}
```

## How It Works

### Authentication State Management

The `AuthContext` provides global authentication state using React Context:

```typescript
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
}
```

### Route Protection

The app uses protected routes to secure pages:

- **ProtectedRoute** - Requires authentication, redirects to login if not logged in
- **AuthRoute** - Redirects logged-in users to profile

```typescript
// Protected: Only accessible when logged in
<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

// Auth: Only accessible when NOT logged in
<Route path="/login" element={<AuthRoute><LoginForm /></AuthRoute>} />
```

### API Integration

All API calls use the Fetch API:

```typescript
async function login(username: string, password: string) {
  const response = await fetch('https://api.freeapi.app/api/v1/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'Login failed');
  }
  
  setUser(data.data);
}
```

## Installation & Setup

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Install Dependencies

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

Visit `http://localhost:5173`

### Build for Production

```bash
pnpm build
```

The build output is in the `dist/` directory.

### Preview Production Build

```bash
pnpm preview
```

## Usage

1. **Register**: Visit `/register` to create a new account
2. **Login**: Visit `/login` to sign in with existing credentials
3. **Profile**: After logging in, view your profile at `/profile`
4. **Logout**: Click the logout button on the profile page

## Key Concepts

### State Management

The app uses React's Context API for global state:
- User authentication state is accessible anywhere in the app
- Prevents prop drilling for auth data

### Conditional Rendering

Different UI elements show based on auth state:
```typescript
{user ? <Profile /> : <LoginForm />}
```

### Error Handling

Both local validation and API errors are handled:
```typescript
const [error, setError] = useState<string | null>(null);

// Display errors in the UI
{error && <div className="error">{error}</div>}
```

### Loading States

Visual feedback during async operations:
```typescript
{loading ? <Spinner /> : <Button />}
```

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

```bash
# Build for production
pnpm build

# Output in dist/ folder
```

### Deploy to Netlify

1. Build the project: `pnpm build`
2. Drag the `dist/` folder to Netlify

## Troubleshooting

### CORS Errors

If you encounter CORS errors, ensure:
- The API server allows your origin
- You're not using `credentials: 'include'` with wildcard origins

### Authentication Not Persisting

The current implementation uses React state for auth. For persistence:
- Add localStorage/sessionStorage
- Or use cookies with proper CORS configuration

## License

MIT