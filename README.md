# loans-review-bdd

Review pending loan applications in a browser or from the terminal. The web app saves decisions in Amplify Gen 3. The CLI uses sample applications in memory.

## Workspaces

- `apps/web` (`@loans/web`): Next.js App Router UI (designs in `.docs/designs`).
- `apps/cli` (`@loans/cli`): terminal prompts and decision input.
- `libs/core` (`@loans/core`): list/open pending applications and record decisions.
- `.docs/features`: shared Gherkin scenarios.

## Getting started

Requires Node.js 22.18+. Run from the repository root:

```sh
npm ci
npm run dev:amplify
```

Open the Next.js URL and sign in with a verified email. The web app lists `Pending` rows in `public.loan_applications` owned by the signed-in reviewer. New accounts start empty. To test a decision, add a pending row with the reviewer's user ID as `owner_id` after applying the migration below.

The web app shows 10 pending applications at a time. Choose **Load more applications** to fetch the next page in reference order.

For the CLI, run `npm run dev:cli`, choose `M-104` (or `3`), then enter `approve` or `reject`.

## Using `@loans/core`

Add `"@loans/core": "0.1.0"` to the consumer's `dependencies`, run `npm install` at the root, then `npm run build`.

## Scripts

| Script                    | Description                            |
|---------------------------|----------------------------------------|
| `npm run dev`             | Run the Next.js dev server             |
| `npm run dev:amplify`     | Start Amplify Gen 3 and Next.js        |
| `npm run dev:web`         | Run the same web server directly       |
| `npm run dev:cli`         | Run the CLI from source                |
| `npm run build`           | Build core, CLI and production web app |
| `npm run start:web`       | Serve the production web build         |
| `npm run start`           | Run the compiled CLI                   |
| `npm test`                | Run acceptance and unit tests          |
| `npm run test:acceptance` | Build core and run Cucumber scenarios  |
| `npm run test:unit`       | Run Jest unit tests                    |
| `npm run check`           | Run type, lint and format checks       |
| `npm run type-check`      | Check types                            |
| `npm run lint`            | Lint with Oxlint                       |
| `npm run lint:fix`        | Fix lint issues                        |
| `npm run format`          | Format with Oxfmt                      |
| `npm run format:check`    | Check formatting                       |

## Local Amplify Gen 3

Project is using `aws amplifygen3` for local dev/testing and cloud deployment.

CLI commands use during the project
- `aws amplifygen3 local init --type fullstack`
- `npm run dev:amplify` -> This essentially wraps `AWS_CA_BUNDLE=/etc/ssl/cert.pem aws amplifygen3 local run`
- `aws amplifygen3 local migration create --description "init schema"`
- `aws amplifygen3 local migration apply`
- `aws amplifygen3 local gen-types`
- `aws amplifygen3 local backend seed` -> for manually seeding the db locally
- `aws amplifygen3 backend seed --env preview` -> for manually seeding the db in preview env
- `aws login` -> before cloud deployment
- `aws amplifygen3 app list` -> to list existing apps
- `aws amplifygen3 deploy --env preview` -> One off deployment from command line
- `aws amplifygen3 app edit --git .` -> For automatic git deployments, push to main deploys to prod and other branches go to preview