# Motion plan

Selected sequence: emil-design-eng → ask-emil → animate + choreograph; then find-animation-opportunities on the real layout and review-animations before publication. Native CSS and IntersectionObserver are sufficient; no 3D/video evidenced by the static reference.

## Choreography timeline

| Element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| Hero title/copy/CTA group | Lead | 0ms | 420ms | opacity and 8px rise | One container, no child stagger |
| Stock portrait | Support | 70ms | 500ms | 12px rise; photograph visible from first paint | Overlaps the title; photographic subject settles without delaying media visibility |
| Verified proof group | Support | 120ms | 320ms | opacity and 6px rise | One container; no stacked child entrances |
| Experience image | Support | first viewport entry | 240ms | opacity and 8px rise | Once; text remains static |
| Service/contact links | Feedback | pointer hover / press | 220ms / 160ms | color and 2px arrow travel / scale .97 | Independent of entrance |
| FAQ | State indication | native details toggle | instant | native disclosure | No delayed keyboard action |

## Static elements and access

Navigation, prices (omitted), review text, aggregate numbers, opening hours and booking steps remain static for reading. No loops, auto-advancing reviews, parallax or video. All links are immediately usable; content remains visible if JS is unavailable. Reduced motion removes movement, delay and entrance animation, with static final content. Hover transforms apply only to fine pointers with real hover.

## Feel check

Inspect the first 600ms to ensure type leads and the portrait/proof read as one composition; scroll to the experience image once, then back, and confirm the entrance does not replay. Rapid FAQ and keyboard navigation must remain immediate.
