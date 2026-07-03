# TodoMVC — React + Vite

A classic [TodoMVC](https://todomvc.com/) implementation built with React 18 and Vite.

## Features

- Add, edit (double-click), toggle, and delete todos
- Toggle-all and clear-completed
- All / Active / Completed filters via URL hash routing (`#/`, `#/active`, `#/completed`)
- Live "items left" count
- Persists to `localStorage`

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  main.jsx              # React entry point
  App.jsx               # State (useReducer), persistence, filtering
  index.css             # TodoMVC styling
  components/
    TodoItem.jsx        # Single todo row with inline editing
    Footer.jsx          # Count, filters, clear-completed
```
