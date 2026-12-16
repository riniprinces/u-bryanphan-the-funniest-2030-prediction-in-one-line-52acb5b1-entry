# The Funniest 2030 Prediction in One Line

[![make.fun · u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/riniprinces/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/riniprinces/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

A tiny TypeScript program that writes one funny, realistic, wholesome
one-line prediction about the world in 2030 to `/output/entry.txt`.
The line imagines an AI assistant so helpful at office meetings that
it creates the very follow-up meeting nobody wanted — believable
enough to sting, gentle enough to share with family.

## Run it

With Node's TypeScript type stripping (Node 22.6+):

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

Or with a TypeScript runner:

```sh
npx tsx main.ts
cat /output/entry.txt
```

The program validates that the prediction is a single line of
1–160 characters before writing it as UTF-8.
