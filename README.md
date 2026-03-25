# Emoji Picker Component

A simplified and reusable emoji picker component built with React, TypeScript, and Tailwind CSS, designed to resemble modern chat interfaces.

## Setup Instructions

To run this project locally:

1.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## Bonus Features & Functionalities Implemented

In addition to the core requirements, the following enhancements have been implemented:

- **Keyboard Navigation**: 
  - Navigate the emoji grid using `Arrow Keys` (← ↑ ↓ →).
  - Press `Enter` to insert the selected emoji.
  - Press `Escape` to close the picker.
  - Focus is automatically managed between the search input and the grid.

- **Search Functionality**: 
  - Filter emojis by name (e.g., "smile", "cat").
  - Search results are updated in real-time.
  - Empty categories during search are automatically hidden.

- **Categorized Grouping**: 
  - Emojis are organized into clear categories: **Smileys**, **Gestures**, and **Animals**.
  - Sticky headers for improved readability.

- **Accessibility**:
  - Proper `aria-label` and `role` attributes for screen readers.
  - Keyboard-accessible interaction patterns.

## Other Relevant Details

### UI/UX Design
- **Rounded Aesthetic**: The component features a modern, rounded design (`rounded-3xl` and `rounded-full`) for the panel, input field, and buttons.
- **Positioning**: The picker opens **above** the input field to prevent layout shifts or covered content, common in chat applications.
- **Interaction**: The picker is toggled via click to ensure intent, and closes automatically when clicking outside or selecting an emoji.

### Project Structure
```
src/
├── components/
│   ├── EmojiPicker.tsx       # Main picker component (Search, Grid, Keyboard Nav)
│   └── TextInput.tsx         # Input wrapper component that composes the picker
├── data/
│   └── emojis.ts             # Static data definition for the 30 emojis
├── types/
│   └── index.ts              # Shared TypeScript interfaces (Emoji, Category)
└── App.tsx                   # Demo layout
```

## Technologies Used
- React 19
- TypeScript
- Tailwind CSS 4
- Vite

## License
MIT
