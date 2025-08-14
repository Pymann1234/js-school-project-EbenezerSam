# Timeline App 
JS School Project – A Timeline App built step by step using (HTML, CSS, JS, TS, React)

# Timeline App - Task 1 (Static Skeleton)

This is the **Task 1** submission for the JS School Project.  
The goal of this stage is to create a **semantic HTML skeleton** of the timeline app.

## Features Implemented
- **Header** with logo and theme toggle button.
- **Navigation** container for filters (empty for now).
- **Timeline Section** (`<section id="timeline">`) to hold event markers.
- **Modal Placeholder** (`<div id="modal">`) for future pop-ups.
- Semantic structure using `<main>`, `<article>`, `<figure>`, and `<figcaption>`.

---

## Stage 2: Responsive CSS Layout

- Responsive layout using Flexbox and CSS Grid principles.
- Custom CSS variables for theme colors and design system.
- Styled header, timeline event cards, modal, and placeholder markers.
- Breakpoints for mobile (<768px), tablet (768–1023px), and desktop (≥1024px).
- Base styles for modal (hidden by default) and event markers.

---

## Stage 3: Interactive JavaScript

- `data/events.json` with at least 8 sample events (year, title, description, imageURL, category).
- `script.js` fetches and parses `events.json`.
- Dynamically renders event markers into `#timeline`.
- Click handlers open a modal (`#modal`) with event details.
- Modal can be closed by button, background click, or Escape key.
- Theme toggle (light/dark mode) with persistent preference using `localStorage`.

---

## How to Run

1. Clone or download this repository.
2. Ensure the following structure:
    ```
    .
    ├── index.html
    ├── style.css
    ├── script.js
    └── data/
        └── events.json
    ```
3. Open `index.html` in your browser.

---

## Next Steps

- Add filtering and sorting for events.
- Enhance accessibility and keyboard navigation.
- Add more event categories and richer content.

---

**Author:** Ebenezer Sam  
**For:** DataArt JS School Project