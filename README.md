# Activity Finder Frontend

A modern, responsive web application for discovering and booking local sports activities. Built with Next.js 14, TypeScript, and Tailwind CSS with a custom design system.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up Husky for git hooks:

```bash
npm run prepare
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Storybook

To run Storybook for component development:

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to view the component library.

## 🎨 Design System

This project implements a custom design system based on Figma designs. The design system includes:

### Design Tokens

- **Colors**: Primary, secondary, success, error, warning color palettes
- **Typography**: Inter font family with consistent sizing and spacing
- **Spacing**: 4px base unit with consistent spacing scale
- **Shadows**: Card, hover, and modal shadow variants
- **Border Radius**: Consistent radius values for different component types

### Components

All components are built with:

- TypeScript for type safety
- Tailwind CSS for styling
- Storybook for documentation and testing
- Responsive design principles

### Figma Integration

The design system is configured to match Figma designs exactly:

- Design tokens extracted from Figma
- Pixel-perfect component implementation
- Responsive breakpoints matching Figma designs

## 🛠️ Development

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run storybook` - Start Storybook
- `npm run build-storybook` - Build Storybook

### Code Quality

This project uses:

- **ESLint** for code linting
- **Prettier** for code formatting
- **Husky** for git hooks
- **lint-staged** for pre-commit checks

### Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
├── lib/                # Utility functions and configurations
├── types/              # TypeScript type definitions
└── styles/             # Global styles and design system

stories/                # Storybook stories
.storybook/            # Storybook configuration
```

## 📋 Implementation Plan

This project follows a structured implementation plan with the following phases:

1. ✅ Project setup and design system foundation
2. 🔄 Design system and base components
3. ⏳ Data models and TypeScript interfaces
4. ⏳ Search functionality and multi-modal input
5. ⏳ Provider + venue results display
6. ⏳ Provider pages implementation
7. ⏳ Activity detail pages
8. ⏳ Booking flow implementation
9. ⏳ User account and booking management
10. ⏳ Responsive design and mobile optimization
11. ⏳ Performance optimization and error handling
12. ⏳ Integration and final testing

## 🔧 Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Component Development**: Storybook
- **Code Quality**: ESLint, Prettier, Husky
- **Package Manager**: npm

## 📝 Requirements

This application implements the following key requirements:

- Multi-modal search (location, provider, activity type, natural language)
- Provider + venue result cards with clickable navigation
- Advanced filtering by sport type, date, time, and price
- Provider pages with comprehensive information
- Activity detail pages with booking capabilities
- Responsive design for mobile and desktop
- Performance optimization and error handling

For detailed requirements, see the [requirements document](.kiro/specs/activity-finder-frontend/requirements.md).

## 🎯 Design Goals

- **Pixel-perfect implementation** of Figma designs
- **Responsive design** that works seamlessly across devices
- **Performance optimization** for fast loading and smooth interactions
- **Accessibility compliance** with WCAG 2.1 AA standards
- **Type safety** throughout the application
- **Component reusability** through a well-structured design system
