# Crawler (Frontend)

A Vue 3 + TypeScript frontend built with Vite and Element Plus, for the crawler project.

## Tech Stack

- **Framework:** Vue 3
- **Language:** TypeScript
- **Build Tool:** Vite 8
- **UI Library:** Element Plus
- **HTTP Client:** Axios
- **Type Checking:** vue-tsc

## Prerequisites

- [Node.js](https://nodejs.org/) `^22.18.0` or `>=24.12.0`
- npm (bundled with Node.js)

Check your versions:

```bash
node -v
npm -v
```

## Installation

1. **Clone the repository**

```bash
   git clone <your-repository-url>
   cd crawler
```

2. **Install dependencies**

```bash
   npm install
```

3. **Set up environment variables** (if needed)

   Create a `.env` file in the project root for API endpoints or other config:

```env
   VITE_API_BASE_URL=http://localhost:3000
```

   > Adjust based on what your app actually reads via `import.meta.env`.

## Running the Project

### Development mode

Starts the Vite dev server with hot-reload:

```bash
npm run dev
```

### Type checking

Runs `vue-tsc` to check types across `.vue` and `.ts` files:

```bash
npm run type-check
```

### Production build

Type-checks and builds the app for production (output in `dist/`):

```bash
npm run build
```

### Preview production build

Serves the built app locally to preview the production output:

```bash
npm run preview
```

## Project Structure
