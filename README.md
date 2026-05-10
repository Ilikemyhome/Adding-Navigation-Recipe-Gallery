# Adding-Navigation-Recipe-Gallery

A multi‑page recipe gallery built using React Router v7+ with file‑based routing, dynamic recipe pages, and a global navigation layout.

This project converts a single‑page, state‑based gallery into a modern, multi‑page application using Remix‑style routing.

## Features
File‑based routing using React Router v7

Dynamic routes for individual recipe pages (recipe.$id.jsx)

Global navigation bar visible on all pages

Responsive gallery grid with styled cards

Image fallback for broken URLs

Graceful handling of missing data

Clean, modern UI with off‑white background

## Test Cases

### Normal Test Cases
1. Clicking “Gallery” in the Navbar
Expected: Navigates to /gallery and displays all recipe cards.

2. Clicking a Recipe Card
Expected: Navigates to /recipe/:id and shows the recipe detail page.

3. Clicking “Back to Gallery”
Expected: Returns to /gallery and displays the full gallery.

4. Direct URL Navigation
Expected: Visiting /gallery or /recipe/1 directly loads the correct page.

### Edge Cases Handled
1. Missing Ingredients
Shows:
No ingredients listed.

2. Broken Image URL
Automatically replaces with a placeholder image.

3. Invalid or Missing Recipe ID
Shows a friendly “Recipe not found” message with a link back to the gallery.