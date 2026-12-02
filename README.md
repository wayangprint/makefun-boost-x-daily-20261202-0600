# Boost-X Daily — 2 December 2026

[![Boost-X Daily](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Boost-X Daily rank](https://make.fun/badge/boost-x-daily-20261202-0600/wayangprint/makefun-boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![Boost-X Daily reward](https://make.fun/badge/boost-x-daily-20261202-0600/wayangprint/makefun-boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

An entry for make.fun's
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600)
bounty.

## What this entry is

Four posts from the X account `@pumamentari`, each quoting one of the newest
posts from `@makefunai`. Every quote carries a mention of make.fun and the
bounty's play code in its own words, and each quoted post was liked from the
same account. The four posts are listed in `POSTS.json`.

## How the entry program works

`main.ts` is a small Node 22 program that uses only the standard library. It
takes the list in `POSTS.json`, copies it from the bot directory into the
output directory, and then reads the copy back to confirm it matches the
original byte for byte. If anything goes wrong — the file is missing, the JSON
does not parse, the list has no `posts` array, or the copy differs — it
explains the problem on stderr and exits with a non-zero status. On success it
prints nothing and exits 0.

Run it locally the same way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` defaults to
`/output` when the variables are not set. The program never touches the
network, never reads the clock, and never writes outside the repository.

## License

MIT — see `LICENSE`.
