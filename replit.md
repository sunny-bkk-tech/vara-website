# Overview

This is a modern VR/AR EdTech company website for VARA EdTech, a Thailand-based immersive technology company. The application is built as a full-stack web application with a React frontend and Express.js backend, showcasing the company's services in VR/AR education, real estate, healthcare, and e-commerce solutions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the user interface
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for client-side routing instead of React Router
- **TailwindCSS** for styling with custom design system and animations
- **shadcn/ui** component library for consistent UI components
- **Framer Motion** for smooth animations and transitions
- **React Hook Form** with Zod validation for form handling
- **TanStack Query** for server state management and API calls

## Backend Architecture
- **Express.js** server with TypeScript
- **RESTful API** design with routes for contact forms and newsletter subscriptions
- **In-memory storage** implementation with abstraction layer for easy database migration
- **Zod schemas** for request validation shared between frontend and backend
- **CORS and security middleware** for API protection

## Data Storage Solutions
- Currently uses **in-memory storage** for development/testing
- **Drizzle ORM** configured with PostgreSQL schema for production deployment
- **Neon Database** integration ready for serverless PostgreSQL
- Database schema includes users, contacts, and newsletter subscriptions tables

## Design System
- **Custom brand colors** (VARA purple, cyan, emerald, blue gradients)
- **Dark theme** with glassmorphism effects and animated backgrounds
- **Responsive design** with mobile-first approach
- **CSS custom properties** for theme consistency
- **Animation library** with floating elements and gradient effects

## Key Features
- Multi-page website (Home, About, Services, Team, Contact)
- Contact form with server-side validation
- Newsletter subscription functionality
- Team showcase with social media integration
- Responsive navigation with mobile menu
- Theme toggle capability (dark/light mode support)
- Testimonials and statistics sections

# External Dependencies

## UI and Styling
- **@radix-ui/react-*** - Comprehensive set of accessible UI primitives for all interactive components
- **tailwindcss** - Utility-first CSS framework for styling
- **class-variance-authority** - For creating type-safe component variants
- **clsx** and **tailwind-merge** - For conditional className handling

## Animation and Interaction
- **framer-motion** - Animation library for smooth transitions and micro-interactions
- **embla-carousel-react** - Carousel component for image galleries

## Form Handling
- **react-hook-form** - Performant form library with minimal re-renders
- **@hookform/resolvers** - Validation resolvers for React Hook Form
- **zod** - TypeScript-first schema validation

## Data Fetching
- **@tanstack/react-query** - Server state management and caching
- **wouter** - Minimalist routing library

## Backend Infrastructure
- **express** - Web application framework for Node.js
- **drizzle-orm** - Type-safe ORM for database operations
- **drizzle-zod** - Integration between Drizzle ORM and Zod validation
- **@neondatabase/serverless** - Serverless PostgreSQL database client

## Development Tools
- **vite** - Build tool and development server
- **typescript** - Static type checking
- **tsx** - TypeScript execution engine for Node.js
- **esbuild** - Fast JavaScript bundler for production builds

## Icons and Fonts
- **lucide-react** - Icon library for consistent iconography
- **Google Fonts** - Inter font family for typography