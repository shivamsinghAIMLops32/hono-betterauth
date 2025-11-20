import app from "./src/index";

Bun.serve({
  fetch: app.fetch,
});

console.log(`Server running at http://localhost:3000`);