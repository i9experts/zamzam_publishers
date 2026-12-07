# ProductCard

The book tile used across the store grid, category pages, "Deal of the Week" and WhatsApp catalogue exports. The consumer provides: the cover image (replace `.zz-book` with `<img>` on the `sand` well), category and age, a language chip, the English title, an optional Urdu title (`zz-card-urdu`, RTL), the price, and the original price if discounted.

- The cover sits on `sand` with `shadow-book`, never on a busy background.
- Sale price is `sale-red` next to a struck-through `ink-muted` original. A regular price is `zamzam-green-700`.
- Titles are clamped to 2 lines in the store.
- Prices in Rs with a comma: `Rs 1,040`.
