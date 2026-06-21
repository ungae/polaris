# Polaris UI Component Reference

## HeroQuestion
- **Purpose**: Displays the question title, category badge, close date, and nebula glow.
- **Props**: `category: string`, `closeDate: string`, `question: string`.
- **Key styles**: `animate-nebula`, `bg-gradient-to-r`, responsive padding.

## PredictionStats
- **Purpose**: Shows total votes, percentages for YES/NO, and a confidence bar.
- **Props**: `total`, `yesPercent`, `noPercent`, `confidence`.
- **Key styles**: Gradient bar using `bg-primary`/`bg-accent`.

## AIOracleSummary
- **Purpose**: Renders AI‑generated markdown summary.
- **Props**: `summary: string` (Markdown).
- **Key styles**: Tailwind `prose` utilities.

## LockedOverlay
- **Purpose**: Glass‑morphism overlay that blocks interaction until the user predicts.
- **Props**: `unlockTime?: string`, `onPredictNow: () => void`.
- **Key styles**: `bg-surface/80`, `backdrop-blur-md`.

## PredictionActionBox
- **Purpose**: Sticky right‑hand panel for prediction selection, confidence slider, and submit.
- **Props**: `questionId`, `userId`, `locked`, `onPredictionSubmitted`.
- **Key styles**: `sticky top-24`, `bg-surface-container-low`.

## GradientButton
- **Purpose**: Reusable CTA with primary‑to‑accent gradient.
- **Props**: Standard button props.
- **Key styles**: `bg-gradient-to-r`, focus ring.

## Slider
- **Purpose**: Confidence input (0‑100).
- **Props**: `value`, `onChange`, `disabled`.
- **Key styles**: Custom track/tthumb via Tailwind.

## Badge
- **Purpose**: Small status indicator (live, locked, winner).
- **Props**: `variant`, `children`.
- **Key styles**: Variant‑based background/border.

---

All components respect **accessibility** (focus rings, ARIA) and **reduced‑motion** handling.
