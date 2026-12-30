# Layer Boundaries

The enforceable rules behind `architecture/ARCHITECTURE.md`. `scripts/SCRIPTS.md` →
check-architecture validates these; a violation fails the build and blocks "done." These are
import-direction rules — dependencies point one way only.

## Allowed dependency direction

    app  ->  components  ->  components/ui  ->  lib  ->  config, types
    app, components  ->  actions  ->  lib, config, types

## The rules
Checked by `scripts/check-architecture.sh`:

1. `src/types` and `src/config` import from no other layer.
2. `src/lib` doesn't import `app`, `components` or `actions`.
3. `src/components/ui` doesn't import `app`, `actions`, `config` or components outside `ui`.
4. `src/actions` doesn't import `app` or `components`.
5. `src/components` doesn't import `app`.
6. `process.env` is read only in `src/lib` and `src/actions`, so secrets stay out of components.

## Rationale
External data and secrets stay behind `lib` and `actions`; `ui` primitives stay reusable.
