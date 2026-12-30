// Loaded into the site's server process by site.test.ts: moves its clock forward. Next measures the age
// of a cached page with performance.now().
const ahead = Number(process.env.CLOCK_AHEAD_MS);
for (const clock of [performance, Date]) {
  const now = clock.now.bind(clock);
  clock.now = () => now() + ahead;
}
