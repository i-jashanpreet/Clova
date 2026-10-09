# Clova - The Clothing Circularity Platform

This is the front-end prototype for the Clova homepage. It features rich GSAP animations, a continuous "Thread" motif, Framer Motion interactions, and fully inline SVG illustrations.

## Getting Started

1. Ensure you have Node.js installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the provided `localhost` URL in your browser.

## Customizing the Theme

### Colors and Typography
All brand colors and fonts are configured centrally in `tailwind.config.js`. 
- To edit colors (e.g. changing the `cream` background or the `forest` text), update the `colors` object in the theme.
- Fonts are imported in `index.html` via Google Fonts. To change the font stack, update `index.html` and the `fontFamily` definitions in `tailwind.config.js`.

### The Thread Path
The main continuous thread is drawn using a giant SVG path in `src/components/Thread.tsx`.
- To modify its shape so it aligns perfectly with your content after copy changes, edit the `d` attribute of the `<path>` elements in that file.
- The `viewBox` height is set to `8000` to cover the entire long page. Adjust this if the page length changes significantly.

### Mock Data
All placeholder data for the Marketplace, Testimonials (Voices), and FAQs are located in `src/data/mockData.ts`.
- **Marketplace Items**: Edit the array to change product names, prices, categories, and which garment illustration is displayed.
- **Voices**: Edit the testimonials, authors, roles, and the initial rotation angle of each sticky note.
- **FAQ**: Update questions and answers.

## Architecture & Code Structure
- `src/index.css`: Tailwind directives, custom cursor CSS, and global utility classes (like `.stitched-border`).
- `src/App.tsx`: Initializes GSAP plugins, the Lenis smooth scroller, and orchestrates the layout.
- `src/sections/*`: Each section of the homepage (Hero, Problem, Answer, etc.) is isolated here for maintainability.
- `src/components/illustrations/Garments.tsx`: Contains all hand-drawn SVG apparel vectors to ensure a cohesive style without external images.

## Performance Notes
- The site relies on GSAP `ScrollTrigger` and `Lenis` for smooth scrolling. 
- All animations use `transform` and `opacity` properties where possible to prevent costly layout recalculations.
- The project is fully responsive and disables the custom cursor on mobile touch devices.
