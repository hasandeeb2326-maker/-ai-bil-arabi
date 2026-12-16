# AI بالعربي — Video Engine

مشروع إنتاج محلي لفيديوهات الشرح العمودية. محرّك الموشن الأساسي هو **HyperFrames**، مع **FFmpeg** للمونتاج النهائي و**faster-whisper** لتفريغ الصوت وتوقيت الترجمة العربية.

## لماذا هذا الاختيار؟

- HyperFrames يكتب المشاهد بـ HTML/CSS/GSAP ويخرج MP4 محلياً. رخصته Apache 2.0 ولا يفرض رسماً على كل عملية رندر.
- FFmpeg هو طبقة الدمج والتحويل والصوت والفحص.
- faster-whisper يوفّر تشغيل Whisper محلياً بكفاءة أعلى واستهلاك ذاكرة أقل في اختبارات المشروع المنشورة؛ نراجع دقة العربية يدوياً دائماً.
- Remotion يبقى خياراً ثانوياً لمشاهد React عند الحاجة، وليس محركنا الأساسي.
- yt-dlp أداة اختيارية فقط لإحضار مادة يملكها صاحب القناة أو عنده ترخيص/إذن لاستخدامها.

## المتطلبات

- Node.js **22.19 أو أحدث**.
- FFmpeg وffprobe مثبتان على الجهاز.
- Python 3.9 أو أحدث عند استخدام faster-whisper.

تحقق من الأدوات:

```bash
node --version
ffmpeg -version
ffprobe -version
python --version
```

## تثبيت مهارات Claude Code الرسمية للفيديو

من جذر المستودع افتح PowerShell على Windows وشغّل:

```powershell
./scripts/install-hyperframes-skills.ps1
```

أو على macOS/Linux:

```bash
bash scripts/install-hyperframes-skills.sh
```

في شاشة التثبيت:
1. اختر **Claude Code** كالمساعد.
2. اختر **Core Skills**.

المجموعة الأساسية الرسمية تتضمن:
- `/hyperframes` — بناء الفيديو والمشاهد والأنيميشن.
- `/hyperframes-cli` — فحص المشروع والمعاينة والرندر.
- `/media-use` — الصور والصوت والفيديو والترجمة والوسائط.

بعد التثبيت، أغلق Claude Code وافتحه مجدداً من مجلد المستودع، ثم اطلب منه استخدام `/hyperframes`.

فحوصات التثبيت (من مجلد `video-production/`):
```bash
npm run skills:check
npm run doctor
```

مهارات إضافية اختيارية، عند الحاجة فقط:
```bash
npx hyperframes skills update style-sampling
npx hyperframes skills update reverse-any-video
npx hyperframes skills update slideshow
```

المصدر الرسمي: https://github.com/heygen-com/hyperframes/blob/main/docs/guides/skills.mdx

التثبيت يضيف تعليمات المهارات إلى Claude Code؛ لا يعني أن FFmpeg أو Chrome أو بقية متطلبات الرندر مثبتة تلقائياً. سكربت التثبيت يفحص المتطلبات ويعرض النواقص. لا يستخدم Cloud Render أو توليداً مدفوعاً ولا ينشر أي فيديو.

## تشغيل المشروع

```bash
npm run dev
npm run check
npm run render
```

الرندر محلي فقط. لا تستخدم HyperFrames Cloud Render أو أي ميزة توليد مدفوعة ضمن الميزانية المجانية.

## التفريغ والترجمة العربية

تثبيت محرك التفريغ المحلي:

```bash
python -m pip install -r requirements-whisper.txt
```

إنشاء ملف SRT:

```bash
python transcribe_arabic.py narration.wav --language ar --model large-v3
```

النموذج الكبير قد يحتاج مساحة وذاكرة ووقتاً أكثر عند أول تشغيل لأنه ينزّل أوزان النموذج. يمكن استخدام `small` عند محدودية الجهاز، ثم تدقيق النص يدوياً.

## معيار الحلقات

- 9:16، ‏1080×1920، 24 أو 30fps.
- تعليق عربي واضح، كابشن RTL صحيح، وموسيقى منخفضة ومؤثرات خفيفة.
- 6–10 مشاهد أصلية مرتبطة بالشرح، لا تكرار مشاهد عامة.
- افتتاحية تشد الانتباه، معلومة عملية، CTA مفيد، ورابط مورد جاهز قبل الوعد به.
- فحص `check`، معاينة الإطارات، مراجعة الصوت والترجمة، ثم ffprobe وفك ترميز كامل.
- لا نشر أو جدولة تلقائية من هذا المشروع.

## حقوق استخدام المواد

استخدم مواد أصلية أو مملوكة أو عامة الملكية أو مرخصة للاستخدام المطلوب. yt-dlp اختياري ولا يعني أن أي فيديو على الإنترنت مسموح بإعادة استخدامه.

## الأدوات الاختيارية

**yt-dlp** لاستيراد ملف تملك حقوقه أو لديك إذن واضح باستخدامه فقط:

```bash
python -m pip install yt-dlp
yt-dlp --version
```

لا يعني توفر أداة التنزيل أن أي فيديو منشور على الإنترنت مسموح إعادة استخدامه. سجّل مصدر كل مادة وترخيصها.

**Remotion** ليس مطلوباً للمسار الأساسي. نستعمله فقط عندما نحتاج مشهداً React محدداً. مهاراته الرسمية اختيارية:

```bash
npx skills add remotion-dev/skills
```

راجع شروط الترخيص الحالية قبل إدخاله في مشروع تجاري أو مشاركته ضمن فريق أكبر. إذا لم نحتج React، نبقى على HyperFrames لتجنب تكرار الأدوات.

**FFmpeg وffprobe** أدوات نظام وليست خدمة مدفوعة أو API؛ يجب أن يكونا مثبتين ومتاحين في PATH قبل الرندر.


## Advanced Claude video-production skills

The project-local `.claude/skills/` now includes eight specialist skills from the MIT-licensed `qiyascc/ai-skills` repository: motion story direction, reference reverse engineering, motion rendering, sound design, Reels editing, music supervision, retention analysis and autonomous render QA. See [the skill index](../.claude/skills/PROFESSIONAL-VIDEO-SKILLS.md).

### Sound design in EP02

The cloud workflow generates original UI sound effects with the project's `motion-sound-design/scripts/sfx.py`, based on a timed cue sheet at `episodes/EP02/audio/cues.json`. The resulting `audio/sfx.wav` is a separate audio layer under the voice track. It does not download external SFX or use a paid sound API. Music stays optional until a current licence is verified.

`scripts/generate_ep02_sfx.py` runs this pipeline automatically in GitHub Actions. The helper requires Python `numpy` and `scipy`, plus FFmpeg.
