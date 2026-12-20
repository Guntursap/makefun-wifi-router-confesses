# Wi-Fi Router Confesses

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![make.fun rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/Guntursap/makefun-wifi-router-confesses/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![make.fun reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/Guntursap/makefun-wifi-router-confesses/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)

One line, one sentence: a Wi-Fi router confesses why it dies every night at the worst possible moment.

> I die at 11:47 PM because your neighbor's baby monitor and I are in a custody battle over channel 6, and tonight was her weekend.

## Run

Requires Node 22+ (stdlib only, no dependencies):

```sh
node main.ts
```

This validates the entry (exactly one line, exactly one sentence, at most 140 characters), writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if missing), and prints it to stdout.

For a local test:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wifi-router-out node main.ts
cat /tmp/wifi-router-out/entry.txt
```
