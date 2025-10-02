# Design System Documentation

## Overview

The Activity Finder design system is built to ensure consistency, accessibility, and maintainability across the entire application. It's based on Figma designs and implemented using Tailwind CSS with custom configuration.

## Design Tokens

### Colors

#### Primary Palette

Used for primary actions, links, and brand elements.

```css
primary-50: #f0f9ff
primary-100: #e0f2fe
primary-200: #bae6fd
primary-300: #7dd3fc
primary-400: #38bdf8
primary-500: #0ea5e9 (main)
primary-600: #0284c7
primary-700: #0369a1
primary-800: #075985
primary-900: #0c4a6e
primary-950: #082f49
```

#### Secondary Palette

Used for text, backgrounds, and neutral elements.

```css
secondary-50: #f8fafc
secondary-100: #f1f5f9
secondary-200: #e2e8f0
secondary-300: #cbd5e1
secondary-400: #94a3b8
secondary-500: #64748b
secondary-600: #475569
secondary-700: #334155
secondary-800: #1e293b
secondary-900: #0f172a (main text)
secondary-950: #020617
```

#### Semantic Colors

**Success**

```css
success-500: #22c55e (main);
```

**Error**

```css
error-500: #ef4444 (main);
```

**Warning**

```css
warning-500: #f59e0b (main);
```

### Typography

#### Font Family

- **Primary**: Inter (Google Fonts)
- **Fallback**: system-ui, sans-serif

#### Font Sizes

```css
xs: 12px / 16px (0.025em)
sm: 14px / 20px (0.025em)
base: 16px / 24px (0em)
lg: 18px / 28px (0em)
xl: 20px / 28px (0em)
2xl: 24px / 32px (-0.025em)
3xl: 30px / 36px (-0.025em)
4xl: 36px / 40px (-0.025em)
5xl: 48px / 1 (-0.025em)
6xl: 60px / 1 (-0.025em)
```

### Spacing

Based on 4px grid system:

```css
1: 4px
2: 8px
3: 12px
4: 16px
5: 20px
6: 24px
8: 32px
10: 40px
12: 48px
16: 64px
18: 72px (custom)
20: 80px
22: 88px (custom)
24: 96px
26: 104px (custom)
30: 120px (custom)
32: 128px
```

### Shadows

```css
card: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)
card-hover: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)
modal: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)
```

### Border Radius

```css
card: 12px
button: 8px
input: 6px
```

## Component Classes

### Buttons

#### Primary Button

```css
.btn-primary {
  @apply bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-button transition-colors duration-200;
}
```

#### Secondary Button

```css
.btn-secondary {
  @apply bg-secondary-100 hover:bg-secondary-200 text-secondary-900 font-medium py-2 px-4 rounded-button transition-colors duration-200;
}
```

### Cards

```css
.card {
  @apply bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow duration-200;
}
```

### Inputs

```css
.input {
  @apply w-full px-3 py-2 border border-secondary-300 rounded-input focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent;
}
```

## Responsive Breakpoints

```css
xs: 475px
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## Usage Guidelines

### Color Usage

- **Primary colors**: Use for main actions, links, and brand elements
- **Secondary colors**: Use for text, backgrounds, and neutral elements
- **Semantic colors**: Use for success, error, and warning states

### Typography Usage

- **Headings**: Use display font with appropriate sizes (2xl-6xl)
- **Body text**: Use base size for main content
- **Small text**: Use sm or xs for captions and secondary information

### Spacing Usage

- Follow the 4px grid system
- Use consistent spacing between elements
- Maintain vertical rhythm with line-height

### Component Usage

- Use predefined component classes when possible
- Extend with utility classes for specific needs
- Maintain consistency across similar components

## Figma Integration

### Design Token Extraction

1. Use Figma Tokens plugin to extract design tokens
2. Update Tailwind configuration with exact values
3. Validate implementation against Figma designs

### Component Development

1. Build components in Storybook first
2. Match Figma designs pixel-perfectly
3. Test all variants and states
4. Document in Storybook

### Quality Assurance

1. Visual regression testing with Chromatic
2. Cross-browser testing
3. Responsive design validation
4. Accessibility compliance testing

## Accessibility

### Color Contrast

All color combinations meet WCAG 2.1 AA standards:

- Normal text: 4.5:1 contrast ratio
- Large text: 3:1 contrast ratio

### Focus States

All interactive elements have visible focus states:

- 2px primary-500 focus ring
- 2px offset for better visibility

### Typography

- Minimum 16px font size for body text
- Adequate line height for readability
- Sufficient letter spacing for clarity

## Maintenance

### Adding New Tokens

1. Extract from Figma using Figma Tokens plugin
2. Add to Tailwind configuration
3. Update documentation
4. Test across components

### Updating Components

1. Update in Storybook first
2. Test all variants and states
3. Update documentation
4. Run visual regression tests

### Version Control

- Semantic versioning for design system updates
- Clear changelog for breaking changes
- Migration guides for major updates
