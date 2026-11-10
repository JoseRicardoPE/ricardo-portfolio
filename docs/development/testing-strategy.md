
# Frontend Testing Strategy

## 1. Overview

This document defines the frontend testing strategy, conventions, and tools used in Ricardo Portfolio.

The goal is to ensure code reliability, maintainability, and compatibility with Angular standalone components and the feature-first architecture.

## 2. Testing Stack

- Angular 21
- Vitest 4
- Angular TestBed
- Angular HttpClientTesting
- TypeScript

## 3. Test Organization

Unit tests are colocated with their corresponding source files.

Examples:

- `design-system/button/button.spec.ts`
- `features/projects/services/project.service.spec.ts`
- `features/projects/pages/projects/projects.spec.ts`

A separate global testing directory is not required.

## 4. Naming Conventions

- Test files use the `.spec.ts` suffix.
- Use `describe()` to group related tests.
- Use `it()` to describe expected behavior.
- Test descriptions must be written in English.
- Prefer behavior-oriented tests over implementation details.

## 5. Component Testing

Use Angular TestBed to test standalone components.

Recommended validations:

- Component creation.
- Default Signal Input values.
- Input changes using `fixture.componentRef.setInput()`.
- DOM properties and CSS classes.
- Signal-based state transitions.
- Loading, success, empty, and error states.

Use `TestBed.overrideComponent()` when the test only needs component logic and should exclude template dependencies.

## 6. HTTP Service Testing

Use:

- `provideHttpClient()`
- `provideHttpClientTesting()`
- `HttpTestingController`

Tests must not perform real HTTP requests.

Verify:

- HTTP methods.
- Request URLs.
- Mocked responses.
- Observable results.
- Outstanding requests using `httpMock.verify()`.

## 7. Dependency Mocking

Use Angular dependency injection with `useValue` to replace real services.

Use `vi.fn()` to create mock functions.

Mock external dependencies when testing component behavior in isolation.

Reset mock functions between tests to prevent shared state.

## 8. Test Execution

Run tests locally:

```bash
npm test
```

Run tests without watch mode:

```bash
npm test -- --watch=false
```

The noninteractive command is intended for CI pipelines.

A successful test execution must return exit code `0`.

## 9. Testing Principles

- Keep tests isolated and deterministic.
- Avoid real backend or database dependencies.
- Prefer simple, readable test cases.
- Test observable behavior rather than private methods.
- Maintain compatibility with Angular standalone APIs.
- Follow the existing feature-first project structure.

## 10. Current Test Coverage

Initial examples implemented:

- Button component: creation, variants, and disabled state.
- ProjectService: HTTP GET request and mocked API response.
- Projects page: empty and error states using a mocked service.
- App component: creation.

These tests establish the initial testing foundation.

Full application test coverage is not part of this initial setup.
