# Taskflow — React ToDo Planner

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Material UI](https://img.shields.io/badge/Material%20UI-5-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![Azure Static Web Apps](https://img.shields.io/badge/Azure-Static%20Web%20Apps-0078D4?logo=microsoftazure&logoColor=white)](https://azure.microsoft.com/products/app-service/static/)

A responsive task planner built with React and Material UI. Tasks can be added, completed, filtered and deleted; the browser stores the task list in local storage.

## Features

- Add and delete tasks
- Mark tasks as complete or active
- Filter all, active and completed tasks
- View completion progress
- Persist tasks in browser local storage
- Responsive layout for desktop and mobile

## Technology stack

- React 18
- Material UI and Material UI Icons
- Create React App / react-scripts
- Jest and React Testing Library
- Azure Static Web Apps workflow for deployment

## Run locally

Prerequisites: Node.js 20 LTS or a compatible supported Node.js version and npm.

```bash
git clone https://github.com/rahulsharma582/terraform-16-Aug.git
cd terraform-16-Aug
npm ci
npm start
```

Open `http://localhost:3000`.

## Test and build

Run the test suite:

```bash
npm test -- --watchAll=false
```

Create the production bundle:

```bash
npm run build
```

The static production output is written to `build/`.

## Deployment

The repository includes an Azure Static Web Apps workflow under `.github/workflows/`. It builds the React app and publishes the `build/` output. Configure the repository's Azure Static Web Apps deployment token as a GitHub Actions secret before enabling deployment.

For a traditional NGINX host, copy the contents of `build/` to the configured web root. If client-side routes are introduced later, add an appropriate SPA fallback rewrite.

## Project structure

```text
.
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── static assets
├── src/
│   ├── App.js
│   ├── App.test.js
│   ├── TodoApp.js
│   ├── theme.js
│   ├── index.js
│   ├── index.css
│   └── setupTests.js
├── package.json
├── package-lock.json
└── README.md
```

## Data and backend boundary

The current implementation is a frontend-only demo and stores tasks in the browser. It does not currently call a backend API or synchronize tasks between devices. A future backend integration should define and document the API contract, authentication and error-handling behavior before enabling network calls.

## Security

- Do not commit API keys, credentials or environment-specific secrets.
- Configure deployment tokens as protected GitHub Actions secrets.
- Keep dependencies updated and review vulnerability alerts.
- Treat browser local storage as user-controlled client-side data, not a secure database.

## License

See [LICENSE](LICENSE).
