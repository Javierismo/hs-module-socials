# HubSpot Socials Module

Reusable HubSpot CMS module that renders social icons and links with editor controls for both "Follow" and "Share" behaviors, accessible markup, and scoped styling for easy reuse across themes.

## Overview

This module supports two main modes:

- Follow: present a list of social profiles (profile URL, icon, optional label).
- Share: create share actions for the current page or a provided URL (pre-built templates for X, Facebook, LinkedIn, WhatsApp, email).

Editors can add or reorder items, choose icons (SVG or icon font), configure link behavior (open in new tab, `rel` attributes), and toggle labels.

## Key Features

- Dual-mode: `follow` and `share` behaviors in one module
- Editor-configurable items with custom label, URL, icon and analytics attributes
- Per-item options: open in new tab, `rel="nofollow"`, tooltip/title text
- Support for SVG icons or icon-font fallbacks and size/color overrides
- Module-scoped CSS to avoid theme-wide collisions
- Lightweight optional JavaScript for share popups and analytics hooks

## Accessibility

- Semantic list markup (`<ul>` / `<li>`) and clear link text for screen readers
- Configurable `aria-label` for the whole group (editor field)
- Each link supports a descriptive `title` or `aria-label`
- Focus-visible styles and sufficient hit-target size for touch

## Technologies

- HubL
- HTML
- CSS
- Optional vanilla JavaScript (share windows, analytics)

## Installation

1. Add the module folder to your HubSpot theme modules directory.
2. Upload the theme or module to your HubSpot account.
3. Open a template or page in Design Manager.
4. Insert the module into the layout.
5. Configure content and style fields in the page editor.

## Module Structure

- `modules/socials.module/module.html` -> HubL markup, item iteration, and attribute output
- `modules/socials.module/module.css` -> scoped styles for layout, icons, and responsive behavior
- `modules/socials.module/module.js` -> optional share popup + analytics helpers
- `modules/socials.module/fields.json` -> editor configuration fields
- `modules/socials.module/meta.json` -> registers the module in HubSpot.

## Customization

Common editor fields and options:

- `mode`: `follow` | `share` (switches behavior and available item fields)
- `items[]`: list of social entries with fields: `network_name`, `url` (or share template), `icon_choice`, `label`, `open_in_new_tab`, `nofollow`, `title`/`aria_label`, `analytics_event`
- Layout: alignment (left/center/right), spacing preset, icon size
- Colors (Optional): icon color, hover color, background tokens
- Accessibility: container `aria-label`, hide labels visually but keep for screen readers

## Responsive Behavior

- Inline horizontal list with spacing

## Why This Project

- Single, maintainable module to handle both follow and share needs
- Editor-first approach so non-developers can update items without code
- Scoped styles reduce side effects and make cross-theme reuse simple

## Preview

![Socials](assets/socials.jpg)

## Author

Developed by **Javier Fuentes**

- GitHub: https://github.com/Javierismo

