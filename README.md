# Taskflow

A responsive task-management web app built with React, TypeScript, and Vite. Taskflow keeps your task list in the browser, with filters, editing, completion tracking, and deletion.

## Features

- Add tasks quickly from a single input field
- Mark tasks as active or complete
- Edit task titles inline
- Delete tasks
- Filter tasks by **All**, **Active**, or **Done**
- Automatically save tasks and the selected filter in `localStorage`
- Responsive layout for desktop and mobile
- Accessible controls, labels, and filter states

## Tech Stack

- React 19
- TypeScript
- Vite 8
- CSS
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone <your-repository-url>
cd taskflow
npm install
```

### Run Locally

```bash
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## How Data Is Stored

Taskflow uses the browser's `localStorage`:

- Tasks are stored under `Taskflow-task`
- The selected filter is stored under `All`
- Data remains available after refreshing or reopening the app
- Clearing site data in the browser removes the saved tasks and filter

No backend or account is required.

## Project Structure

```text
taskflow/
├── src/
│   ├── components/
│   │   ├── AddTaskForm.tsx
│   │   ├── FilterBar.tsx
│   │   ├── Header.tsx
│   │   ├── TaskBoard.tsx
│   │   ├── TaskCard.tsx
│   │   └── TaskList.tsx
│   ├── hooks/
│   │   ├── useLocalStorage.ts
│   │   └── useWindowWidth.ts
│   ├── types/
│   │   └── type.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Usage

1. Enter a task title in the input field.
2. Select **Add task** or press Enter.
3. Select a task title to edit it.
4. Use the checkbox to mark it complete or active.
5. Use **All**, **Active**, or **Done** to filter the list.
6. Select the `×` button to delete a task.

## Production Build

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`.
