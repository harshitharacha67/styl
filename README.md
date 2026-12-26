# STYL

STYL is a fashion store frontend with an animated 3D runway. Visitors can explore looks, search and filter dresses, and save items to a cart or wishlist.

**Live site:** https://styl-9odr.vercel.app

## Features

- 3D runway built with Three.js
- Scroll animations, smooth scrolling and page transitions
- Product search, category filters and price sorting
- Product pages with size and colour options
- Cart and wishlist that stay saved after a refresh

## Tech Stack

React, React Router, Vite, Three.js, GSAP ScrollTrigger, Framer Motion, Lenis

## Changing Photos

Photos are in `public/images/`, named by ID (`look-1.jpg` to `look-10.jpg`, plus one per product, such as `silk-shirt.jpg`). To swap a photo, save a new JPG with the same name. Pin positions for each look are in `src/data.js`.

## Known Limitations

- This is a frontend project, so there is no backend, login or real payment.

## Author

**Harshitha Racha**
GitHub: [@harshitharacha67](https://github.com/harshitharacha67)
