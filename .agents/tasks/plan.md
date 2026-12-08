# SwiftParcel Frontend UI/UX Redesign – Implementation Plan

## Overview
This plan details a comprehensive CSS and JSX refactor to transform SwiftParcel into a modern, professional SaaS dashboard while preserving all existing functionality. The design follows a cohesive colour palette (Navy #172554, Primary Blue #2563EB, Light Grey backgrounds) and professional typography hierarchy.

**Key Principle:** No logic changes, no API contract changes, no dependency additions. Only CSS and JSX structure updates.

---

## 1. Global CSS System Overhaul – style.css

**What:** Completely restructure style.css with modern typography, spacing system, card styles, form design, status badges, and responsive utilities. Replace inline styles across components with semantic CSS classes.

**Rationale:** The current CSS is minimal and scattered. A unified design system ensures consistency. Use CSS custom properties (variables) for maintainability and a logical cascade for typography, spacing, shadows, and responsive breakpoints.

**Files to modify:**
- `frontend/src/style.css`

**Changes:**
1. Add CSS custom properties for colours, spacing, shadows, fonts, and breakpoints.
2. Update base `body`, `h1`, `h2`, `h3` typography with proper hierarchy, weights (500, 600, 700), and line-heights.
3. Create utility classes: `.container`, `.card`, `.button-primary`, `.button-secondary`, `.button-sm`, `.button-link`, `.form-group`, `.form-row`, `.input-field`, `.select-field`, `.badge`, `.badge-blue`, `.badge-orange`, `.badge-purple`, `.badge-green`, `.badge-grey`, `.section-heading`, `.section-description`, `.error-message`, `.success-message`, `.loading-state`.
4. Add responsive utilities: `.flex-center`, `.flex-between`, `.grid-2-col`, `.stack-mobile`, `.hidden-mobile`.
5. Update existing `.form` class: improve padding, add gap, refine shadows.
6. Update existing `.parcel` class → `.parcel-card`: horizontal layout on desktop (flex with wrap), improved shadows, borders.
7. Add `.nav-brand`, `.nav-links`, `.nav-link-active`, `.logout-button` for navbar.
8. Add focus states, hover states, transitions (200ms) for buttons, links, inputs.
9. Add mobile-first media queries: `@media (max-width: 768px)` for tablet, `@media (max-width: 480px)` for mobile.
10. Remove inline padding from `nav` button; refactor to use CSS classes.

**Verify:** 
- Run `npm run build` in frontend directory → no build errors.
- Visually inspect that the app still loads and all pages are readable (use the dev server).

---

## 2. Navigation Bar – NavBar.jsx and style.css

**What:** Redesign the navbar to be professional, full-width, and visually consistent. Add a logo section, organize links horizontally, style the logout button distinctly.

**Rationale:** The current navbar is a simple flex row. We need proper branding, link grouping, visual hierarchy, and responsive mobile navigation that doesn't overflow.

**Files to modify:**
- `frontend/src/components/NavBar.jsx`
- `frontend/src/style.css` (add .nav-* classes)

**NavBar.jsx changes:**
1. Import Link from react-router-dom (already imported).
2. Update JSX structure:
   - Wrap nav content in a `.nav-container` for centering and constraining max-width.
   - Add a `.nav-brand` section with logo/text: "SwiftParcel" (large, bold).
   - Create a `.nav-links` list (ul with li items) for navigation: "Book Parcel", "My Parcels", "Agent Panel".
   - Move logout button to right: wrap in `.nav-actions`.
   - Use semantic Link elements with active state detection.
3. Import and use `useLocation` from react-router-dom to detect current route and add `.nav-link-active` class to matching link.
4. Use `.button-secondary` class for logout button instead of inline styles.
5. Remove inline `margin-left: auto` and use flexbox alignment in CSS.

**style.css changes:**
1. Add `.nav-container`: flex layout, full-width, navy background, padding, responsive max-width.
2. Add `.nav-brand`: large font (1.5rem), bold (700), white text, no link underline.
3. Add `.nav-links`: flex layout, gap, list reset (no bullets), flex-grow to push logout right.
4. Add `.nav-link`: white text, no underline, font-weight 600, hover opacity/underline, transition.
5. Add `.nav-link-active`: underline or border-bottom effect to show current page.
6. Add `.nav-actions`: flex layout, margin-left auto, gap.
7. Update nav selector: full-width, padding, navbar max-width constraints.
8. Mobile: stack links vertically on screens < 768px (use hamburger menu or flexible nav).

**Verify:**
- Run dev server and navigate between pages.
- Confirm logout button appears on right, all links are clickable, active link is visually distinct.
- Test responsive: resize browser and confirm navbar adapts without overflow.

---

## 3. Login and Registration Pages – LoginPage.jsx and style.css

**What:** Redesign the login/registration UI to be centered, professional, with clear heading, description, form fields, and secondary action button. Use semantic HTML and CSS classes instead of inline styles.

**Rationale:** Current login uses inline styles and lacks visual polish. A redesigned card with proper typography hierarchy and form styling will feel professional.

**Files to modify:**
- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/style.css` (add .login-card, .form-actions, etc.)

**LoginPage.jsx changes:**
1. Remove all inline styles from JSX (no `style={{...}}` attributes).
2. Update JSX structure:
   - Wrap entire form in a `.login-container` div (centered, full-height on mobile).
   - Create a `.login-card` div inside: `.card` base class + extra styling.
   - Add `.page-heading` h2 with "SwiftParcel Login" text.
   - Add `.page-description` p with brief description: "Enter your credentials to access your account."
   - Form element: use `.form` class (already styled).
   - Each field (email, password, name) wrapped in `.form-group`: label + input.
   - Use `.input-field` class on inputs.
   - Add `.form-actions` div after the form for buttons.
   - Login button: `.button-primary` class, full-width on mobile.
   - Secondary button (toggle register): `.button-link` or `.button-secondary` class.
   - Error message: `.error-message` class (red text, alert styling).
   - Success message: `.success-message` class (green text).
3. Keep all logic (useState, handleLogin, register toggle) exactly as is.
4. Keep all API calls and authentication flow intact.

**style.css changes:**
1. Add `.login-container`: flex center, min-height 100vh, padding, background.
2. Add `.login-card`: `.card` base + max-width 400px, responsive.
3. Add `.page-heading`: font-size 1.75rem, font-weight 700, margin-bottom 0.5rem, color navy.
4. Add `.page-description`: font-size 0.95rem, color secondary text, margin-bottom 1.5rem.
5. Add `.form-group`: display grid, gap 0.4rem, margin-bottom 1rem.
6. Add `.form-group label`: font-size 0.9rem, font-weight 600, color primary text.
7. Add `.input-field`: padding 0.75rem, border 1px solid #E2E8F0, border-radius 8px, font-size 0.95rem, focus outline blue, transition.
8. Add `.form-actions`: display flex, gap 0.75rem, margin-top 1.5rem, flex-wrap wrap.
9. Add `.button-primary`: background #2563EB, white text, padding 0.75rem 1rem, border-radius 8px, border 0, cursor pointer, font-weight 600, hover opacity/shadow, transition.
10. Add `.button-secondary`: background #F5F7FB, navy text, border 1px solid #E2E8F0, padding 0.75rem 1rem, border-radius 8px, cursor pointer, font-weight 600, hover background, transition.
11. Add `.button-link`: background transparent, navy text, border 0, cursor pointer, text-decoration underline, font-weight 600, hover opacity.
12. Add `.error-message`: color #DC2626, background #FEE2E2, padding 0.75rem, border-radius 6px, border-left 4px solid #DC2626, margin-top 1rem.
13. Add `.success-message`: color #16A34A, background #DCFCE7, padding 0.75rem, border-radius 6px, border-left 4px solid #16A34A, margin-top 1rem.

**Verify:**
- Run dev server, navigate to `/`.
- Test login: email and password fields accept input, login button works, JWT stored in localStorage.
- Test registration: toggle to register, name field appears, can create account, redirects to login.
- Test error message display (attempt login with invalid credentials).
- Test responsive: mobile view should stack buttons vertically and center card.

---

## 4. Book Parcel Page – BookParcelPage.jsx and style.css

**What:** Redesign the booking form to be a professional centered layout with clear section grouping (parcel details, delivery details) and a prominent pricing summary card.

**Rationale:** Current form is small and uses inline styles. The redesigned form should guide users through sections and display pricing clearly.

**Files to modify:**
- `frontend/src/pages/BookParcelPage.jsx`
- `frontend/src/style.css` (add .book-parcel-* classes)

**BookParcelPage.jsx changes:**
1. Remove all inline `style={{...}}` attributes.
2. Update JSX structure:
   - Wrap entire page in `.book-parcel-container` div.
   - Add `.section-heading` h1 with "Book a Parcel".
   - Add `.section-description` p: "Enter parcel and delivery details to get an instant quote and book your shipment."
   - Create a `.book-parcel-layout` div (flex, two columns on desktop, one on mobile).
     - Left column: `.form-column` containing the form.
     - Right column: `.summary-column` containing pricing summary (on desktop) OR below form (on mobile).
   - Form element: use `.form` class with improved grid.
   - Each field wrapped in `.form-group`.
   - Group related fields in `.form-section` divs with section headings (e.g., "Parcel Details", "Delivery Details").
   - Use `.input-field` class for inputs, `.select-field` for selects.
   - After the form, add `.pricing-summary` card:
     - Heading: "Estimated Charge"
     - Display: estimated charge value, service type, weight.
     - Use `.summary-row` for each line (flex between).
   - Form submit button: `.button-primary`, full-width.
3. Keep all logic (useState, useEffect, calculation, API call) exactly as is.
4. Keep tracking ID display and error handling as is.

**style.css changes:**
1. Add `.book-parcel-container`: max-width 1000px, margin auto, padding responsive.
2. Add `.section-heading`: h1 styling, navy, font-size 2rem, font-weight 700, margin-bottom 0.5rem.
3. Add `.section-description`: font-size 0.95rem, color secondary text, margin-bottom 2rem, max-width 600px.
4. Add `.book-parcel-layout`: display flex (or grid), gap 2rem, responsive stack on mobile.
5. Add `.form-column`: flex 1, min-width 0.
6. Add `.summary-column`: flex 0 0 300px, position sticky top 100px (on desktop).
7. Add `.form-section`: margin-bottom 2rem, border-bottom 1px solid #E2E8F0, padding-bottom 1.5rem (last child no border).
8. Add `.form-section-heading`: font-size 1.1rem, font-weight 600, navy, margin-bottom 1rem.
9. Add `.pricing-summary`: `.card` base class, padding 1.5rem, background #F5F7FB, border 1px solid #E2E8F0, border-radius 12px, margin-top 2rem (on mobile).
10. Add `.summary-row`: display flex, justify-content space-between, padding 0.75rem 0, border-bottom 1px solid #E2E8F0 (last child no border).
11. Add `.summary-label`: color secondary text, font-weight 500.
12. Add `.summary-value`: color navy, font-weight 700.
13. Add `.summary-charge`: font-size 1.5rem, color primary blue, font-weight 700.
14. Media query: on < 768px, stack layout to single column, sticky positioning removed from summary.

**Verify:**
- Run dev server, navigate to `/book`.
- Form fields accept input, hub dropdown loads and displays correctly.
- Estimated charge updates as weight/service type changes.
- Booking API call works, tracking ID displays on success.
- Error message displays on failure.
- Responsive: mobile view stacks form and pricing vertically.

---

## 5. My Parcels Page and Parcel Card – MyParcelsPage.jsx, ParcelCard.jsx, and style.css

**What:** Redesign the My Parcels page as a professional dashboard. Improve the ParcelCard component to display information in a clean horizontal layout (desktop) with proper status badges, service indicators, and action buttons positioned logically.

**Rationale:** Current parcel cards are vertical and information-dense. A horizontal layout with visual status indicators and proper grouping makes scanning easier and matches professional dashboard patterns.

**Files to modify:**
- `frontend/src/pages/MyParcelsPage.jsx`
- `frontend/src/components/ParcelCard.jsx`
- `frontend/src/style.css` (add .parcels-*, .parcel-card-*, .badge-*, etc.)

**MyParcelsPage.jsx changes:**
1. Remove all inline styles.
2. Update JSX structure:
   - Wrap in `.parcels-container`.
   - Add `.section-heading` h1: "My Parcels".
   - Add `.section-description` p: "Track and manage all your shipments in one place."
   - Add a `.parcels-filter-row` div:
     - Label with `.filter-label`: "Filter by status".
     - Select dropdown with `.select-field` class.
     - Status options: "All", "booked", "in-transit", "out-for-delivery", "delivered", "cancelled".
   - Loading state: `.loading-state` class (centered, spinner-like appearance or just text).
   - Error state: `.error-message` class.
   - Parcels list: `.parcels-list` div (flex column, gap).
   - Empty state: `.empty-state` div with helpful message.
   - Parcel items rendered with ParcelCard component (no changes to prop structure).
3. Keep all logic (useState, useEffect, fetch, cancel, filter) exactly as is.

**ParcelCard.jsx changes:**
1. Remove all inline styles.
2. Update JSX structure to horizontal layout:
   - Wrap in `.parcel-card` div (replaces `.parcel` class).
   - Create three sections with flex layout:
     - `.parcel-section-left`: tracking ID, destination, service type.
     - `.parcel-section-middle`: weight, status badge, charge.
     - `.parcel-section-right`: EXPRESS badge (if applicable), Cancel button.
   - Tracking ID: `.parcel-tracking-id` class (large, bold, navy).
   - Destination: `.parcel-destination` class.
   - Service type: `.parcel-service` class (small text).
   - Weight: `.parcel-weight` class.
   - Status badge: use `.badge` + `.badge-{status}` classes (e.g., `.badge.badge-booked`).
   - EXPRESS badge: `.express-badge` class (orange/amber styling, only if serviceType === 'express').
   - Charge: `.parcel-charge` class (font-weight 700, blue).
   - Cancel button: `.button-danger-sm` class (only if status === 'booked'), positioned in right section.
3. Keep all props and callback logic exactly as is (onCancel function).

**style.css changes:**
1. Add `.parcels-container`: max-width 1200px, margin auto, padding responsive.
2. Add `.parcels-filter-row`: display flex, gap 1rem, align-items center, margin-bottom 2rem, responsive.
3. Add `.filter-label`: font-size 0.9rem, font-weight 600, color primary text.
4. Add `.parcels-list`: display flex, flex-direction column, gap 1rem.
5. Add `.loading-state`: text-align center, padding 2rem, color secondary text, font-size 0.95rem.
6. Add `.empty-state`: text-align center, padding 2rem, color secondary text, font-size 0.95rem.
7. Remove old `.parcel` class (replaced by `.parcel-card`).
8. Add `.parcel-card`: display flex, gap 1.5rem, padding 1.5rem, background white, border 1px solid #E2E8F0, border-radius 12px, box-shadow 0 2px 8px rgba(20, 38, 74, 0.08), align-items center, responsive stack on mobile.
9. Add `.parcel-section-left`: flex 1, min-width 150px, display flex, flex-direction column, gap 0.5rem.
10. Add `.parcel-section-middle`: flex 1, min-width 150px, display flex, flex-direction column, gap 0.5rem, align-items flex-start.
11. Add `.parcel-section-right`: flex 0 0 auto, display flex, flex-direction column, gap 0.75rem, align-items flex-end.
12. Add `.parcel-tracking-id`: font-size 1rem, font-weight 700, color navy, font-family monospace.
13. Add `.parcel-destination`: font-size 0.9rem, color primary text, font-weight 500.
14. Add `.parcel-service`: font-size 0.85rem, color secondary text, text-transform capitalize.
15. Add `.parcel-weight`: font-size 0.9rem, color secondary text.
16. Add `.parcel-charge`: font-size 1.1rem, font-weight 700, color primary blue.
17. Update `.status` class: use `.badge` base class, inline-block, padding 0.4rem 0.8rem, border-radius 999px, font-size 0.8rem, font-weight 700.
18. Add `.badge-booked`: background #EFF6FF, color #2563EB.
19. Add `.badge-in-transit`: background #FFEDD5, color #C2410C.
20. Add `.badge-out-for-delivery`: background #F3E8FF, color #7E22CE.
21. Add `.badge-delivered`: background #DCFCE7, color #15803D.
22. Add `.badge-cancelled`: background #E5E7EB, color #64748B.
23. Add `.express-badge`: display inline-block, background #FEF3C7, color #B45309, padding 0.25rem 0.6rem, border-radius 4px, font-size 0.75rem, font-weight 800, margin-left 0.5rem.
24. Add `.button-danger-sm`: background #DC2626, white text, border 0, padding 0.5rem 1rem, border-radius 6px, cursor pointer, font-size 0.85rem, font-weight 600, hover opacity/shadow, transition.
25. Media query: on < 768px, `.parcel-card` stacks sections vertically, flex-direction column.

**Verify:**
- Run dev server, navigate to `/my-parcels`.
- Parcels load from API and display in horizontal cards.
- Filter dropdown changes displayed parcels by status.
- Status badges show correct colours per status.
- EXPRESS badge displays only for express parcels.
- Cancel button appears only for "booked" parcels and works.
- Loading and error states display correctly.
- Responsive: mobile view stacks card sections vertically.

---

## 6. Agent Panel – AgentPanel.jsx and style.css

**What:** Improve the Agent Panel page to match the redesigned styling. Add professional heading, description, and consistent card styling.

**Rationale:** Agent Panel is minimal but should feel consistent with the rest of the application.

**Files to modify:**
- `frontend/src/pages/AgentPanel.jsx`
- `frontend/src/style.css` (add .agent-panel-* classes if needed)

**AgentPanel.jsx changes:**
1. Remove inline styles (there are none currently, so ensure structure is clean).
2. Update JSX structure:
   - Wrap in `.agent-panel-container` div.
   - Add `.section-heading` h1: "Agent Panel".
   - Add `.section-description` p: "View and manage delivery status updates here."
   - Create a `.agent-panel-content` div:
     - Add a placeholder card with `.card` class and `.agent-panel-card` class.
     - Heading: "Status Updates" with `.card-heading` class.
     - Paragraph: "No status updates at this time." or similar.
   - Ensure structure is semantic (section, article tags where appropriate).
3. Keep existing minimal structure; just apply CSS classes.

**style.css changes:**
1. Add `.agent-panel-container`: max-width 1000px, margin auto, padding responsive.
2. Add `.agent-panel-content`: margin-top 2rem.
3. Add `.agent-panel-card`: `.card` base class, padding 1.5rem, background white, border 1px solid #E2E8F0, border-radius 12px, box-shadow subtle.
4. Add `.card-heading`: font-size 1.1rem, font-weight 700, navy, margin-bottom 1rem.

**Verify:**
- Run dev server, navigate to `/agent` (must be logged in as agent).
- Page displays with proper heading, description, and card styling.
- Styling is consistent with other pages.

---

## 7. Responsive Design and Mobile Optimization – style.css

**What:** Ensure all pages are responsive and usable on mobile (< 480px), tablet (480px–768px), and desktop (> 768px). Add media queries and responsive utilities.

**Rationale:** Modern SaaS applications must work on all screen sizes.

**Files to modify:**
- `frontend/src/style.css`

**Changes:**
1. Add mobile-first base styles (assume mobile first, then enhance for larger screens).
2. Add `@media (min-width: 768px)` for tablet and up.
3. Add `@media (min-width: 1024px)` for large desktop.
4. Add `@media (max-width: 480px)` for small mobile if needed.
5. Responsive utilities:
   - `.hidden-mobile`: display none on < 768px.
   - `.hidden-desktop`: display none on > 768px.
   - `.flex-wrap-mobile`: flex-wrap on < 768px.
   - `.stack-mobile`: flex-direction column on < 768px.
6. Ensure form fields, buttons, inputs are full-width or flexible on mobile.
7. Ensure card padding, margins, gaps are proportional on mobile.
8. Test navbar, login form, booking form, parcel cards, and all pages at multiple breakpoints.

**Verify:**
- Resize browser to 480px, 768px, 1024px widths and verify layout adapts.
- Run dev server on mobile device or mobile simulator and verify functionality.
- Ensure no horizontal scrolling on mobile.

---

## 8. Global Improvements and Consistency – style.css

**What:** Add global improvements across typography, shadows, transitions, focus states, and form validation states.

**Rationale:** A cohesive design system makes the application feel professional and trustworthy.

**Files to modify:**
- `frontend/src/style.css`

**Changes:**
1. Typography:
   - Update base `font-family` to include fallbacks: 'Segoe UI', 'Roboto', sans-serif.
   - Add `font-size` base: 16px.
   - Update h1: font-size 2rem, font-weight 700, line-height 1.2.
   - Update h2: font-size 1.5rem, font-weight 700, line-height 1.3.
   - Update h3: font-size 1.25rem, font-weight 600, line-height 1.3.
   - Update p: font-size 0.95rem, line-height 1.6, color secondary text.
2. Shadows (consistent depth):
   - `--shadow-sm`: 0 2px 4px rgba(20, 38, 74, 0.05).
   - `--shadow-md`: 0 4px 12px rgba(20, 38, 74, 0.08).
   - `--shadow-lg`: 0 8px 24px rgba(20, 38, 74, 0.12).
3. Transitions: use `transition: all 200ms ease` for buttons, links, inputs.
4. Focus states: `:focus` and `:focus-visible` on inputs and buttons with blue outline, 2px solid #2563EB.
5. Hover states: buttons and links with opacity or background changes.
6. Disabled states: buttons with opacity 0.6, cursor not-allowed.
7. Input validation (optional, if time permits):
   - `.input-error`: border color #DC2626, background #FEF2F2.
   - `.input-success`: border color #16A34A, background #F0FDF4.

**Verify:**
- Run dev server and visually verify typography hierarchy.
- Test focus states on inputs and buttons (tab through form).
- Test hover states on buttons and links.
- Test disabled button state.

---

## 9. Build and Verification – All Pages

**What:** Run build command and test all functionality across pages.

**Rationale:** Ensure no errors, all pages load, all functionality works.

**Files affected:** All frontend files.

**Steps:**
1. Run `npm run build` in frontend directory → ensure no errors.
2. Run `npm run dev` in frontend directory → dev server starts.
3. Navigate to `http://localhost:5173` (or configured port).
4. Test all routes:
   - `/`: Login page → test login, registration, error handling.
   - `/book`: Book Parcel → test form submission, pricing calculation, tracking ID display.
   - `/my-parcels`: My Parcels → test parcel loading, filtering, cancel, responsive layout.
   - `/agent`: Agent Panel → test access (must be logged in as agent).
5. Test responsive: resize browser to 480px, 768px, 1024px and verify layouts.
6. Test authentication: log out, verify redirect to login.
7. Verify localStorage persistence: refresh page, confirm session is restored.
8. Verify no console errors.

**Verify:**
- `npm run build` completes successfully with no errors.
- Dev server starts without errors.
- All pages load and display correctly.
- All functionality works as expected (login, booking, filtering, cancellation).
- No broken links or missing styles.
- Responsive layouts work correctly.

---

## Implementation Order and Dependencies

1. **style.css** (global CSS system) — Foundation; must be done first.
2. **NavBar.jsx** (navbar redesign) — Uses global CSS; impacts all pages.
3. **LoginPage.jsx** (login/registration redesign) — Uses global CSS; independent page.
4. **BookParcelPage.jsx** (booking form redesign) — Uses global CSS; independent page.
5. **ParcelCard.jsx** + **MyParcelsPage.jsx** (parcels dashboard redesign) — Uses global CSS; independent page.
6. **AgentPanel.jsx** (agent panel polish) — Uses global CSS; independent page.
7. **Build and verification** — Final step; tests all integration.

Each file build/change leaves the app in a buildable state.

---

## Key Preservation Rules (Verified)

- ✓ React + Vite architecture unchanged.
- ✓ React Router configuration unchanged.
- ✓ AuthContext and authentication state unchanged.
- ✓ JWT token handling unchanged.
- ✓ localStorage persistence unchanged.
- ✓ Protected routes unchanged.
- ✓ Role-based Agent Panel access unchanged.
- ✓ React.lazy and Suspense unchanged.
- ✓ Existing API integration unchanged.
- ✓ VITE_API_URL unchanged.
- ✓ Parcel booking, history, cancellation APIs unchanged.
- ✓ Status filtering logic unchanged.
- ✓ Server-generated tracking IDs unchanged.
- ✓ Live estimated charge calculation unchanged.
- ✓ Existing loading and error handling unchanged.
- ✓ ParcelCard reusable and presentational (props structure unchanged).
- ✓ No dependency additions.

---

## Notes for Implementer

1. **No breaking changes:** Every logic element, API call, state hook, and callback must remain exactly as written.
2. **Semantic HTML:** Use `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>` tags where appropriate.
3. **Accessibility:** Ensure all form labels are properly associated with inputs, error messages have `role="alert"`, status messages have `role="status"`.
4. **Colour contrast:** Verify WCAG AA contrast ratios between text and background.
5. **CSS organization:** Keep CSS in a logical order: custom properties → base styles → utility classes → component styles → responsive queries.
6. **Testing:** After each file change, verify the build passes and the page loads correctly.
7. **Git commits:** Commit after each major section (e.g., "refactor: style.css global system", "refactor: NavBar component redesign", etc.).

