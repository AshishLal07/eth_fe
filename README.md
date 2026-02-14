# Ethara Frontend

A modern React + TypeScript frontend application for employee management and attendance tracking.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **React Router v7** - Routing
- **Tailwind CSS v4** - Styling
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Zod** - Validation
- **Radix UI** - Headless UI components

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # Base UI components (Button, Input, Card)
│   └── ProtectedRoute.tsx
├── constants/       # App constants and API endpoints
├── hooks/           # Custom React hooks
├── layouts/         # Layout components
├── pages/           # Page components
├── router/          # Routing configuration
├── services/        # API services
│   ├── api.ts              # Axios instance
│   ├── auth.service.ts     # Authentication
│   ├── employee.service.ts # Employees
│   └── attendance.service.ts
├── store/           # Redux store
│   └── slices/      # Redux slices
├── types/           # TypeScript types
├── utils/           # Utility functions
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_APP_NAME=Ethara
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run build:prod` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features

### Authentication

- JWT cookie-based authentication
- Login and registration pages
- Protected routes
- Automatic token management
- Automatic redirect on 401

### State Management

- Redux Toolkit for global state
- Auth slice with async thunks
- Typed hooks for Redux

### API Integration

- Axios client with interceptors
- Automatic token injection
- Error handling
- Service layer pattern

### UI Components

- Reusable components with Tailwind CSS
- Consistent design system
- Dark mode ready
- Responsive design

### Routing

- React Router v7
- Protected routes
- Layout-based routing
- 404 handling

## Backend Integration

This frontend is designed to work with the FastAPI backend at `http://localhost:8000`. The API endpoints are configured in `src/constants/index.ts`.

### API Endpoints

- **Auth**: `/api/auth/login`, `/api/auth/register`, `/api/auth/logout`, `/api/auth/me`
- **Employees**: `/api/employees`
- **Attendance**: `/api/attendance`

## Development Guidelines

### Adding a New Page

1. Create page component in `src/pages/`
2. Add route constant in `src/constants/index.ts`
3. Add route in `src/router/index.tsx`

### Adding a New Service

1. Create service file in `src/services/`
2. Define types in `src/types/index.ts`
3. Export from `src/services/index.ts`

### Adding a Redux Slice

1. Create slice in `src/store/slices/`
2. Add reducer to store in `src/store/index.ts`
3. Create typed selectors and actions

## License

MIT
