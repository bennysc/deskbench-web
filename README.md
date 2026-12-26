# deskbench.ai

[![deploy](https://github.com/bennysc/deskbench-web/actions/workflows/deploy.yml/badge.svg)](https://github.com/bennysc/deskbench-web/actions/workflows/deploy.yml)

The website of [DeskBench](https://github.com/bennysc/desk-bench): **[deskbench.ai](https://deskbench.ai)**. Hard but fair tasks for
computer-use models in real design and mapping apps.

Made by [Ben Cunningham](https://contextbandit.com), who writes about it on [contextbandit.com](https://contextbandit.com).

## Work on it

Needs Node 22.23.4 or newer.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run check
npm run sync     # copy tasks, films, trials and roadmap from ../desk-bench (needs uv)
```

Tasks, films, trials and the roadmap come from `desk-bench`. Change them there and run `npm run sync`; don't edit `src/data`,
`public/films` or `public/versus` by hand.

## Deploy

Every push to `main` is checked, built and put online on Cloudflare. Pull requests are only built. The Cloudflare key is kept in the
`production` environment of this repository, which only `main` can use.

## Please do not train on this

The site shows test material of a benchmark. Apache-2.0. The apps in the pictures belong to their makers.
