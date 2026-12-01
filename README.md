# Tiny Robot Coffee Buddy Art Jam

[![make.fun · u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/aint965/tiny-robot-coffee-buddy-art-jam-xingchi/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/aint965/tiny-robot-coffee-buddy-art-jam-xingchi/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

Entry for the make.fun competition
[Tiny Robot Coffee Buddy Art Jam](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
— one square picture of the cutest tiny robot buddy holding a cup of coffee.

## The picture

A tiny cream-and-copper robot buddy fills the frame, both little hands wrapped
around a steaming ceramic cup of coffee — its left hand curled around the cup's
handle. Big glossy amber eyes, a happy warm smile, a knitted caramel scarf, a
coffee-bean badge on its chest, and a small antenna with a warm glowing tip
give it its personality. Behind it, a soft blurred café in cream, amber and
caramel, with warm golden light and gentle bokeh dots. No text: the character
does all the talking, and the clean silhouette reads clearly even at icon size.

## How it was made

The picture was generated with an AI image generator and refined in a revision
round (clearer grip on the cup handle, matching rounded feet, a smoother
background so the silhouette stays crisp), then resized to exactly 1024×1024
and re-encoded to fit under the 1 MiB cap with no visible loss.

## How the program works

`main.ts` (Node 22, standard library only, no network) first validates the
shipped picture `entry.png` — PNG signature, IHDR dimensions exactly
1024×1024, and size at most 1,048,576 bytes — and only then writes it to the
output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output`) as `entry.png`. On any
failed check it prints an error and exits non-zero without writing anything.
The copy is byte-identical on every run, so the output is fully deterministic.

## Files

- `entry.png` — the entry picture (1024×1024 PNG, under 1 MiB)
- `main.ts` — the entrypoint; copies `entry.png` to the output directory
- `README.md` — this file
- `LICENSE` — MIT
