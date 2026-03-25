# Emoji Picker Component

A simplified and reusable emoji picker component built with React, TypeScript, and Tailwind CSS.

## Features

### Core Features
- **Standalone Input Element**: A chat-style text input.
- **Emoji Picker Overlay**: Toggleable popup with a grid of emojis.
- **Insertion**: Clicking an emoji inserts it at the end of the text value.
- **Outside Click**: Closes the picker automatically.

### Bonus Features Implemented
- **Keyboard Navigation**: 
  - Use `Arrow Keys` (← ↑ ↓ →) to navigate the emoji grid.
  - Press `Enter` to select and insert the focused emoji.
  - Initial focus is set to the search input for immediate typing.
- **Search Functionality**: 
  - Filter emojis by name (e.g., "smile", "dog").
  - Search results maintain their category grouping.
- **Categorized Display**: 
  - Emojis are grouped by category: **Smileys**, **Gestures**, and **Animals**.
  - Categories with no search results are automatically hidden.

## Setup Instructions

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Project Structure

```
src/
├── components/
│   ├── EmojiPicker.tsx       # Main picker component with search & keyboard nav
│   └── TextInput.tsx         # Input field wrapper utilizing the picker
├── data/
│   └── emojis.ts             # Static data for 30 emojis
├── types/
│   └── index.ts              # TypeScript definitions
└── App.tsx                   # Demo application
```

## Technologies Used

- React 19
- TypeScript
- Tailwind CSS 4
- Vite

## License

MIT
