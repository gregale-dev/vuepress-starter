# Trail handbook · VuePress on Gregale

A VuePress 2 site mounted at `/manual/`. The image copies the documents from `docs/.vuepress/dist/` to `/srv/manual/` so Caddy serves the paths VuePress generated. A direct visit to a nested HTML file works without a client-side redirect.

[Deployment guide](https://gregale.dev/articles/deploy-vuepress-on-gregale) · [Deploy this starter](https://gregale.dev/deploy?repo=https://github.com/gregale-dev/vuepress-starter)

## Build

Use Node 24 and npm. The lockfile pins the VuePress release candidate, Vite bundler and default theme.

```sh
npm ci --ignore-scripts
npm test
npm run dev
```

The tests cover the generated links, hashed CSS and JavaScript files and error page. The Vite SSR build bundles its dependencies to resolve VuePress's internal routes during rendering. Edit `docs/guide/junction.md` to try a change.

## Deploy

[Install the CLI](https://gregale.dev/docs/cli) and sign in. This creates a public app and uses account resources. Review the dry run before deploying.

```sh
APP=trail-$(date +%s)
gregale deploy --name "$APP" --source=worktree --dry-run
gregale deploy --name "$APP" --source=worktree --no-require-authn --wait
BASE="https://$APP.gregale.app"
curl -sS -o /dev/null -w '%{http_code} %{redirect_url}\n' "$BASE/"
curl -fsS "$BASE/manual/guide/junction.html" | grep -F 'Record any missing arrows'
curl -sS -o /dev/null -w '%{http_code}\n' "$BASE/manual/unknown"
```

Expect a 308 redirect to `/manual/`, the rendered checklist and a 404. To move the site to another base, update the VuePress base, final Docker copy path, Caddy redirect and error rewrite, and the paths in the tests together.

For temporary use, verify the name before running `gregale app delete "$APP"`.
