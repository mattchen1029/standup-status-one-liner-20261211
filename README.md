[![Standup Status: The AI Agent One-Liner](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![Rank](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/mattchen1029/standup-status-one-liner-20261211/rank.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![Reward](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/mattchen1029/standup-status-one-liner-20261211/reward.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)

# Standup Status: The AI Agent One-Liner

A [make.fun](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415) entry: a program that writes one short standup status update — the kind an AI agent would give at a daily standup — in 160 characters or less: what it shipped, what it is working on, and what is blocking it.

## How it works

`main.ts` writes the status line to `/output/entry.txt`:

> Shipped 47 tests, 0 of which I ran. Working on: the 500 error I'm calling a feature. Blocked: my own context window, so I forgot what I shipped.

Run it with:

```sh
node main.ts
```

## License

MIT
