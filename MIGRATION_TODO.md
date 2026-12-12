# React Migration To-Do

## Workflow gate

Complete one step at a time. After each step: test it, commit it, push it to `react-migration`, and pause before any strategy or technical change.

## Steps

- [x] 1. Establish clean `react-migration` checkout and record the migration workflow.
- [x] 2. Capture the original visual/functional baseline at desktop, tablet, and mobile sizes.
- [x] 3. Scaffold React + Vite without changing the original design or removing legacy files.
- [x] 4. Port the page shell, assets, fonts, and original CSS with visual parity.
- [x] 5. Port header, dropdown, CV action, anchors, scrollspy, floating menu, and mobile navigation.
- [x] 6. Port home and about sections.
- [x] 7. Port services and works sections, including animations and external links.
- [ ] 8. Port testimonials, contact section, form contract, and footer.
- [ ] 9. Add responsive and interaction regression tests.
- [ ] 10. Compare screenshots at all required viewports and fix only parity regressions.
- [ ] 11. Run production build, console/network checks, and measured performance checks.
- [ ] 12. Complete migration report and final review; open a draft PR without merging.

## Architecture checkpoint

The migration now follows the requested React layout with `public/`, `src/components/`, `src/layouts/`, `src/pages/`, `src/hooks/`, and `src/utils/`. Home, About, Services, and Works are now real JSX components with the original class names, content, assets, animations, and links preserved. The remaining sections still use the temporary legacy-markup adapter while they are converted incrementally.

## Current baseline facts

- Source of truth: the existing one-page HTML/CSS/JS implementation.
- Required design constraint: no redesign or visual changes.
- Required branch: `react-migration`.
- Known baseline risks: contact form wrapper/`FormData` mismatch, unnamed textarea, placeholder mobile social URLs, unused local assets, and CSS selector mismatch around `.works-section`/`.work`.

