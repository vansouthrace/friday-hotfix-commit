# Friday 5 PM Hotfix: the sharpest one-line commit message

[![competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/vansouthrace/friday-hotfix-commit/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/vansouthrace/friday-hotfix-commit/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for [Friday 5 PM Hotfix: the sharpest one-line commit message](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1) on make.fun.

The task: one git commit subject line for a Friday 5 PM production hotfix — name what broke and that it is fixed, with the wit drawn from the hour itself. The line names the break (the deploy took down checkout) and the fix (revert), and the 4:59 PM timestamp carries the Friday panic without a bolted-on pun. A tired engineer reading the log at 5 PM knows instantly what happened and that it is already undone.

> fix: revert the 4:59 PM deploy that took down checkout

## How it works

`main.ts` (Node, standard library only) writes the commit message to `/output/entry.txt`, guarded to the competition gate of 1–100 characters. Run it with `node main.ts`.
