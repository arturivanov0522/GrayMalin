# Gray Malin Shopify Theme - AI Coding Agent Instructions

## Project Overview

This is a **Shopify theme** for Gray Malin, an art photography e-commerce store specializing in framed prints with complex product variants. The codebase uses **Shopify Liquid templating**, **vanilla JavaScript with Web Components**, **jQuery for legacy components**, and **Slick/Flickity carousels**.

**Key characteristics:**

- Custom variant selection UI with extensive product options (Frame Style, Frame Color, Print Size, Anti-Glare)
- Heavy reliance on product metafields for dynamic content (lead times, edition types, frame assets)
- Dual JavaScript architecture: modern Web Components (`global.js`) + legacy jQuery (`custom.js`, `theme.js`)
- Complex variant logic handling "No Frame" (Print Only) vs framed products
- Image gallery management with dynamic filtering based on Mini vs standard frame selections

## Architecture & File Structure

### Core Directories

```
assets/          - JavaScript, CSS, images (all compiled/static assets)
config/          - Theme settings JSON schemas
layout/          - Base theme.liquid wrapper
locales/         - i18n translation files
sections/        - Reusable page sections (Schema + Liquid)
snippets/        - Reusable template partials
templates/       - Page templates (product, collection, etc.)
```

### Critical JavaScript Files

- `assets/global.js` - Modern implementation with VariantSelects Web Component
- `assets/global.matthew.js` - Extended/custom variant handling (ProductVariants component)
- `assets/custom.js` - jQuery-based carousel initializations, UI interactions
- `assets/theme.js` - Legacy Shopify theme framework code
- `assets/custom-variants.js` - Additional variant selection logic
- `assets/product-form.js`, `assets/product-info.js` - Product page behaviors

**Web Components Pattern:**
Custom elements extend `HTMLElement` and are registered via `customElements.define()`. Key components:

- `VariantSelects` / `ProductVariants` - Product variant selection
- `SliderComponent` - Base carousel functionality
- `MenuDrawer`, `ModalDialog` - UI components
- `CartItems` - Shopping cart management

### Liquid Template Organization

**Product variant snippets** (these differ by context):

- `product-variant-extended.liquid` - Main PDP variant selector
- `product-variant-extended-cart.liquid` - Cart drawer variant selector
- `product-options-extended.liquid` - Individual option rendering (Print Size, Frame Color, etc.)
- `product-options-extended-cart.liquid` - Cart drawer option rendering

**Critical sections:**

- `sections/main-product.liquid` - Primary product page
- `sections/product-framing.liquid` - Framing-specific product layout
- `sections/header-group.json` - Header configuration
- `sections/footer-group.json` - Footer configuration

## Product Variant Logic

### The "Anti-Glare" Pattern

Anti-Glare is a **modifier option**, not a standalone variant. The system:

1. Stores both "White" and "White Anti-Glare" as separate variants
2. Shows only the base color swatch ("White") in the UI
3. Uses a checkbox to toggle between base/anti-glare variants
4. JavaScript synchronizes the hidden anti-glare radio input with the visible checkbox

**Key code locations:**

- `snippets/product-options-extended.liquid` - Anti-glare checkbox rendering (~line 282)
- `assets/global.js` - `onVariantChange()` keeps checkbox synced with variant state
- Lookup pattern: Find non-AG variant matching option1/option3, then find AG sibling

### Frame Type Variants

**Three frame types exist:**

1. **Premium Archival** (standard framed prints)
2. **Shadow Box** (deep frame with special colors: Blue, Natural)
3. **No Frame** (Print Only - paper size displayed instead of frame dimensions)

**Business rules:**

- Mini frame ONLY available in White/Black colors
- Shadow Box restricts to specific colors and disables Anti-Glare
- "No Frame" displays print dimensions instead of frame dimensions
- When switching from Mini to non-Mini, auto-select Small size

**Key implementation:**

- `assets/global.js` - `updateSizeOptions()` manages size availability based on frame
- `assets/global.js` - `onUpdateGallery()` filters Slick carousel slides for Mini vs standard
- Frame asset URLs stored in `data-url` attributes, dynamically swapped on color/frame changes

### Lead Time Messaging

Lead times are configured in **theme settings** (`window.themeSettings.productLeadTimes`) using format:

```
[Product Type][Print Size]:Ships within message
```

Example: `[Prints][Large]:2-3 weeks`

**Implementation:**

- `assets/global.js` - `handleLeadTimes()` parses settings and displays message
- Requires `product.type` and `data-print-size-index` to locate correct option
- Message injected before "Add to Cart" button with class `.product-form__lead-time-message`

## Carousel/Gallery System

### Dual Carousel Library Usage

**Slick Slider** (jQuery-based):

- Product main gallery (`.main-product-gallery`)
- Product thumbnails (`.main-thubnails`)
- Cart drawer collections (`.cart-drawer-collection-slider`)

**Flickity**:

- Collection carousels (`.cb-on-sale-slider`)
- Two-column callouts (`.cb-two-column-callout-slider`)

**PhotoSwipe**:

- Lightbox zoom functionality
- Initialized in `sections/main-product.liquid`

### Mini Frame Gallery Filtering

**Problem:** Mini frames show different composite images than standard frames.

**Solution:** Slick's `slickFilter()` API dynamically shows/hides slides:

```javascript
// Keep Mini slides if current variant is Mini
function keepMini(el) {
  return el.classList.contains("mini-composite") ||
         el.classList.contains("slide-main") || ...
}

// Keep non-Mini slides otherwise
function keepNonMini(el) {
  return !el.classList.contains("mini-composite") && ...
}
```

**Location:** `assets/global.js` - `onUpdateGallery()` method (~line 2034)

**Classes to apply:**

- `.mini-composite` - Images only shown for Mini variants
- `.slide-main` - Always shown regardless of variant

## Development Workflows

### Theme Deployment

This is a **Shopify theme**, not a standalone app. Changes are deployed via **Shopify CLI**.

**Development workflow:**

1. Local development with Shopify CLI `shopify theme dev`
2. Push to theme with `shopify theme push`
3. PR workflow: Issues trigger automatic branches (`feature-*`) via GitHub Actions

**Key workflow file:** `.github/workflows/auto-create-pr.yml`

**Common Shopify CLI commands:**

```bash
shopify theme dev              # Start local development server
shopify theme push             # Push local changes to theme
shopify theme pull             # Pull remote changes to local
shopify theme check            # Lint theme files
shopify theme package          # Create theme zip for upload
```

### Working with Liquid

**Metafield access patterns:**

```liquid
{{ product.metafields.custom.hide_mini_variants_from_d2c }}
{{ product.metafields.graymalin.preorder_amazon_link.value }}
{{ shop.metaobjects.frame_style[value_handle] }}
```

**Common Liquid variables:**

- `product.selected_or_first_available_variant` - Current/initial variant
- `product.options_with_values` - Array of option objects
- `section.id` - Unique section identifier for DOM IDs
- `settings.enable_frame_default_selected` - Theme setting toggle

### JavaScript Patterns

**Fetching variant HTML:**

```javascript
fetch(`${this.dataset.url}?variant=${variantId}&section_id=${sectionId}`)
  .then((response) => response.text())
  .then((responseText) => {
    const html = new DOMParser().parseFromString(responseText, "text/html");
    // Extract and replace specific DOM sections
  });
```

**Variant selection flow:**

1. User clicks option → `onVariantChange()` triggered
2. `setSelectedOptions()` → `setSelectedVariant()` updates `this.currentVariant`
3. `updateMedia()`, `updateVariantInput()`, `renderProductInfo()`
4. `handleLeadTimes()`, `onUpdateGallery()` update UI

**jQuery presence:** Despite modern Web Components, jQuery (`$`) is heavily used for:

- Slick/Flickity carousel APIs
- Legacy event handlers
- DOM manipulation in older code paths

## Common Patterns & Conventions

### Naming Conventions

**CSS classes:**

- `.product-form__*` - Product form elements
- `.option-*` - Variant option containers (`.option-framing`, `.option-print-size`)
- `.js-cb-*` - JavaScript hook classes (`.js-cb-framing-swatch-container`)
- `.custom-*` - Custom UI components (`.custom-select-dropdown`)

**Data attributes:**

- `data-section` - Section ID for scoping
- `data-url`, `data-url-ns` - Frame image URLs (with/without shadow)
- `data-value-handle`, `data-value-size` - Option metadata
- `data-print-size-index` - Index of Print Size option in variant options array

### Code Organization Anti-Patterns

**Large commented-out sections:** `assets/global.matthew.js` contains massive commented VariantSelects class (~2000 lines, lines 1125-3098). This appears to be legacy/backup code. **Do not uncomment without consulting project history.**

**Dual implementations:** Both `global.js` and `global.matthew.js` contain similar variant logic. `global.matthew.js` is the active, extended version. When editing variant behavior, check both files.

**Slick re-initialization:** Gallery DOM is frequently replaced via `renderProductInfo()` which requires unslicking, DOM swap, then re-slicking. Always check for `.slick-initialized` before calling `.slick()`.

## Testing & Debugging

### Comprehensive Testing Checklist

**⚠️ CRITICAL: No automated testing is currently in place. Manual testing is required for all changes.**

**Product Variant Testing Matrix:**
Test ALL combinations when modifying variant logic:

1. **Frame Style combinations:**

   - Premium Archival + all colors (White, Black, Blue, Natural) + all sizes
   - Shadow Box + restricted colors (Blue, Natural) + all sizes
   - Mini + restricted colors (White, Black) + Mini size ONLY
   - No Frame (Print Only) + all sizes

2. **Anti-Glare testing:**

   - Toggle Anti-Glare ON/OFF for each frame/color combination
   - Verify checkbox syncs with hidden radio input
   - Confirm Shadow Box DISABLES Anti-Glare option
   - Verify price updates correctly with Anti-Glare selection

3. **Size transitions:**

   - Mini → Small (should auto-select Small)
   - Small → Mini (should auto-select Mini if Mini available)
   - All size options → verify correct dimensions displayed
   - No Frame → verify print dimensions (not frame dimensions) shown

4. **Gallery filtering:**

   - Mini selected → only Mini composite images visible
   - Standard frame → standard images visible
   - Verify `.slide-main` images always visible
   - Test Slick slider navigation after filtering

5. **Lead time messaging:**

   - Verify correct lead time displays for each size
   - Test with different product types (Prints, Phone Cases, etc.)
   - Confirm message appears before "Add to Cart" button

6. **Cart drawer variant selector:**

   - Test all variant selections in cart drawer quickshop
   - Verify cart drawer carousel works correctly
   - Confirm variant changes update cart properly

7. **Performance checks:**

   - Monitor page load time (target: < 3s)
   - Check Lighthouse score (target: 90+ performance)
   - Verify lazy loading of images works
   - Test carousel initialization delay doesn't block interactions

8. **ADA Compliance checks:**
   - Keyboard navigation through all variant options
   - Screen reader announces variant selections
   - ARIA labels present on custom dropdowns
   - Focus management in modals and drawers
   - Color contrast ratios meet WCAG AA standards
   - All interactive elements have visible focus states

**Browser console globals:**

- `window.productJSON` - Current product data
- `window.themeSettings` - Theme-level configuration
- `window.Shopify` - Shopify API utilities

**Debug variant issues:**

1. Check `this.currentVariant` in VariantSelects/ProductVariants
2. Verify option index with `data-print-size-index` attribute
3. Inspect hidden variant input: `input[name="id"]` value
4. Check for Anti-Glare checkbox sync issues

**Common gotchas:**

- Mini variants require special gallery filtering - test Mini + color changes
- Anti-Glare must update both checkbox and hidden radio simultaneously
- Lead time messages depend on exact product type and size string matches
- Shadow Box + Anti-Glare = invalid combination (Anti-Glare should be disabled)

## Key Files to Reference

When working on:

- **Variant selection:** `assets/global.js` (VariantSelects), `snippets/product-variant-extended.liquid`
- **Option rendering:** `snippets/product-options-extended.liquid`
- **Product page:** `sections/main-product.liquid`
- **Cart drawer:** `snippets/product-variant-extended-cart.liquid`, `assets/cart.js`
- **Gallery/images:** `assets/custom.js` (carousel init), `assets/global.js` (onUpdateGallery)
- **Styling:** `assets/section-main-product.css`, `assets/custom.css`

## Schema-Based Sections

Shopify sections use `{% schema %}` JSON blocks for theme editor configuration. When editing sections, preserve schema structure. Settings are accessed via `section.settings.*` in Liquid.

## Performance & ADA Compliance

### Performance Requirements

**Critical for e-commerce conversions:** Faster load times = better conversion rates.

**Performance targets:**

- Page load time: < 3 seconds
- Lighthouse Performance score: 90+
- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.8s

**Optimization strategies:**

- **Lazy loading:** Images should use `loading="lazy"` attribute
- **Carousel initialization:** Delay Slick/Flickity init to prevent blocking (see `custom.js` setTimeout patterns)
- **Asset loading:** Use `defer` attribute on non-critical scripts (already implemented in `theme.liquid`)
- **Image optimization:** WebP format preferred for frame assets
- **CSS delivery:** Critical CSS inlined in `snippets/critical.liquid`
- **JavaScript splitting:** Avoid loading unnecessary carousel libraries on non-product pages

**Anti-patterns to avoid:**

- Synchronous script loading
- Large uncompressed images
- Multiple carousel re-initializations
- Blocking third-party scripts
- Inline styles (use CSS classes)

### ADA Compliance Requirements

**WCAG 2.1 Level AA compliance is mandatory for all features.**

**Accessibility checklist for all code changes:**

1. **Keyboard Navigation:**

   - All interactive elements accessible via Tab/Shift+Tab
   - Enter/Space activates buttons and links
   - Escape closes modals and dropdowns
   - Arrow keys navigate carousels when focused
   - Skip links present for main content

2. **Screen Reader Support:**

   - ARIA labels on all custom controls: `aria-label`, `aria-labelledby`
   - Live regions for dynamic content: `aria-live="polite"` or `aria-live="assertive"`
   - Role attributes on custom elements: `role="button"`, `role="dialog"`, etc.
   - State indicators: `aria-expanded`, `aria-selected`, `aria-checked`
   - Hidden decorative images: `alt=""` or `aria-hidden="true"`

3. **Visual Accessibility:**

   - Color contrast ratio minimum 4.5:1 for normal text, 3:1 for large text
   - Visible focus indicators on all interactive elements (`:focus` styles)
   - No information conveyed by color alone
   - Text remains readable when zoomed to 200%

4. **Form Accessibility:**

   - All form inputs have associated `<label>` elements
   - Error messages clearly associated with fields
   - Required fields indicated both visually and programmatically
   - Form validation accessible to screen readers

5. **Carousel/Slider Accessibility:**
   - Play/pause controls for auto-rotating content
   - Keyboard navigation (prev/next buttons accessible)
   - Current slide announced to screen readers
   - Proper ARIA roles: `role="region"`, `aria-roledescription="carousel"`

**Example accessible variant selector:**

```liquid
<input
  type="radio"
  id="variant-{{ variant.id }}"
  name="variant"
  aria-label="{{ variant.title }} - {{ variant.price | money }}"
  {% if variant.available == false %}
    disabled
    aria-disabled="true"
  {% endif %}
>
<label for="variant-{{ variant.id }}">
  {{ variant.title }}
  <span class="visually-hidden">Price: {{ variant.price | money }}</span>
</label>
```

**Testing ADA compliance:**

- Browser DevTools Lighthouse Accessibility audit
- Keyboard-only navigation testing
- Screen reader testing (NVDA on Windows, VoiceOver on Mac)
- Color contrast checker (browser extensions available)
- axe DevTools browser extension

## External Integrations

### Rebuy Integration (Upsells & Recommendations)

**Purpose:** Rebuy powers product recommendations, upsells, and cross-sells throughout the site.

**Key implementation files:**

- `snippets/rebuy-*.liquid` - Rebuy widget templates
- `assets/rebuy-customization.js` - Custom Rebuy behavior and slider initialization
- Custom template: `snippets/rebuy-custom-template.liquid` (~line 95 - variant selector)

**Rebuy widget locations:**

- Product page recommendations
- Cart drawer upsells (`.drawer__upsell-mian-content`)
- Post-purchase recommendations
- Collection page cross-sells

**Important patterns:**

- Rebuy uses Vue.js for reactive variant selection
- Custom variant selector mimics main PDP functionality
- Sliders initialized via `initSlider()` in rebuy-customization.js
- Cart drawer Rebuy content requires special carousel handling

**Customization points:**

```javascript
// Rebuy variant selection pattern
v-model="product.selected_variant_id"
v-on:change="selectVariant(product)"
```

**Integration notes:**

- Rebuy widgets load asynchronously - avoid race conditions with main JS
- Custom styling applied via `assets/custom.css`
- Test Rebuy recommendations after variant logic changes
- Verify cart drawer collection slider after Rebuy updates

### Other Integrations

- **Google Analytics** - Event tracking via `snippets/hso-hello-google-analytics-event.liquid`
- **PhotoSwipe** - Image lightbox library (CDN loaded in sections)
- **Handlebars.js** - Template rendering (CDN loaded in theme.liquid)
- **Google Tag Manager** - Configured in `layout/theme.liquid` (controlled by `settings.enable_tracking`)

---

**Remember:** This is a live e-commerce store. Test variant logic thoroughly across all frame/size/color combinations before deploying changes.
