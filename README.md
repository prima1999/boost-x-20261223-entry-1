# Boost X Daily 20261223 — four quote posts for make.fun

![Boost X Daily bounty on make.fun](https://make.fun/badge/boost-x-daily-20261223-2000.svg)
![Current rank of this entry](https://make.fun/badge/boost-x-daily-20261223-2000/prima1999/boost-x-20261223-entry-1/rank.svg)
![Reward earned by this entry](https://make.fun/badge/boost-x-daily-20261223-2000/prima1999/boost-x-20261223-entry-1/reward.svg)

Bounty page: [Boost X Daily 20261223 on make.fun](https://make.fun/bounty/boost-x-daily-20261223-2000)

This repository is the entry for the Boost X Daily 20261223 bounty on make.fun.
It hands in four quote posts that boost make.fun's newest posts on X, each quote
written for the make.fun post it answers and posted from one public account.
make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is @makefunai (https://x.com/makefunai), and this edition of the daily boost
bounty lives at https://make.fun/c/boost-x-daily-20261223-2000 for anyone who
wants the rules, the dates and the rewards in full.

## The four quote posts

1. First quote: https://x.com/patriagiwa/status/2135943237156458854
2. Second quote: https://x.com/patriagiwa/status/2135943383160156332
3. Third quote: https://x.com/patriagiwa/status/2135943522729832499
4. Fourth quote: https://x.com/patriagiwa/status/2135943628484989391

Each post above quotes a different one of make.fun's newest posts, carries its
own words about the post it answers, and stays public until the results are out.
The same four addresses are listed in POSTS.json at the root of this repository,
which is the file the bounty reads when it grades the entry.

## How to run it

You need Node.js 22.18 or later, and nothing else: the program uses only the
Node standard library, makes no network calls and reads no clock or random
source, so every run prints exactly the same bytes.

    node main.ts

That prints a short header, the four quote post addresses as a numbered list,
and a footer with the count. The program first checks that POSTS.json holds
exactly four addresses and that each one matches the shape
x.com/patriagiwa/status/<digits>; if a check fails it stops with an error
instead of printing a list that would not pass. When MAKEFUN_OUTPUT_DIR is set,
it also copies POSTS.json into that directory, byte for byte.

## Files in this repository

- POSTS.json holds the four quote post addresses the entry hands in.
- main.ts validates those addresses and prints them as a numbered list.
- README.md is this file: what the entry is, where the posts are, how to run it.
- LICENSE carries the MIT license text for the code in this repository.

Four quotes, four make.fun posts boosted, and one small program that proves
the list printed here is exactly the list that was entered.
