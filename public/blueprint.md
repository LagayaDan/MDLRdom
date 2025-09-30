# Project Blueprint: MDLR Logistic Services Website

## Overview

This document outlines the structure, design, and features of the MDLR Logistic Services website. The site is a modern, responsive, and user-friendly platform designed to showcase the company's services and provide an easy way for customers to get in touch. A key feature of this application is the integration of a powerful, generative AI assistant powered by Gemini to provide intelligent and conversational support to users.

## Project Structure

- `index.html`: The main landing page.
- `about.html`: A page describing the company's mission and values.
- `services.html`: A page detailing the logistics services offered.
- `contact.html`: A page with a contact form and company details.
- `style.css`: The main stylesheet for the entire website.
- `main.js`: A JavaScript file for general site-wide functionality (e.g., mobile navigation).
- `carousel.js`: A dedicated JavaScript file for the carousels on the services page.
- `homepage-carousel.js`: A dedicated JavaScript file for the carousels on the homepage.
- `chatbot.js`: A JavaScript file that powers the AI assistant, implemented as a Web Component.
- `firebase-config.js`: A file to store the Firebase project configuration (requires user input via the Firebase panel).
- `.idx/mcp.json`: Configuration file to enable the Firebase Mission Control Panel.
- `img/`: A folder containing images for the service carousels.
- `dlogo.png`: The favicon for the website.
- `hlogo.png`: The logo used in the header.

## Design and Styling

- **Layout:** Responsive and mobile-first design, with a sticky header for easy navigation.
- **Color Palette:** A professional and modern color scheme with a primary color of `#08D9D6` (a bright teal) and an accent color of `#023047` (a dark blue).
- **Typography:** Clean and readable fonts are used throughout the site.
- **Components:** The site uses custom web components, such as the `chat-bot` component, to encapsulate functionality and promote reusability.
- **Iconography:** The site uses Font Awesome for a consistent and modern icon set.

## Features

### Core Features

- **Responsive Navigation:** The navigation bar is responsive and collapses into a dropdown menu on smaller screens.
- **Multi-Page Layout:** The website is organized into logical pages for Home, About, Services, and Contact.
- **Contact Form:** A functional contact form allows users to send messages to the company.
- **Embedded Map:** An embedded Google Map on the contact page shows the company's location.
- **Redesigned Footer:** The website footer has been redesigned to provide a more organized and professional look, with separate sections for the company logo, navigation links, services, and social media.

### Homepage

- **Homepage Layout Redesign:** The homepage has been redesigned with a modern layout, including a hero carousel, an "About Us" section, a "Why Choose Us" a testimonials carousel, and an expanded footer.
- **Automatic Carousels:** The homepage carousels are powered by a dedicated `homepage-carousel.js` file to avoid conflicts with other carousels on the site.

### Contact Page

- **Updated Contact Information:** The contact details have been updated with a new address, email, and phone numbers.
- **Social Media Icons:** The "Follow Us" section on the contact page now features a styled Facebook icon instead of plain text, improving the visual appeal.
- **Embedded Google Map:** A Google Map has been embedded on the contact page to make it easier for users to find the company's location. The map has been moved to be under the "Our Office" section.

### About Page

- **Embedded Google Map:** The embedded Google Map on the about page has been removed.

### Services Page

- **Side-by-Side Carousel Layout:** The services page features a unique and engaging layout where each service description is paired with its own interactive image carousel.
- **Auto-Playing Carousels:** The carousels automatically cycle through images every three seconds, and the cycle resets if a user navigates manually.
- **Symmetrical Images:** The carousels now feature uniformly sized images for a clean and professional appearance.
- **Automatic Carousels:** The carousels on the services page are now fully automatic, with the navigation buttons removed for a cleaner look. They are powered by the `carousel.js` file.
- **Widescreen Images:** The carousels on the services page now have a 16:9 aspect ratio, giving them a more modern, widescreen look.

### AI Assistant (Powered by Gemini)

This is the most advanced feature of the website, providing a powerful and intelligent way for users to interact with the company.

- **Implementation:** The AI assistant is implemented as a Web Component (`<chat-bot>`) and is available on all pages of the site.
- **Technology:** It uses the Firebase AI SDK to connect to Google's Gemini Pro model.

## Current Plan: Fix `TypeError` in Firebase Imports (Completed)

This section outlines the plan that was executed to fix the `TypeError` related to Firebase module specifiers.

1.  **Update `firebase-config.js`:** The import statement for `initializeApp` was updated to use the full CDN URL, resolving the browser's module resolution issue.
2.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the changes.

## Previous Plans

### Mobile UI Optimization

1.  **Improve Mobile Navigation:** The slide-in menu has been refined to be more intuitive and user-friendly on all mobile devices.
2.  **Optimize Layouts for Small Screens:** The layout of the homepage, about page, services page, and contact page have been adjusted to ensure all content is displayed clearly and logically on mobile.
3.  **Refine Typography and Spacing:** The font sizes, padding, and margins have been fine-tuned to improve readability and visual appeal on smaller screens.
4.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the changes.

### Redesign Website Footer

1.  **Update HTML:** The footer in `index.html`, `about.html`, `services.html`, and `contact.html` was updated to the new layout.
2.  **Update CSS:** The `style.css` file was updated with new styles for the redesigned footer.
3.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the changes.

### Update Contact Information

1.  **Update Contact Details:** The address, email, and phone numbers were updated on the `contact.html` page.
2.  **Update Embedded Map:** The embedded Google Map was updated to reflect the new address.
3.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the changes.

### Move Embedded Map on Contact Page

1.  **Move Map:** The embedded Google Map on the `contact.html` page was moved to be under the "Our Office" section.
2.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the new location of the map.

### Remove Embedded Map from About Page

1.  **Remove Map:** The embedded Google Map was removed from the `about.html` page.
2.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the removal of the map.

### Embed Google Map on About Page

1.  **Embed Map:** A Google Map was embedded into the `about.html` page.
2.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the new embedded map.

### Embed Google Map on Contact Page

1.  **Embed Map:** A Google Map was embedded into the `contact.html` page.
2.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the new embedded map.

### Widescreen Services Page Carousels

1.  **Update `style.css`:** The `.carousel-container` style in `style.css` was updated to change the `aspect-ratio` to `16 / 9`.
2.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the new widescreen carousels.

### Automatic Services Page Carousels

1.  **Remove Carousel Buttons:** The navigation buttons for the carousels were removed from `services.html`.
2.  **Update `carousel.js`:** The JavaScript was updated to remove all code related to the navigation buttons, making the carousels slide automatically without user interaction.
3.  **Update `blueprint.md`:** The `blueprint.md` file has been updated to reflect the new automatic carousels.

### Revert Homepage Carousel Changes

1.  **Revert `style.css`:** The `style.css` file was reverted to move the homepage carousel text back to the bottom.
2.  **Revert `index.html`:** The `index.html` file was reverted to restore the carousel buttons.
3.  **Revert `homepage-carousel.js`:** The `homepage-carousel.js` file was reverted to restore the carousel's button functionality.
4.  **Revert `blueprint.md`:** The `blueprint.md` file was reverted to remove any mention of the changes that were just undone.
