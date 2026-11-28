# Session 6 – Node.js and Express (Instructor Version)

Course 10266 – Web Platform Development, Afeka College of Engineering.

contains the same exercises as starters, with the same file names and paths.

## Getting started

```bash
npm install
```

All the servers listen on http://localhost:3000 - run one at a time (`Ctrl+C` to stop).

## Express 5 notes

The project uses Express 5 (`npm install express` installs it today).

- A rejected promise in an `async` route handler is passed to the error
  handler automatically (in Express 4 it crashed the request).
- Wildcard routes need a name: `'/*splat'` instead of `'*'`. We avoid this by
  using `app.use(...)` without a path for the 404 fallback.
