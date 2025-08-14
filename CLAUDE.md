# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a React TypeScript library that provides React wrapper components for GridStack.js, a modern drag-and-drop grid layout library. The project creates a React-friendly API for building dynamic, responsive grid layouts with support for nested sub-grids.

## Development Commands
- `npm run dev` - Start Vite development server with hot reload
- `npm run build` - Build for production (TypeScript compilation + Vite build)
- `npm run lint` - Run ESLint on all TypeScript/TSX files
- `npm run preview` - Preview production build locally

## Core Architecture

### Provider Pattern
The library uses a dual-provider pattern:
- **GridStackProvider**: Manages GridStack instance state, widget metadata, and provides CRUD operations for widgets/sub-grids
- **GridStackRenderProvider**: Handles DOM rendering, widget container management, and React Portal integration

### Key Components
- **GridStackRender**: Renders widgets as React components using createPortal to mount them in GridStack-managed DOM containers
- **Widget System**: Widgets are defined as JSON in `content` field with `{ name: "ComponentName", props: {...} }` format

### State Management
- Widget metadata stored in `rawWidgetMetaMap` (Map<string, GridStackWidget>)
- Widget containers tracked via WeakMap for grid instance isolation
- Uses `react-fast-compare` for deep equality checks on options

### Context System
Three contexts provide different levels of access:
- `GridStackContext`: Grid instance and widget operations
- `GridStackRenderContext`: DOM container access for portals
- `GridStackWidgetContext`: Individual widget metadata

### Component Registration
Components must be registered in a `ComponentMap` object passed to `GridStackRender`. The demo shows this pattern with a `Text` component.

## Key Implementation Details

### Widget Content Format
All widget content must be JSON strings:
```typescript
content: JSON.stringify({
  name: "ComponentName",
  props: { /* component props */ }
})
```

### Sub-Grid Support
Sub-grids are first-class citizens with their own options and nested widget management. The library handles recursive widget ID management and container mapping.

### Responsive Design
Uses GridStack's column-based responsive system with breakpoints defined in `BREAKPOINTS` array.

## Dependencies
- **gridstack**: Core grid library (^12.3.3)
- **react-fast-compare**: Deep equality comparisons (^3.2.2)
- **Vite + TypeScript**: Build tooling and development