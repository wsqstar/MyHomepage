# Overview

This is a full-stack web application built with a React frontend and Express.js backend. The project appears to be a portfolio/personal website showcasing sections like About, Skills, Projects, and Contact. It uses modern web development practices with TypeScript, a component-based architecture using shadcn/ui components, and includes database integration capabilities using Drizzle ORM with PostgreSQL.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Animations**: Framer Motion for smooth animations and transitions
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Storage Interface**: Abstracted storage layer with both database and in-memory implementations
- **API Structure**: RESTful API with `/api` prefix for all routes
- **Development**: Hot module replacement via Vite integration in development mode

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Located in `shared/schema.ts` for type sharing between frontend and backend
- **Migrations**: Managed through Drizzle Kit with migrations stored in `./migrations`
- **User Model**: Basic user entity with ID, username, and password fields

## Project Structure
- **Monorepo**: Single repository with separate `client/`, `server/`, and `shared/` directories
- **Shared Types**: Database schema and types shared between frontend and backend
- **Component Organization**: UI components in `client/src/components/ui/` with feature components in main components directory
- **Path Aliases**: Configured for clean imports using `@/` for client code and `@shared/` for shared utilities

## Development Workflow
- **Build System**: Vite for frontend bundling, esbuild for server bundling
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared code
- **Database Management**: Drizzle Kit for schema management and migrations via `npm run db:push`
- **Environment**: Development and production modes with appropriate optimizations

# External Dependencies

## Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL driver for database connections
- **drizzle-orm**: Modern TypeScript ORM for database operations
- **drizzle-kit**: CLI tool for database schema management and migrations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI & Styling
- **@radix-ui/***: Collection of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for managing component variants
- **clsx** & **tailwind-merge**: Utilities for conditional and merged CSS classes
- **framer-motion**: Animation library for React components

## Development & Build Tools
- **vite**: Fast build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Replit-specific error handling
- **@replit/vite-plugin-cartographer**: Development environment integration
- **esbuild**: Fast JavaScript bundler for server-side code
- **tsx**: TypeScript execution environment for Node.js

## State Management & Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight router for React applications
- **react-hook-form**: Forms library with validation support
- **@hookform/resolvers**: Validation resolvers for form integration

## Utilities & Helpers
- **zod**: TypeScript-first schema validation
- **date-fns**: Date utility library
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command menu component for search interfaces