# 1. How to Run

## Requirements

- Modern browser (Chrome, Edge, Firefox, Safari)
-  VS Code + Live Server extension
- Optional: Python installed (for local HTTP server)

No backend setup is required.

---

## Run Locally: Recommended Method

### Using VS Code Live Server

1. Clone or download the repository
2. Open the project folder in VS Code
3. Install the **Live Server** extension
4. Right click:

```text
index.html
```

5. Click:

```text
Open with Live Server
```

The app will automatically open in the browser.

---

## Alternative Method: Python Server

Run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

---

## Important Setup Step

The app expects audio file inside:

```text
/sounds
```

Required files:

```text
bell.mp3
```

This can be downloaded from:
- Pixabay
- Mixkit
- Zapsplat

---

## Deployment

The project can be deployed directly to:
- Vercel
- Netlify
- GitHub Pages

No server configuration is needed.

---

# 2. Stack & Design Choices

## Why I Chose Vanilla HTML/CSS/JavaScript

I intentionally used vanilla HTML, CSS and JavaScript instead of React or another framework because the assignment emphasized interaction quality, responsiveness and polish more than application scale.

For this scope:
- avoiding framework overhead improved performance
- browser APIs were easier to integrate directly
- animations felt more controllable
- deployment stayed extremely lightweight

This approach also demonstrates strong fundamentals instead of relying heavily on abstractions.

The app loads quickly, has minimal dependencies and behaves more like a handcrafted product than a generated component tree.

---

## Design Decision #1: Large Centered Circular Timer

### Affected Area
Main timer section

I intentionally made the circular timer dominate the viewport and occupy the visual center of the application.

Reasoning:
- the timer is the primary action surface
- users should understand the app state instantly
- large typography improves glanceability during focus sessions
- the animated ring creates temporal awareness without requiring reading

The circular SVG progress ring was chosen over a horizontal progress bar because:
- it visually reinforces the idea of a “cycle”
- it feels calmer and more immersive
- it creates stronger visual motion during countdown

This decision heavily affects emotional UX and perceived polish.

---

## Design Decision #2: Alarm Confirmation Workflow

### Affected Area
Focus/break transitions

Instead of automatically switching between focus and break sessions immediately after the timer ends, I intentionally paused the workflow and required the user to manually stop the alarm.

Reasoning:
- it creates a deliberate acknowledgment moment
- users are less likely to miss session completion
- transitions feel more rewarding and human
- the app behaves more like a premium productivity assistant

Flow:
1. session ends
2. alarm rings continuously
3. notification appears
4. confetti animation plays
5. user clicks “Stop Alarm”
6. next session begins automatically

This interaction transformed the timer from a passive countdown into a more engaging productivity ritual.

---

# 3. Responsive & Accessibility

## Responsive Behavior

### On a 360px Mobile Screen

The layout collapses into a single-column mobile-first experience.

Changes include:
- stacked panels instead of side-by-side layout
- reduced timer diameter
- smaller typography scaling
- wrapped controls
- vertical spacing adjustments
- simplified visual density

The timer remains the dominant focal point while preserving touch usability.

---

### On a 1440px Laptop/Desktop

The application expands into a two-panel dashboard layout:
- left side has immersive timer experience
- right side has session analytics/history

Additional whitespace and larger animated background elements improve the sense of depth and calmness on larger displays.

---

## Accessibility Consideration Implemented

### Keyboard Accessibility

The app supports keyboard-first interaction:

| Key | Action |
|-----|--------|
| SPACE | Start / Pause |
| R | Reset |

This allows productivity workflows without constant mouse interaction.

I also ensured:
- large click targets
- readable contrast
- scalable typography
- visible button state changes

---

## Accessibility Consideration I Knowingly Skipped

### Full Screen Reader Optimization

I did not fully optimize the timer for screen readers using ARIA live regions.

For example:
- countdown updates are not announced every second
- session transitions are not verbally narrated

Reason:
- announcing live timer updates continuously can become noisy and disruptive
- I prioritized visual UX polish and interaction quality for this iteration

With another day, I would:
- add ARIA live regions selectively
- announce only major state transitions
- improve semantic labeling across interactive controls

---

# 4. AI Usage

AI was used as a collaborative acceleration tool, not as a one-click generator.

I used ChatGPT during:
- architecture planning
- UI brainstorming
- animation ideas
- interaction design refinement
- documentation
- polishing transition logic

---

## Example 1 — Initial Timer Architecture

### Prompt
I asked AI to help structure:
- timer state handling
- focus/break transitions
- persistent daily session storage

### Output
The AI suggested:
- interval-based timer management
- LocalStorage persistence
- automatic cycle switching

### What I Changed

The generated approach switched sessions immediately after completion.

I changed the logic entirely to:
- continuous alarm ringing
- manual user acknowledgment
- delayed mode transition after stopping the alarm

This significantly improved the emotional UX and made the application feel more intentional and premium.

---

## Example 2 — UI & Animation Direction

### Prompt
I asked AI for ideas to make the Pomodoro app feel “startup-grade” instead of academic.

### Output
Suggestions included:
- glassmorphism
- animated backgrounds
- confetti
- dynamic themes

### What I Changed

The AI initially suggested multiple disconnected visual effects.

I reorganized the visual system into:
- consistent floating orb animations
- unified theme variables
- centralized gradient language
- synchronized timer pulse animation

This created a more cohesive visual identity instead of “feature overload.”

---

## Example 3 — Responsive Layout Refinement

### Prompt
I requested ideas for making the interface feel immersive on desktop while remaining usable on mobile.

### Output
The AI suggested generic stacked layouts.

### What I Changed

I redesigned the hierarchy manually:
- preserving the timer as the dominant element
- collapsing panels intelligently
- resizing the SVG timer dynamically
- wrapping controls only when necessary

This improved mobile readability significantly.

---

# 5. Honest Gap

The least polished part of the submission is the session analytics/history system.

Currently:
- it only stores daily completed sessions
- analytics are intentionally lightweight
- there is no long-term productivity insight

With another day, I would build:
- weekly/monthly analytics
- focus streak tracking
- completion heatmaps
- productivity trends
- session tagging
- optional cloud sync

I would also improve:
- accessibility semantics
- offline caching completeness
- audio controls for mobile autoplay restrictions
- more nuanced motion timing

The current version succeeds strongly as a polished productivity experience but the analytics layer could evolve into a much deeper product feature.
