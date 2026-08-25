# pet-parasite-prevention-schedules

**Vet-reviewed typical parasite prevention schedules for pets** — dogs,
cats, rabbits and ferrets: deworming, flea & tick prevention, heartworm —
first-treatment age, intervals, seasonality. With **Russia-specific notes**
(tick season by region, heartworm-endemic southern regions) that exist in
no other machine-readable dataset.

> **Status: 1.0 — vet-reviewed.** Reviewed by licensed veterinarians of the
> BioVet clinic network (Moscow, 20 clinics, 24/7) on 20 Aug 2026; a follow-up
> note on fipronil spray for kittens and puppies from 2 days of age was added
> on 24 Aug 2026 at the reviewers' request.

**Intervals, not doses.** This dataset deliberately contains no drug names
and no dosages — products and doses are always chosen by a veterinarian.
What it does give you: when to start, how often to repeat, what depends on
season and lifestyle.

## Data

One file — [`data/schedules.json`](data/schedules.json). Bilingual (en/ru).
See `scripts/validate.mjs` for the enforced shape.

## License

Data: CC BY 4.0 — free to use with attribution
("Data: BioVet veterinary clinic network, bio.vet"). Code: MIT.

## Disclaimer

Typical prevention schedules for healthy animals, for educational use. The
exact product, dose and frequency are chosen by a veterinarian based on the
animal's weight, age, lifestyle and region.

## Live use

These schedules power the treatment planner on [bio.vet](https://bio.vet)
(vaccination + tick/flea + deworming calendar with .ics export). Related:
[pet-food-safety](https://github.com/Bio-Vet/pet-food-safety).
