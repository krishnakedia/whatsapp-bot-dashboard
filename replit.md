# WhatsApp Bot Dashboard

## Overview

This is a full-stack WhatsApp bot application built with React frontend and Express backend. The system provides a web dashboard for monitoring and managing WhatsApp bot operations, including sending messages, viewing connection status, tracking statistics, and managing system logs. The application uses WhatsApp Web.js for WhatsApp integration and provides a REST API for programmatic access.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with dark theme support and custom WhatsApp-inspired color scheme
- **State Management**: TanStack Query for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework using TypeScript
- **Development**: TSX for TypeScript execution in development
- **Build System**: ESBuild for production bundling
- **API Design**: RESTful endpoints with JSON communication
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Custom request logging middleware with performance metrics

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Fallback Storage**: In-memory storage implementation for development/testing
- **Connection**: Neon Database serverless PostgreSQL for production

### Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL-backed session storage
- **User Model**: Basic username/password authentication system
- **Security**: Password hashing and session-based authentication

### Core Features
- **WhatsApp Integration**: WhatsApp Web.js client with QR code authentication
- **Message Management**: Send/receive messages with persistent storage
- **Bot Status Monitoring**: Real-time connection status and health checks
- **Statistics Tracking**: Message counts, active chats, and API usage metrics
- **System Logging**: Structured logging with different severity levels
- **Dashboard Interface**: Real-time dashboard with status cards and message history

## External Dependencies

### WhatsApp Integration
- **whatsapp-web.js**: Core WhatsApp Web client library for message handling
- **qrcode**: QR code generation for WhatsApp authentication
- **puppeteer**: Headless browser automation (used by WhatsApp Web.js)

### Database & ORM
- **@neondatabase/serverless**: Neon serverless PostgreSQL driver
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **drizzle-zod**: Zod schema generation from Drizzle schemas
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI & Styling
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for styling components
- **clsx**: Utility for constructing className strings

### Development Tools
- **vite**: Fast build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development features
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

### Validation & Forms
- **zod**: TypeScript-first schema validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolver for React Hook Form

### State Management & Data Fetching
- **@tanstack/react-query**: Powerful data synchronization for React
- **date-fns**: Modern JavaScript date utility library