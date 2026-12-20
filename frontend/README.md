# Frontend

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.17.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Deployment

The Angular app is deployed to GitHub Pages by `.github/workflows/deploy-pages.yml`.
The backend is deployed separately to Render using the repository-level `render.yaml`.

1. In Render, create a Blueprint from this repository and deploy the `nilima-portfolio-api` service.
2. In GitHub, add an Actions repository variable named `API_BASE_URL` with the Render service URL, for example `https://nilima-portfolio-api.onrender.com` (without a trailing slash).
3. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.
4. Push to `main` or run the **Deploy Angular portfolio to GitHub Pages** workflow manually.

The Pages workflow sets the Angular base path from the repository name. The Render CORS
configuration allows `https://nilimapriyu.github.io` and the local Angular development origins.
Update `FRONTEND_ORIGIN` in `render.yaml` if the GitHub Pages account or a custom domain changes.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
