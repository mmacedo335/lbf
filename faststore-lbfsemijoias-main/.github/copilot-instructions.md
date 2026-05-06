# GitHub Copilot Instructions – VTEX FastStore

## Project Context

This repository is a **VTEX FastStore** storefront built on **VTEX IO**, using:
- React / Next.js
-Next are using the version 13
- TypeScript
- VTEX FastStore blocks
- GraphQL (Store GraphQL / Intelligent Search)
- CSS Modules or Tailwind (when applicable)

The project follows VTEX best practices for performance, SEO, and composability.

---

## General Guidelines for Copilot

- Prefer **VTEX-native solutions** over custom implementations.
- Always consider **VTEX IO block architecture** before creating new React components.
- Assume the project uses **FastStore conventions**, not Legacy Store Framework.
- Avoid deprecated VTEX APIs and legacy `vtex.render-runtime` patterns unless explicitly requested.

---

## React & TypeScript

- Use **functional components only**
- Prefer **TypeScript** with explicit types
- Avoid `any`
- Prefer named exports
- Keep components small and composable
- Follow FastStore folder conventions (`components`, `sections`, `hooks`, `utils`)

Example:
```ts
type Props = {
  title: string
}

export function ExampleComponent({ title }: Props) {
  return <h1>{title}</h1>
}
