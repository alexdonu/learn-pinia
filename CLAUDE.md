# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` - Start Vite dev server with hot reload
- **Build**: `npm run build` - Type-check and build for production (runs `type-check` and `build-only` in parallel)
- **Type checking**: `npm run type-check` - Run Vue TypeScript compiler to check types
- **Linting**: `npm run lint` - Run both oxlint and ESLint with auto-fix
- **Formatting**: `npm run format` - Format code with Prettier

## Project Architecture

This is a Vue 3 + TypeScript + Pinia learning project built with Vite.

### Key Technologies
- **Vue 3** with Composition API and `<script setup>` syntax
- **Pinia** for state management (stores in `src/stores/`)
- **Vue Router** for client-side routing
- **TypeScript** with strict type checking
- **Vite** as build tool with Rolldown integration

### Project Structure
- `src/main.ts` - Application entry point, sets up Pinia and Vue Router
- `src/stores/` - Pinia stores using Composition API pattern
- `src/router/` - Vue Router configuration with lazy loading
- `src/views/` - Page-level components
- `src/components/` - Reusable Vue components
- `@` alias points to `src/` directory

### State Management Pattern
Pinia stores use the Composition API pattern with `defineStore()`. Example store structure:
```typescript
export const useCounterStore = defineStore('counter', () => {
  const state = ref(initialValue)
  const computed = computed(() => derivedValue)
  function action() { /* mutations */ }
  return { state, computed, action }
})
```

### Tooling Configuration
- **Dual linting**: Uses both oxlint (fast) and ESLint (comprehensive) 
- **TypeScript**: Multi-config setup with separate configs for app and node
- **Node version**: Requires Node.js ^20.19.0 || >=22.12.0
- **Vue DevTools**: Enabled in development for debugging