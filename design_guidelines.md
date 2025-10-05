# Design Guidelines: Personal Financial Market Monitoring Platform

## Design Approach

**Selected System:** Material Design with Carbon Design influences  
**Justification:** Data-dense financial applications require robust component systems with excellent data visualization patterns. Material Design provides strong visual feedback and hierarchy, while Carbon Design's enterprise focus informs our data-heavy interfaces.

**Reference Inspiration:** TradingView (chart interfaces), Robinhood (clean data presentation), Bloomberg Terminal (information density), Linear (modern dashboard aesthetics)

**Core Principles:**
- Data clarity over decoration
- Consistent information hierarchy across all views
- Efficient space utilization for maximum data density
- Professional, trust-inspiring aesthetics
- Dark mode primary for reduced eye strain during extended trading sessions

## Color Palette

**Dark Mode (Primary):**
- Background: 222 15% 8% (deep charcoal)
- Surface: 222 15% 12% (elevated panels)
- Surface elevated: 222 15% 16% (cards, modals)
- Primary brand: 215 90% 58% (professional blue for CTAs, active states)
- Success/Profit: 142 76% 45% (green for positive P/L)
- Danger/Loss: 0 72% 55% (red for negative P/L)
- Warning: 38 92% 50% (amber for alerts, pending states)
- Text primary: 0 0% 95%
- Text secondary: 0 0% 70%
- Border: 222 15% 20%

**Light Mode (Secondary):**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 215 90% 48%
- Text: 222 15% 15%

## Typography

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - UI elements, body text
- Monospace: 'JetBrains Mono' (Google Fonts) - numerical data, prices, timestamps

**Hierarchy:**
- Page titles: 2xl/3xl, font-semibold
- Section headers: xl, font-semibold
- Data labels: sm, font-medium, text-secondary
- Data values: base/lg, font-mono, font-medium
- Table headers: xs, uppercase, tracking-wider, font-semibold
- Body text: base, font-normal

## Layout System

**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24  
Common patterns: p-6 for cards, gap-4 for grids, mb-8 for sections

**Container Strategy:**
- Dashboard: max-w-screen-2xl (accommodate wide data tables)
- Forms: max-w-2xl (focused data entry)
- Main content: px-6 md:px-8 (breathing room)

**Grid Patterns:**
- Stats cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Trading logs: Single column with horizontal scroll for wide tables
- Analysis uploads: grid-cols-2 md:grid-cols-3 lg:grid-cols-4

## Component Library

**Navigation:**
- Top navbar: Sticky, translucent background with backdrop-blur, logo left, main nav center, user profile right
- Sidebar: Collapsible on mobile, persistent on desktop, dark surface with active state highlighting
- Tabs: Material Design style with bottom border indicator

**Data Display:**
- Tables: Zebra striping (subtle), hover states, sortable headers with icons, sticky headers for long scrolling
- Stat cards: Raised surface, clear label/value hierarchy, trend indicators (↑↓ with colors)
- Charts: Dark theme optimized, tooltips on hover, legend positioned intelligently, grid lines subtle
- Badges: Rounded, colored backgrounds for status (Profit: green, Loss: red, Pending: amber)

**Forms:**
- Input fields: Outlined style, floating labels, dark backgrounds with lighter borders
- Date/time pickers: Material Design date picker, custom time range selector
- Upload zone: Dashed border, drag-and-drop area with icon and helper text
- Submit buttons: Primary blue, full-width on mobile, auto-width on desktop

**Cards:**
- Watchlist items: Compact, horizontal layout, ticker symbol prominent, price right-aligned, change percentage with color
- Trade entries: Expandable rows, summary view with expand icon, detail view shows all fields
- Weekly summaries: Large card with grid of metrics inside

**Dashboard Widgets:**
- P/L Chart: Line chart with area fill, green/red based on positive/negative
- Trade distribution: Pie/donut chart for instrument breakdown
- Calendar heatmap: Trading activity by day, color intensity for volume
- Quick stats bar: Horizontal row of key metrics at top

**Timezone Display:**
- Three-column grid showing Singapore/London/New York times
- Current hour highlighted with accent background
- Market open/close indicators with subtle icons

## Images

**Hero Section (Landing Page):**
- Large hero image: Abstract financial chart visualization or modern trading desk setup (1200x600)
- Placement: Full-width at top, gradient overlay (dark to transparent) for text readability
- Text overlay: White text with subtle shadow, positioned left-aligned

**Analysis Upload Previews:**
- Thumbnail grids showing uploaded screenshots
- Lightbox modal for full-size viewing

## Animations

**Minimal & Purposeful:**
- Number transitions: CountUp effect for P/L values (300ms ease-out)
- Chart animations: Entrance only, 600ms stagger for bars/lines
- Card hover: Subtle elevation change (transform: translateY(-2px), 200ms)
- Tab switching: Fade transition (200ms)
- NO: Constant animations, attention-grabbing effects, distracting movements

## Key Interactions

- Real-time P/L updates with smooth number transitions
- Sortable/filterable tables with instant visual feedback
- Expandable trade detail rows
- Chart hover tooltips with precise data points
- Quick-action buttons for common tasks (New Trade, Upload Analysis)