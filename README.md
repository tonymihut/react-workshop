## React Workshop

- `npm install` to install dependencies
- `npm run dev` to start the project - local server at `http://localhost:5173/`

### Goals

- Read and reason about existing React code (JSX, components, hooks)
- Make safe changes: props, state, effects, forms, data fetching
- Understand project setup, and common libraries (React Query?, Router)
- Build confidence with small, production-like tasks

### G2H Prerequisites

- HTML & CSS (semantic markup, layout, selectors)
- JavaScript (ES6+: let/const, arrow functions, destructuring, modules)
- Basic TypeScript (types, interfaces, generics)
- DOM & Web APIs (querySelector, event listeners)
- Node.js & npm/pnpm (install packages, run scripts)

### Core React Basics

- JSX syntax
- Conditional rendering
- Components (functional)
- Props
- Lists & keys
- State & lifecycle hooks
- Event handling & forms

### Other Common Concepts

- Data fetching
- Refs
- Context
- Routing
- State management patterns

---

### Topics Overview

1. JSX (syntax, attributes)

2. Components & Props (functional components, typing props, children)

3. State Management & Effects (useState/useEffect patterns, cleanup, dependencies)

4. Lists, Keys & Refs (stable keys, DOM access via useRef)

5. Event Handling & Forms (controlled vs uncontrolled, synthetic events concept)

6. Data Fetching / React Query (issues with fetch, caching etc.)

7. Custom Hooks & Composition (logic extraction, reuse)

8. Context & Routing (React context, React Router basics)

9. Global State Management Patterns (lifting state)

G2H. Styling

G2H. Tooling (Vite, ESLint, Prettier, folder structure)

---

### Session Breakdown

#### Session 1: JSX Fundamentals

- Understand JSX as syntax and structure, aka "read" JSX
- Relationship between JSX, what is returned, and how it renders
- Interpolation & conditional rendering

#### Session 2: Components & Props

- Write typed props
- Distinguish presentational vs container components
- Apply composition over nesting (children, render props)

#### Session 3: State Management & Effects

- Decide when to store vs derive state
- Use functional state updates
- Implement effect cleanup (timers, subscriptions)

#### Session 4: Lists, Keys & Refs

- Render lists
- Index keys and reconciliation
- Ref
- Autofocus

#### Session 5: Event Handling & Forms

- Controlled inputs with validation
- Prevent unnecessary re-renders via handler patterns (`useCallback`)
- Validate fields

#### Session 6: Data Fetching & React Query

- Fetch + effect
- Replace `useEffect` + fetch with React Query (validate if React Query is used and worth going into)
- Handling loading, error, and empty states

#### Session 7: Custom Hooks & Composition

- Identify duplication worth extracting
- Clean hook dependencies

#### Session 8: Context & Routing

- React context for theming, user info or similar use cases
- React Router basics (routes, links, params)
- Lazy loading routes with `React.lazy`

#### Session 9: Global State Management Patterns

- Managing global state with context
- When context isn't enough

#### [G2H] Session 10: Styling & Tooling (Vite, ESLint, Prettier, Folder Structure)

- Bundlers & Vite
- Project structure conventions
- Linting and formatting
- SCSS, CSS-in-JS, CSS Modules, Tailwind

---

### “Think in React” & common foot-guns

- Design top-down: component tree first
- Single source of truth: lift shared state
- Unidirectional data flow reduces coupling
- Pitfalls:
  - Missing keys in lists
  - Stale closures in effects
  - Mutating state directly
  - Over-rendering large subtrees
  - Mixing controlled & uncontrolled inputs
  - Overusing context for high-frequency updates
  - Deriving data inside effects unnecessarily

---

### Resources

- React Docs: <https://react.dev/> (legacy: <https://reactjs.org/>)
- Thinking in React: <https://react.dev/learn/thinking-in-react>
- MDN: <https://developer.mozilla.org/>
- ESLint: <https://eslint.org/>
- Prettier: <https://prettier.io/>
- React Testing Library: <https://testing-library.com/docs/react-testing-library/intro/>
- Blogs: Kent C. Dodds, Dave Ceddia, Overreacted.io

---

### Useful cheat sheets to build

- Hooks lifecycle & dependency reasoning
- React Query states & invalidation flow
- Routing patterns & lazy loading
- Controlled form patterns
- State decision matrix
