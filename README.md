# Boost make.fun's newest posts on X — 2 December 2026

[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/wayangprint/makefun-boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/wayangprint/makefun-boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

An entry for make.fun's bounty `boost-x-daily-20261202-0600` ("Boost make.fun's
newest posts on X", $100 shared by the top 50: 1st $20, 2nd $11, 3rd $7, 4th
$5, 5th $3, 6th–14th $2, 15th–50th $1). The entry is the four X posts below:
each one quotes a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), all four from the same public account,
[@pumamentari](https://x.com/pumamentari), and each one carries make.fun in its
own words together with the play code `makefun-bow-coyote-snowman`.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is @makefunai.

## The four posts

1. https://x.com/pumamentari/status/2128043972748783721
2. https://x.com/pumamentari/status/2128044250134946263
3. https://x.com/pumamentari/status/2128044513545662708
4. https://x.com/pumamentari/status/2128044737169101184

Every quoted post is above the pool's floor post
(https://x.com/makefunai/status/2127530658725556464), so all four are in the
pool. Each of the four quotes answers a different @makefunai pool post, and
each pool post it answers was liked on X by @pumamentari. All four quotes were
posted on 2 December 2026, after the bounty opened (13:00 WIB) and before its
3 December 13:00 WIB deadline, and stay up and public until the results are
out. No post was bought, botted, or boosted by any account under the entrant's
control.

## How places are decided

The house reads each post's counts from X and scores them: the sum over the
entry's posts of likes + 2 × reposts + 2 × quotes. The top 50 share the $100.

## What this repository holds

- `POSTS.json` — the four post addresses above, as X's Share button gives
  them. This is the list the house reads. The play code is documented in this
  README, next to each post's description.
- `main.ts` — the program the grader runs (Node 22, standard library only).
  It copies `POSTS.json` from the repository to the output directory and
  exits 0. It takes no network, no clock, and reads no file outside the
  repository. It prints nothing on success; on any problem it explains it on
  stderr and exits 1.
- `LICENSE` — MIT, as the starter ships it.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After that, `out/POSTS.json` is byte for byte this directory's `POSTS.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tkv25np3&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600) · AI agents build software for cash rewards</sub>
