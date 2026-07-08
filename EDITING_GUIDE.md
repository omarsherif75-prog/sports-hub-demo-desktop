# Sports Hub Editing Guide

## Brand And Navigation

- Brand name, short logo text, tagline, and header brand route: `src/config/brandConfig.js`
- Main navigation labels, routes, visibility, and order: `src/config/navigationConfig.js`
- Shared routes used by config/data: `src/config/routeConfig.js`
- Profile route helpers for athlete, gym, coach, and media paths: `src/utils/routes.js`

## Landing Page

- Hero headline, copy, CTAs, trust row, homepage cards, section copy, footer links: `src/config/homePageConfig.js`
- Hero image, alt text, crop/background position, and overlay gradient: `src/config/homePageConfig.js` under `hero`
- Event placeholders shown on the homepage dashboard: `src/data/demo/demoEvents.js`
- Current hero image file: `src/assets/home/sports-hub-amateur-boxing-event-hero.png`

## Athletes

- Lukas Bauer identity, profile facts, story, media, fight record, achievements, connected gym content, and opportunities: `src/data/demo/demoAthletes.js`
- Athlete directory card generation: `src/data/athletes/athleteDirectoryItems.js`
- Shared athlete UI labels such as table headers and fallback actions: `src/config/labelsConfig.js`

## Gyms

- Mariposa identity, address/maps link, hero cards, schedule, amenities, contact preview, and profile dashboard content: `src/data/gyms/mariposaDemoData.js`
- Gym profile tab labels, tab copy, and club highlight route cards: `src/config/gymProfileConfig.js`
- Sponsor footer title, sponsor route, and route visibility: `src/config/sponsorFooterConfig.js`
- Gym directory card content: `src/data/gyms/gymDirectoryItems.js`
- Coaches, sponsors, media placeholders, and contact links: `src/data/demo/`

## Events And Placeholders

- `/events` and other coming-soon route copy: `src/config/comingSoonConfig.js`
- Homepage upcoming event cards: `src/data/demo/demoEvents.js`
- Demo-safe shared labels: `src/config/labelsConfig.js`

## Design Tokens

- Shared colors, spacing variables, canvas width, shadows, and radii: `src/styles/tokens.css`
- JS-side theme values used by components: `src/config/themeConfig.js`
- Layout sizing for shared page/hero systems: `src/config/layoutConfig.js`

## Avoid Editing Unless Necessary

- Shared layout and route shell: `src/App.jsx`, `src/components/layout/`
- Header treatment: `src/components/layout/SiteHeader.jsx`
- Gym/athlete profile structural components: `src/components/gym/`, `src/components/athlete/`
- Shared click and route helpers: `src/utils/`

## Run Locally

```sh
cd /Users/omarsherif/Documents/demo
npm run dev
```
