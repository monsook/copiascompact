# Premium Auth

> **Provider:** 21st.dev (`@dhileepkumargm`)  
> **Category:** Auth & Forms (`form`) — Inputs & Workflows  
> **Source URL:** https://21st.dev/@dhileepkumargm/components/premium-auth  
> **License:** community-reference  
> **Corpus Hash (SHA-256):** `f6ffbc4eb21f96f3701e266eb0fb99899c626acdac8427bb1a6aa489e87e55fb`

A modern, animated authentication component with a beautiful glass-morphism design. Features include:
Toggle between Login and Sign Up modes
Form validation with error handling
Password visibility toggle
Social login options (Google and GitHub)
Loading states and smooth animations
Success/error message handling
Responsive design with mobile support
Beautiful background effects and particle animations
Built with React, Framer Motion, and Tailwind CSS
Component Type:
UI Component
Tags:
authentication
login
signup
modal
glass-morphism
animation
form
social-login
premium
tailwind
framer-motion
Cover Image Description:
The cover image should showcase the component's glass-morphism design with:
The main authentication modal with a blurred background
The neural network pattern and moving gradient orbs
The login form with input fields and social login buttons
The premium badge with sparkle animation
A dark theme with purple/indigo gradients
Video Preview Description:
The video should demonstrate:
Opening animation of the modal
Switching between Login and Sign Up modes
Form validation and error states
Password visibility toggle
Loading states during authentication
Success message animations
Social login button interactions
Background particle animations
Hover effects on buttons and inputs
Closing animation
Technical Requirements:
React 16.8+
Framer Motion
Tailwind CSS
Lucide React icons
Usage Example:
import { PremiumAuth } from './premium-auth';

function App() {
  return (
    <PremiumAuth 
      onClose={() => {
        // Handle modal close
        console.log('Modal closed');
      }} 
    />
  );
}

Features:
Authentication:
Email/Password login
User registration
Social login (Google & GitHub)
Form validation
Error handling
UI/UX:
Glass morphism effect
Animated background
Floating particles
Smooth transitions
Loading states
Success/Error messages
Responsive Design:
Mobile-friendly
Adaptive layout
Touch-friendly inputs
Proper spacing
Accessibility:
Keyboard navigation
ARIA labels
Focus management
Error announcements
Performance:
Optimized animations
Lazy loading
Efficient state management
Minimal dependencies
This component is perfect for:
Premium SaaS applications
Modern web applications
Authentication flows
User onboarding
Premium feature access
Subscription-based services
The component is designed to be:
Easy to integrate
Highly customizable
Well-documented
Performance-optimized
Accessible
Mobile-responsive

## Extracted Artifacts

- [`capsule.html`](./capsule.html) — Live interactive Studio DNA capsule (Light/Dark + Responsive Desktop/Tablet/Mobile)
- [`preview.html`](./preview.html) — Self-contained standalone Vite + React interactive bundle
- [`premium-auth.jsx`](./premium-auth.jsx) — AST-decompiled readable React/JSX component source
- [`component.css`](./component.css) — Extracted Tailwind CSS, custom properties, and keyframes
- [`dna.json`](./dna.json) — Normalized Studio DNA v3.0 schema (tokens, DOM anatomy, JEV 2.0 motion contract, shaders)

## Technical Profile

| Metric | Value |
| :--- | :--- |
| **Discovered Symbols** | `cn`, `AuthForm` |
| **Dependencies** | `react`, `react-dom`, `lucide-react`, `next-themes` |
| **DOM Nodes (Live Mount)** | 42 |
| **Rendered Box** | 106 × 32px |
| **Fonts** | ui-sans-serif |
| **GLSL Shaders** | 0 |
| **JEV Kinetic Archetype** | `tactile-trigger` |
