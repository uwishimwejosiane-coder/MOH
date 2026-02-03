# Design System Rules

## Allowed UI import paths
- src/ui/primitives
- src/ui/composites

## Disallowed imports
- Features must not import from src/ui/common, src/ui/cards, or src/ui/layout.

## Async UX contract
- Pages must use AsyncState for loading and error handling.

## Token usage
- No hardcoded hex colors in components; use tokens and utility classes.
