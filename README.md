# nobody-does-this

A skill that stops your agent from building something that already exists.

You say "nobody does this". The agent agrees, scaffolds 90 files, and a day later you find seven competitors. This skill makes the agent try to **prove "nobody does this" false** before it writes a line.

> Real case, 2026-12-11: two products built in one day, both already shipped by others.
> [Read what went wrong](examples/vistoria-case.md).

## What it does

One behavior, no framework:

1. Writes the sentence `Nobody does X`, with X as the thing a buyer would pay for.
2. Searches in the buyer's language first, across 3 vocabularies, 6+ queries.
3. Searches app stores, GitHub, Product Hunt and the last 30 days of news.
4. Fills a table of 5+ competitors with URLs, and whether each does X.
5. Runs a refutation pass, and treats "zero results" as a bad search.
6. Ends with `kill`, `narrow` or `build`, plus what would change its mind.

An approved plan or a "go ahead" does not pass the check.

## Install

```bash
npx skills add cybercris/nobody-does-this
```

Or copy `skills/nobody-does-this/` into `~/.claude/skills/` (or your project's `.claude/skills/`).

## Use

Say it out loud, or just describe an idea:

```
I want to build an app that compares entry and exit rental inspections with AI.
```

The skill triggers on any new product idea, and on phrases like "nobody does this", "no competitor" or "it's a gap".

## Does it work?

One A/B run on the same idea: without the skill the agent said "narrow, no Brazilian leader found"; with it, "kill" and a named product with a price. n=1 per arm, see [the run](examples/ab-test.md).

## What it is not

Not a startup pipeline, not a pitch generator, not a TAM calculator. [Several good ones exist](https://github.com/garrytan/gstack). This only answers one question: **does it already exist?**

## Limits

- It cannot prove a negative. It makes a miss less likely and shows its evidence.
- Competitor claims come from vendor pages and are marked "per vendor".
- Needs a search tool. Without web search the skill says so and stops.

## License

MIT
