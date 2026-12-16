---
name: unslop
description: Audit and refine AI-looking product interfaces into deliberate, product-specific design. Use for the AI بالعربي studio UI, dashboards, controls and landing pages.
license: CC-BY-4.0
metadata:
  author: Damir Sokolovsky
  source: https://github.com/heydamir/unslop
---

# Unslop — UI craft pass

Adapted from **Unslop by Damir Sokolovsky**. Original project and method: https://github.com/heydamir/unslop. Licensed CC BY 4.0; retain this attribution in any copy or adaptation.

## Purpose and boundary

This skill is for interface design: the studio dashboard, forms, navigation, cards, typography, spacing, color, icons, visual details and motion. It is not a video-generation model, voice engine, script rewriter or video editor. Use the separate `ai-arabi-human-craft` skill for the actual video.

## Rules

1. Inspect the real rendered screen when possible; do not judge only from source code.
2. Audit before editing. Identify concrete issues and classify the screen as heavy, light or no slop.
3. Preserve useful product behavior, content, brand assets and navigation. Never redesign a good screen just to make it different.
4. Set a product-specific direction before changing styles:
   - Product: what this screen does and for whom.
   - Character: two or three specific traits, not generic words such as modern or premium.
   - World: the materials, environment or visual context that fits this product.
   - Moments: one or two places where rich visual detail belongs.
   - Signature: one repeatable detail that belongs to this product.
5. Fix in this order: spacing, color, icons, copy, typography, layout, details, visuals, motion.
6. Keep the interface calm and readable. Use a restrained palette, consistent spacing, purposeful iconography and clear hierarchy. Avoid default AI-dashboard clichés: gratuitous gradients, glowing borders, random emoji labels, oversized all-caps labels, decorative blobs, needless pulsing and inconsistent spacing.
7. For Arabic screens, preserve RTL direction, correct punctuation and shaping, readable Arabic type, sensible line lengths and keyboard/focus behavior.
8. Motion must explain state or hierarchy; respect reduced-motion preferences and never animate every element.
9. Verify responsive layouts, focus states, contrast, empty/loading/error states and real data behavior after changes.
10. Report what was changed and what was deliberately left untouched.

## Stop conditions

- If the screen has no meaningful issues, say so and suggest at most three precise refinements; do not apply them without approval.
- If the design direction is materially uncertain, present the audit and direction first and wait.
- Never fabricate product data, user activity, testimonials or screenshots.
