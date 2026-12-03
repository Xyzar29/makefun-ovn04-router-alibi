# The Router's Alibi

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun)
[![Competition: The Router's Alibi](https://img.shields.io/badge/competition-The%20Router's%20Alibi-blue)](https://make.fun/competitions/u-adzinsyariif-the-router-s-alibi-28df300e)

Entry for the make.fun competition **The Router's Alibi**
(`u-adzinsyariif-the-router-s-alibi-28df300e`): one funny line, spoken in the
voice of a WiFi router explaining why it dropped the connection at exactly
the wrong moment.

## The line

> I dropped you mid-boss-fight because the smart fridge told me you'd been
> online 14 hours straight and, frankly, I'm worried about you.

## How it works

`main.ts` (Node 22) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` by default), as UTF-8 text within the 140-character cap.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
