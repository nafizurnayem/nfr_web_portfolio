# Portfolio design

Warm neutral surfaces, forest-green accents, generous spacing, and Space Grotesk headings form the shared visual system. The dark theme uses deep green and pale sage. New visitors start in light mode; saved preferences remain supported.

## Page structure

- Home: introduction, portrait, disciplines, selected projects, background, skills, contact invitation.
- Projects: searchable, filterable index with shared project cards.
- Project detail: figure, overview, implementation, and source links.
- Demos: upload workspace and deployed projects.
- Résumé: experience, research, education, skills, and print control.
- Contact: message form, direct email, professional profiles.

The implemented homepage (`app/page.tsx`) is the working key-page design, styled by `app/globals.css`.

## Shared elements

Navigation includes active-page indicators and a keyboard-accessible mobile menu. Section patterns pair a small eyebrow with a large heading. Solid cards use restrained borders. Filled primary buttons and bordered secondary buttons distinguish actions. Bundled images bypass the optimization route for deployment reliability.

## Responsive rules

Hero and about columns stack below 768px. Project grids use one column on phones, two from 768px, and three from 1280px. Statistics collapse to two columns. Main content is capped at 1280px. Touch controls target at least 44px. Both themes, reduced motion, and résumé printing remain available.
