# Vue Todo App 📝

A modern, responsive todo application built with Vue 3, Pinia, and TypeScript. Features a beautiful Vue-themed green UI with localStorage persistence and comprehensive todo management capabilities.

## 🌐 Live Demo

**[View Live App](https://todo-app-alexios-projects.vercel.app/)** ✨

Deployed on Vercel with automatic deployments from the main branch.

![Vue](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-42b883?style=for-the-badge&logo=vue.js&logoColor=white)

## ✨ Features

- **Complete CRUD Operations**: Create, read, update, delete todos
- **Todo Management**: Mark complete/incomplete, edit titles and descriptions
- **Bulk Actions**: Mark all complete/incomplete, remove completed todos
- **Persistent Storage**: Auto-save to localStorage with `vue-tasks-todo` key
- **Responsive Design**: Mobile-first approach with breakpoint optimization
- **Vue-Themed UI**: Beautiful green (#42b883) color scheme with gradients
- **Modern Icons**: Material Design Icons for intuitive interactions
- **Individual Todo Details**: Dedicated page with comprehensive information
- **Real-time Updates**: Instant UI feedback for all operations

## 🚀 Quick Start

### Prerequisites
- Node.js ^20.19.0 || >=22.12.0
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/alexdonu/learn-pinia.git
cd learn-pinia

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev          # Start Vite dev server with hot reload
npm run build        # Type-check and build for production
npm run type-check   # Run Vue TypeScript compiler
npm run lint         # Run oxlint and ESLint with auto-fix
npm run format       # Format code with Prettier
```

## 🔧 Technology Stack

- **Vue 3**: Composition API with `<script setup>` syntax
- **Pinia**: Modern state management with Composition API pattern
- **TypeScript**: Strict type checking for better development experience
- **Vue Router**: Client-side routing with lazy loading
- **Vite**: Fast build tool with Rolldown integration
- **Material Design Icons**: Clean, recognizable iconography

## 💾 Data Persistence

The application automatically saves todos to browser localStorage:
- **Key**: `vue-tasks-todo`
- **Auto-save**: Changes are saved immediately
- **Auto-load**: Data loads on application start
- **Error handling**: Graceful fallbacks if localStorage is unavailable

## 🌐 Deployment

### Live Production
The app is deployed on **Vercel** at: https://todo-app-alexios-projects.vercel.app/

### Deploy Your Own

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The project includes `vercel.json` configuration for optimal SPA deployment with proper routing.

### Local Network Access

Development server is configured for local network access:

```bash
npm run dev
# Access from other devices: http://[YOUR_IP]:5173
```

## 📱 Responsive Design

- **Mobile**: < 768px (stacked layout, touch-optimized)
- **Tablet**: 768px - 1024px (optimized spacing)
- **Desktop**: > 1024px (max-width: 1024px, centered)

## 🎨 Design System

- **Primary Color**: Vue Green (#42b883)
- **UI Elements**: Card-based layout with subtle shadows and gradients
- **Typography**: Modern font stack with proper hierarchy
- **Interactions**: Smooth hover effects and transitions
- **Icons**: Material Design Icons for edit, delete, and completion actions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

Built with ❤️ using Vue 3 + Pinia + TypeScript
