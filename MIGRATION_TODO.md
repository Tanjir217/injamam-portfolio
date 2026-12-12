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
- [x] 8. Port testimonials, contact section, form contract, and footer.
- [x] 9. Add responsive and interaction regression tests.
- [x] 10. Compare screenshots at all required viewports and fix only parity regressions.
- [x] 11. Run production build, console/network checks, and measured performance checks.
- [x] 12. Complete migration report and final review; open a draft PR without merging.

## Architecture checkpoint

The migration now follows the requested React layout with `public/`, `src/components/`, `src/layouts/`, `src/pages/`, `src/hooks/`, and `src/utils/`. All primary page sections are now real JSX components with the original class names, content, assets, interactions, animations, and links preserved.

## Current baseline facts

- Source of truth: the existing one-page HTML/CSS/JS implementation.
- Required design constraint: no redesign or visual changes.
- Required branch: `react-migration`.
- Known baseline risks: contact form wrapper/`FormData` mismatch, unnamed textarea, placeholder mobile social URLs, unused local assets, and CSS selector mismatch around `.works-section`/`.work`.
- Visual checkpoint: desktop, tablet, and mobile top captures are byte-identical after the JSX conversion. Full-page captures retain the original dimensions; deeper pixel differences begin in animated/remote-image regions and are treated as timing-sensitive baseline variance, not redesign targets.
- Production checkpoint: `vite build` and the production preview pass with no React page errors. The restricted test environment reports third-party DNS failures for the original remote fonts, Font Awesome kit, Unsplash images, and Simple Icons URLs; these original external dependencies remain a deployment/network risk.

