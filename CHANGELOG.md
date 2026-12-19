# [1.5.0](https://github.com/GyeongHoKim/lucide-lit/compare/v1.4.0...v1.5.0) (2026-12-19)

### Bug Fixes

* **icons:** keep icons renamed in lucide 1.94 under their old names ([fa54fed](https://github.com/GyeongHoKim/lucide-lit/commit/fa54fed1f173fddb43608ba9f29277a6ee8d113b))

### Features

* **icons:** update lucide icons to v1.94.0 ([f1e46e1](https://github.com/GyeongHoKim/lucide-lit/commit/f1e46e1810ff93371c3cbeccaaa7797814acce0b))

# [1.4.0](https://github.com/GyeongHoKim/lucide-lit/compare/v1.3.0...v1.4.0) (2026-10-21)


### Features

* **icons:** update lucide icons to v1.60.0 ([01a1183](https://github.com/GyeongHoKim/lucide-lit/commit/01a1183150c559b85ebf59f0c21ee40d22ca6295))

# [1.3.0](https://github.com/GyeongHoKim/lucide-lit/compare/v1.2.0...v1.3.0) (2026-09-27)


### Features

* **icons:** update lucide icons to v1.48.0 ([9e502b1](https://github.com/GyeongHoKim/lucide-lit/commit/9e502b1c3e50d8106d17d7fda12d2c030c78921b))

# [1.2.0](https://github.com/GyeongHoKim/lucide-lit/compare/v1.1.0...v1.2.0) (2026-09-17)


### Features

* **icons:** update lucide icons to v1.47.0 ([bb1c89d](https://github.com/GyeongHoKim/lucide-lit/commit/bb1c89d62a837c66f1ec0dafb1f2d4aedd466a58))

# [1.1.0](https://github.com/GyeongHoKim/lucide-lit/compare/v1.0.0...v1.1.0) (2026-08-26)


### Features

* **icons:** update lucide icons to v1.34.0 ([0588afb](https://github.com/GyeongHoKim/lucide-lit/commit/0588afb737f7e96954ea9b9333562859bb00b210))

# [1.0.0](https://github.com/GyeongHoKim/lucide-lit/compare/v0.4.1...v1.0.0) (2026-08-20)


* feat!: ship ESM-only build and drop unfinished alias entrypoints ([baff9fe](https://github.com/GyeongHoKim/lucide-lit/commit/baff9fee256a3b9139e421313e375628a9854cf3))
* feat!: use the Lucide slug verbatim for custom element tag names ([cfbb682](https://github.com/GyeongHoKim/lucide-lit/commit/cfbb68230b4f9387212ae020ae62375eaaeccd51))


### BREAKING CHANGES

* 106 icon tag names change to match their Lucide slug,
e.g. `<lucide-aarrow-down>` -> `<lucide-a-arrow-down>`,
`<lucide-arrow-up10>` -> `<lucide-arrow-up-1-0>`, `<lucide-axis3d>` ->
`<lucide-axis-3d>`. The `LucideProps` type export is removed.
* the package is ESM-only

## [0.4.1](https://github.com/GyeongHoKim/lucide-lit/compare/v0.4.0...v0.4.1) (2026-08-20)


### Bug Fixes

* **a11y:** align accessibility property types with Lit runtime values ([eccec26](https://github.com/GyeongHoKim/lucide-lit/commit/eccec26be8dd8982de2fa7660067e58596f311d5))
* **types:** resolve type errors surfaced by TypeScript 7 ([cd9468e](https://github.com/GyeongHoKim/lucide-lit/commit/cd9468e4d636531bbf933f975c793a72908131ea))

# [0.4.0](https://github.com/GyeongHoKim/lucide-lit/compare/v0.3.0...v0.4.0) (2026-08-20)


### Features

* **icons:** update lucide icons to v1.33.0 ([83f8900](https://github.com/GyeongHoKim/lucide-lit/commit/83f890003f60a67432365a9079805937d8db5545))

# [0.3.0](https://github.com/GyeongHoKim/lucide-lit/compare/v0.2.0...v0.3.0) (2026-08-10)


### Features

* **icons:** update lucide icons to v1.31.0 ([3c5945e](https://github.com/GyeongHoKim/lucide-lit/commit/3c5945e16dc99616deb4e691617b5cb356f01c0b))

# [0.2.0](https://github.com/GyeongHoKim/lucide-lit/compare/v0.1.1...v0.2.0) (2026-07-10)


### Bug Fixes

* **build:** emit per-icon .d.ts and add types condition for ./icons/* ([4d2f595](https://github.com/GyeongHoKim/lucide-lit/commit/4d2f59549b00065faa51362d6213c01392dce4d1))


### Features

* add ./icons/* exports and sideEffects to package.json ([3fe6e84](https://github.com/GyeongHoKim/lucide-lit/commit/3fe6e84d249ea95b7259f2dc20842aac02f98a57))
* **demo:** switch to side-effect imports, remove void pattern ([39a8675](https://github.com/GyeongHoKim/lucide-lit/commit/39a8675ed1c6fec60b79cbefdf71d68eff6cdb7d))

## [0.1.1](https://github.com/GyeongHoKim/lucide-lit/compare/v0.1.0...v0.1.1) (2026-05-28)


### Bug Fixes

* **demo:** prevent icon modules from being tree-shaken ([27e2623](https://github.com/GyeongHoKim/lucide-lit/commit/27e26234d250effaed5aa02bfe30921d97d11b5e))
