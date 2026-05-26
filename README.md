# MyAngularApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.12.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.


``` bash 
find . -name "._*" -delete
 
```

``` bash
ng generate component features/dashboard/settings
```

``` bash
find . -name "._*" -delete
```
## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

# Real-World Scalable Folder Structure for Angular

This implementation plan details the migration of a flat Angular project to a professional, scalable, and modular folder structure. The design introduces path mapping aliases and organizes the application into `core`, `shared`, `features`, and `layout` directory groups.

## User Review Required

> [!NOTE]
> We will add sample pages (`home`, `login`, and a protected `dashboard`) with premium CSS/SCSS styling to visually demonstrate the architecture.

## Folder Structure

We will restructure the application structure and create helper modules to demonstrate best practices.

```
src/app/
├── core/                  # Singleton services, guards, interceptors, global state
│   ├── guards/
│   │   └── auth.guard.ts
│   └── services/
│       └── auth.service.ts
├── layout/                # Global layout elements (header, footer, sidebar)
│   ├── footer/
│   │   ├── footer.ts
│   │   ├── footer.html
│   │   └── footer.scss
│   └── header/
│       ├── header.ts
│       ├── header.html
│       └── header.scss
├── shared/                # Reusable, stateless UI components, pipes, directives
│   └── components/
│       ├── button/
│       │   ├── button.ts
│       │   ├── button.html
│       │   └── button.scss
│       └── card/
│           ├── card.ts
│           ├── card.html
│           └── card.scss
├── features/              # Feature modules containing route-specific views
│   ├── auth/
│   │   └── login/
│   │       ├── login.ts
│   │       ├── login.html
│   │       └── login.scss
│   ├── dashboard/
│   │   ├── dashboard.ts
│   │   ├── dashboard.html
│   │   └── dashboard.scss
│   └── home/
│       ├── home.ts
│       ├── home.html
│       └── home.scss
```

---

### Configuration & Global Styles

#### [MODIFY] [tsconfig.json](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/tsconfig.json)
- Configure path mapping aliases:
  - `@core/*` -> `src/app/core/*`
  - `@shared/*` -> `src/app/shared/*`
  - `@features/*` -> `src/app/features/*`
  - `@layout/*` -> `src/app/layout/*`
- Set standard `baseUrl: "./"`.

#### [MODIFY] [index.html](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/index.html)
- Add Google Fonts link (Inter & Plus Jakarta Sans) for advanced typography.

#### [MODIFY] [styles.scss](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/styles.scss)
- Define a high-quality global custom styling layer (dark mode color variables, premium HSL themes, scrollbars, resets).

---

### Core Module (Singletons)

#### [NEW] [auth.service.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/core/services/auth.service.ts)
- Create a mock authentication service using Angular signals to manage active sessions.

#### [NEW] [auth.guard.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/core/guards/auth.guard.ts)
- Implement a route guard that blocks access to the dashboard page if the user is unauthenticated, redirecting them to `/login`.

---

### Shared Components

#### [NEW] [button.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/shared/components/button/button.ts)
- A highly polished button component supporting primary, secondary, and glass styles with smooth hover transitions.

#### [NEW] [card.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/shared/components/card/card.ts)
- A modern card component with support for headers, footers, hover actions, and subtle background gradient cards.

---

### Global Layout

#### [NEW] [header.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/layout/header/header.ts)
- A premium, responsive header containing navigational links and dynamic session action buttons.

#### [NEW] [footer.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/layout/footer/footer.ts)
- A simple, clean, and elegant global footer.

---

### Features (Route-specific Views)

#### [NEW] [home.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/features/home/home.ts)
- A feature-rich landing page highlighting features, hero elements, and dynamic UI elements.

#### [NEW] [login.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/features/auth/login/login.ts)
- A login view with glassmorphism layout, credentials check using `AuthService`, and validation alerts.

#### [NEW] [dashboard.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/features/dashboard/dashboard.ts)
- A dashboard page showing data counters, chart containers, and state elements, restricted via `authGuard`.

---

### Main Wiring

#### [MODIFY] [app.routes.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/app.routes.ts)
- Hook up lazy-loaded routes for Home, Login, and Dashboard, securing Dashboard with the `authGuard`.

#### [MODIFY] [app.ts](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/app.ts)
- Import layout components `Header` and `Footer`.

#### [MODIFY] [app.html](file:///Volumes/ss%20joy/programming%20All/Angular/test-project/my-angular-app/src/app/app.html)
- Embed `<app-header></app-header>`, `<router-outlet></router-outlet>`, and `<app-footer></app-footer>` inside the app container structure.

---

## Verification Plan

### Automated Tests
- Validate that compilation passes with no build warnings or typescript issues.
- Start the server using the active process and inspect its logs for hydration or typescript errors.

### Manual Verification
- Test navigation: Home page -> Login page -> Authenticate -> Dashboard page.
- Test Guard: Navigate directly to `/dashboard` while logged out to confirm auto-redirect to `/login`.
- Verify dark theme styling, button styles, hover micro-animations, and general visual layouts.


