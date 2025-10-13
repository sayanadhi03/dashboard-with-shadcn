# Dashboard with shadcn/ui

A modern, responsive dashboard application built with Next.js 15, TypeScript, and shadcn/ui components. Features comprehensive authentication, data visualization, and a clean, professional interface.

## ✨ Features

- 🔐 **Complete Authentication System**
  - User registration and login
  - JWT-based authentication
  - Password reset functionality
  - Protected routes with middleware
  - Profile management

- 📊 **Data Visualization**
  - Interactive charts (Bar, Pie, Area) using Recharts
  - Responsive dashboard layout
  - Real-time data display
  - Custom chart components

- 🎨 **Modern UI/UX**
  - Built with shadcn/ui components
  - Dark/Light theme support
  - Responsive design
  - Collapsible sidebar navigation
  - Professional styling with Tailwind CSS

- 🛡️ **Security & Performance**
  - MongoDB integration
  - Secure password hashing
  - JWT token management
  - Next.js 15 with Turbopack
  - TypeScript for type safety

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Database:** MongoDB
- **Authentication:** JWT with jose
- **UI Library:** shadcn/ui
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Fonts:** Geist Sans & Geist Mono

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or cloud)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sayanadhi03/dashboard-with-shadcn.git
cd dashboard-with-shadcn
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NEXTAUTH_SECRET=your_nextauth_secret_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/auth/          # Authentication API routes
│   ├── dashboard/         # Dashboard page
│   ├── login/            # Login page
│   ├── signup/           # Registration page
│   ├── profile/          # User profile page
│   └── reset-password/   # Password reset page
├── components/           # Reusable components
│   ├── ui/              # shadcn/ui components
│   └── charts/          # Chart components
├── context/             # React context providers
├── lib/                 # Utility functions
├── models/              # Database models
└── middleware.ts        # Route protection middleware
```

## 🔑 Authentication Flow

1. **Registration:** Users can create accounts with name, email, and password
2. **Login:** Secure authentication with JWT tokens
3. **Protected Routes:** Middleware automatically protects dashboard routes
4. **Profile Management:** Users can update their profile and avatar
5. **Password Reset:** Email-based password recovery system

## 📊 Dashboard Features

- **Analytics Overview:** Key metrics and statistics cards
- **Interactive Charts:** Multiple chart types for data visualization
- **Responsive Layout:** Optimized for desktop, tablet, and mobile
- **Theme Support:** Toggle between light and dark modes
- **Sidebar Navigation:** Collapsible sidebar with organized menu items

## 🎨 UI Components

Built with shadcn/ui for consistent, accessible components:
- Forms and inputs
- Navigation and menus
- Cards and layouts
- Charts and data display
- Buttons and interactive elements

## 🚀 Deployment

### Deploy on Vercel

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new):

1. Connect your GitHub repository
2. Add environment variables
3. Deploy with one click

### Other Deployment Options

- **Docker:** Containerize the application
- **AWS/GCP:** Deploy on cloud platforms
- **Self-hosted:** Deploy on your own server

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Adding New Features

1. Create components in `src/components/`
2. Add API routes in `src/app/api/`
3. Update authentication logic in `src/context/AuthContext.tsx`
4. Modify middleware for route protection

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.
