# pet-parasite-prevention-schedules

**Typical parasite prevention schedules for pets** — dogs,
cats, rabbits and ferrets: deworming, flea & tick prevention, heartworm —
first-treatment age, intervals, seasonality. With **Russia-specific notes**
(tick season by region, heartworm-endemic southern regions) that exist in
no other machine-readable dataset.

> **Status: 1.1 — dogs and cats vet-reviewed, rabbits and ferrets pending.**
> The 26 dog and cat schedules were reviewed by the veterinarians of the
> BioVet clinic network (Moscow, round-the-clock clinics) on 20 Aug 2026; a
> follow-up note on fipronil spray for kittens and puppies from 2 days of age
> was added on 24 Aug 2026 at the reviewers' request. Since 1.1.0 the cat
> deworming intervals and the autumn tick peak follow the BioVet pages the
> vets checked later (2 Dec and 25 Aug 2026). The 9 rabbit and ferret
> schedules are compiled from published veterinary sources and await an
> exotics vet — see `meta.review_status`.

**Intervals, not doses.** This dataset deliberately contains no product
recommendations and no dosages — products and doses are always chosen by a
veterinarian. Active ingredients (and one brand, in the reviewers' note on
fipronil spray) are named only where safety depends on them — for example,
permethrin and cats, fipronil and rabbits.
What it does give you: when to start, how often to repeat, what depends on
season and lifestyle.

## Data

One file — [`data/schedules.json`](data/schedules.json). Bilingual (en/ru).
Release notes are in `meta.changelog`; see `scripts/validate.mjs` for the
enforced shape.

## License

Data: CC BY 4.0 — free to use with attribution
("Data: BioVet veterinary clinic network, bio.vet"). Code: MIT.

## Disclaimer

Typical prevention schedules for healthy animals, for educational use. The
exact product, dose and frequency are chosen by a veterinarian based on the
animal's weight, age, lifestyle and region.

## Live use

The planner on [bio.vet](https://bio.vet) (vaccination + tick/flea + deworming
calendar with .ics export) offers a general reminder for adult dogs and indoor
cats: monthly tick/flea treatment, deworming every 3 months. Outdoor cats,
puppies, kittens, rabbits and ferrets follow their own rows here. Related:
[pet-food-safety](https://github.com/Bio-Vet/pet-food-safety).
