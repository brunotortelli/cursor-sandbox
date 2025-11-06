# Button Component View

A React TypeScript application showcasing a Button component based on a Figma design system.

## Features

- **Button Component** with multiple variants:
  - Primary
  - Neutral
  - Subtle
  
- **States**:
  - Default
  - Hover
  - Disabled
  
- **Sizes**:
  - Medium
  - Small
  
- **Icon Support**:
  - Icon at start
  - Icon at end
  - Both icons

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  ├── Button.tsx          # Main Button component
  ├── Button.css          # Button styles
  ├── ButtonView.tsx      # View component showcasing all button variations
  ├── ButtonView.css     # View styles
  ├── App.tsx            # Main app component
  ├── App.css            # App styles
  ├── main.tsx           # Application entry point
  └── index.css          # Global styles and CSS variables
```

## Design System

The component uses CSS variables for design tokens, matching the Figma design system:

- Colors (Brand, Neutral, Disabled)
- Spacing (`--sds-size-space-200`, `--sds-size-space-300`)
- Border radius (`--sds-size-radius-200`)
- Typography (Inter font family)

