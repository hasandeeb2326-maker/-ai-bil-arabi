# EP02 — Storyboard / Motion Direction

**Master:** 1080×1920, 30fps, 65s target.  
**Look:** premium dark navy background, cyan/teal highlights, warm gold accents, clean 2D motion graphics. Avoid generic stock footage, fake 3D, clutter and tiny text.  
**Typography:** Noto Sans Arabic or another locally installed Arabic font with correct shaping.  
**Transitions:** motivated wipes, shape morphs, quick scale/fade; no random transition pack.  
**Captions:** Arabic RTL, 1–2 short lines, high contrast, safe margins.

| Time | Scene | Visual / animation | On-screen text |
|---|---|---|---|
| 00–06 | Hook | Large ChatGPT-style chat card appears, then camera pulls back to reveal a much larger AI universe diagram. A clear “not the whole thing” visual. | ChatGPT مش هو الذكاء الاصطناعي كله! |
| 06–16 | Definition | Three clean animated icons: language bubbles, image recognition frame, decision path. Each enters on narration beat. | الذكاء الاصطناعي = مجال واسع |
| 16–27 | City metaphor | Build a stylised 2D isometric-free city map from flat shapes; separate districts labelled صور، ترجمة، توصيات، كتابة. Keep it flat, not 3D. | تخيّلها مدينة كبيرة |
| 27–38 | ChatGPT | One distinct building/card inside the city lights up; chat bubbles type in, response appears. Use original generic UI, not copied product UI. | ChatGPT = مساعد محادثة |
| 38–49 | Comparison | Split-screen: umbrella/city on left, ChatGPT node on right; animate many AI nodes with only one ChatGPT label. | كل ChatGPT يعتمد على AI — مش العكس |
| 49–58 | Caution | Response card gets a subtle “تحقّق” stamp; two source cards appear beside it. Avoid alarming imagery. | راجع المعلومات المهمة |
| 58–65 | CTA / End card | Branded end card with logo asset, gentle motion, comment bubble with keyword only. Do not show a URL or imply a live link until the resource page is publicly verified. Social icons only if approved brand assets are in repo. | اكتب «أدوات» بالتعليقات |

## Animation implementation notes
- Animate each scene with a single clear visual idea. Keep the focal point in the central 70% of the frame.
- Use GSAP timelines with explicit start times and stable IDs; no animation that depends on external APIs.
- Use SVG/CSS shapes for diagrams so they stay crisp at 1080×1920.
- Use subtle parallax only between background and foreground layers; no excessive camera shake.
- Captions should follow narration timing, not appear as a full paragraph.
- Use sound effects sparingly: soft whoosh on major transitions, light UI tick on card reveals. Keep them below narration.
- Music is optional. Use only original or properly licensed music, and keep it quiet under speech.
- End card should hold long enough to read the CTA.

## QA checklist
- [ ] Every scene communicates one point without narration.
- [ ] Arabic text shapes correctly and reads right-to-left.
- [ ] No captions overlap the logo, CTA, or platform UI safe zones.
- [ ] No copyrighted logos or copied app screenshots used without permission.
- [ ] Voice remains clearly louder than music/effects.
- [ ] Preview reviewed at phone size.
- [ ] Render decoded fully and metadata checked.
