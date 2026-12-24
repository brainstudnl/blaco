# .verify/app.sh: how verify-in-browser's up.sh starts this repo's app.
# The copy uses its own database, so the developer's data stays as it is.
# Set VERIFY_DATABASE_URL to use another MySQL server or database.

export DATABASE_URL=${VERIFY_DATABASE_URL:-mysql://root@127.0.0.1:3306/blaco_verify}

start() {
  PORT=$port bun run dev
}

# Next.js keeps its build in .next, which two dev servers in one folder would share.
prepare() {
  if pgrep -f "$repo/node_modules/.bin/next dev" > /dev/null; then
    fail "A dev server already runs in $repo. Stop it, or verify from a git worktree."
  fi
  [ -d node_modules ] || fail "node_modules is missing. Run: bun install"
  bunx prisma migrate deploy > "$out/migrate.log" 2>&1 \
    || fail "The migrations failed on $DATABASE_URL. Is MySQL running?" "$out/migrate.log"
  bunx prisma db seed > "$out/seed.log" 2>&1 || fail "Seeding the players failed." "$out/seed.log"
}

# The players API reads from the database, so it proves the whole chain works.
healthy() {
  curl -sf --max-time 5 "$app_url/api/players" | grep -q '"name"'
}
