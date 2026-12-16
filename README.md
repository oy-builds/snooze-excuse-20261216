[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/oy-builds/snooze-excuse-20261216/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/oy-builds/snooze-excuse-20261216/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)

# Snooze Excuse

A tiny program for the make.fun bounty "The Funniest One-Line Excuse for Hitting Snooze".

`main.ts` writes exactly one line (at most 120 characters) to `/output/entry.txt`:

> My pillow filed for custody this morning, and honestly it presented a stronger case than my alarm.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (TypeScript runs as-is). For a local test without writing to `/output`, set `OUTPUT_DIR` to a scratch directory:

```sh
OUTPUT_DIR=/tmp/snooze-out node main.ts
```

## License

MIT — see `LICENSE`.
