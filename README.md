# AI بالعربي

موقع عربي لاكتشاف أدوات الذكاء الاصطناعي وقراءة الشروحات والمقالات.

## الموقع
- الصفحة الرئيسية: `index.html`
- صفحة المقالات: `article.html`
- صفحة موارد أدوات الذكاء الاصطناعي: `resources.html`
- لوحة المحتوى: `admin.html`
- الاستوديو الخاص لتوليد الفيديوهات: https://ai-bil-arabi-video-studio.onrender.com/

## محرك إنتاج الفيديوهات
تم تجهيز مجلد `video-production/` لإنتاج حلقات AI بالعربي محلياً باستخدام HyperFrames وFFmpeg وfaster-whisper:
- HyperFrames للموشن جرافيك العمودي HTML/CSS/GSAP.
- FFmpeg وffprobe للصوت والدمج والفحص.
- faster-whisper لتفريغ التعليق الصوتي وتوليد توقيتات SRT بالعربية.
- Remotion خيار ثانوي لمشاهد React فقط.
- yt-dlp أداة اختيارية للمواد التي يملك الفريق حق استخدامها فقط.

راجع [دليل محرك الفيديو](video-production/README.md)، و[دليل الأدوات والمهارات](docs/AI-TOOLS-AND-SKILLS.md)، و[دليل تثبيت مهارات Claude Code](docs/CLAUDE-CODE-SETUP.md)، و[تعليمات Claude Code](CLAUDE.md)، و[مهارة إنتاج الحلقة الكاملة](.claude/skills/ai-arabi-episode/SKILL.md).

### مهارات تصنيع الفيديو داخل Claude Code
- [منسّق إنتاج الحلقة الكاملة](.claude/skills/ai-arabi-episode/SKILL.md)
- [مهارات الموشن والشرح والفيديو](.claude/skills/README.md)
- [تركيبة استوديو إنتاج الفيديو الاحترافي](docs/VIDEO-FACTORY-ARCHITECTURE.md)
- [بحث ومقارنة مهارات Claude Code للفيديو](docs/CLAUDE-VIDEO-TOOLS-RESEARCH.md)
- [مثبّت HyperFrames لويندوز](scripts/install-hyperframes-skills.ps1)
- [مثبّت مهارات الفيديو الإضافية لويندوز](scripts/install-video-skills.ps1)
- [مثبّت HyperFrames لـ macOS/Linux](scripts/install-hyperframes-skills.sh)

### مهارات AI بالعربي
- [البحث والتحقق من المعلومات](.agents/skills/ai-arabi-research/SKILL.md)
- [كتابة السكريبت والستوري بورد](.agents/skills/ai-arabi-script-storyboard/SKILL.md)
- [تصميم الموشن جرافيك](.agents/skills/ai-arabi-motion-design/SKILL.md)
- [الصوت والترجمة العربية](.agents/skills/ai-arabi-arabic-audio/SKILL.md)
- [فحص جودة الفيديو](.agents/skills/ai-arabi-video-qa/SKILL.md)
- [Human Craft: إزالة النمط الآلي من السكريبت والصورة والصوت والمونتاج](.agents/skills/ai-arabi-human-craft/SKILL.md)
- [Unslop: تحسين واجهة الاستوديو](.claude/skills/unslop/SKILL.md)
- [روابط موارد التعليقات والردود](.agents/skills/ai-arabi-comment-resource/SKILL.md)

لا يوجد نشر تلقائي للفيديوهات. كل حلقة تمر بمراجعة قبل إضافتها إلى مكتبة الموسم.

## استوديو الفيديو الخاص
تمت إضافة خدمة مستقلة باسم **AI بالعربي — Private Video Studio**:
- توليد فيديو من النص عبر Kling 4.0.
- تحويل صورة JPG/PNG إلى فيديو.
- مدد من 3 إلى 30 ثانية بحسب إعدادات النموذج.
- دقة 720p أو 1080p، ومقاسات عمودي وأفقي ومربع وسينمائي في وضع النص.
- متابعة حالة التوليد ومعاينة الناتج وفتح رابط الفيديو.
- تسجيل دخول خاص بكلمة مرور مالك واحدة، ولا يوجد تسجيل عام.
- مفتاح مزود الفيديو يبقى في متغيرات بيئة الخادم ولا يصل إلى المتصفح.

### إعداد الخدمة
خدمة الخادم على Render في منطقة Frankfurt، وخطتها الحالية Free. عند عدم استخدامها قد تدخل في وضع السكون، فيستغرق أول فتح وقتاً أطول.

في Render → خدمة `ai-bil-arabi-video-studio` → Environment، يجب ضبط:
- `OWNER_PASSWORD`: كلمة مرور خاصة وقوية للمالك.
- `KLING_API_KEY`: مفتاح Kling API. لا تضعه في GitHub أو داخل ملفات المتصفح.
- `SESSION_SECRET`: سر عشوائي مستقل لتوقيع الجلسات (مستحسن).

لا تشارك مفاتيح API أو كلمات المرور في المحادثات أو ملفات المستودع. إعداد الحساب المدفوع وأي رصيد أو دفع لدى مزود الفيديو يجب أن يتولاه ولي الأمر/شخص بالغ مسؤول. تقدير الوحدات في الواجهة إرشادي وليس ضماناً للفوترة النهائية.

### تشغيل محلي
من مجلد `video-api`:
```bash
npm start
```
ثم افتح `http://localhost:3000`.

## الموقع والمقالات
الموقع يستخدم Supabase منفصلاً باسم **AI بالعربي**.
الجداول: `posts`, `categories`, `tools`, `site_admins`.
تفعيل RLS موجود على الجداول، والمحتوى المنشور فقط يظهر للزوار.
صور المقالات تحفظ في bucket باسم `article-images`.

## أمان وتكلفة
- المهارات المضافة هي تعليمات للمساعد وليست محركات توليد مستقلة.
- الأدوات المحلية قد تحتاج تثبيتاً وموارد جهاز وتنزيل نماذج.
- لا تستخدم أي API مدفوع أو رصيد أو خدمة سحابية مدفوعة دون موافقة صريحة.
- المفتاح الموجود في `config.js` هو Publishable key مخصص للواجهة الأمامية، وليس مفتاحاً سرياً. لا تضع أبداً service role key أو كلمات مرور أو مفاتيح مزود الفيديو داخل ملفات الموقع.


## AI بالعربي Studio

- Production dashboard: https://ai-bil-arabi.onrender.com/studio.html
- EP02 cloud render workflow: https://github.com/hasandeeb2326-maker/-ai-bil-arabi/actions/workflows/render-ep02.yml
- The existing Render static site auto-deploys from `main`. GitHub Actions runs the video render on a free standard runner for this public repository. The preview is published as a prerelease asset after a successful render.
