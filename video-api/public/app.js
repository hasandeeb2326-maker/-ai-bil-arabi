(() => {
  const $ = id => document.getElementById(id);
  const HISTORY_KEY = "ai-bil-arabi-project-history-v2";
  const state = { mode: "text", imageData: "", taskId: "", pollTimer: null, busy: false, history: [] };
  const loginView = $("loginView");
  const studioView = $("studioView");

  async function api(url, options = {}) {
    const response = await fetch(url, {
      credentials: "same-origin",
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    let data = {};
    try { data = await response.json(); } catch {}
    if (!response.ok) throw new Error(data.error || "تعذر إكمال الطلب.");
    return data;
  }

  function setMessage(id, message, good = false) {
    const el = $(id);
    if (!el) return;
    el.textContent = message || "";
    el.style.color = good ? "#9cddbd" : "";
  }

  function stopPolling() {
    if (state.pollTimer) clearInterval(state.pollTimer);
    state.pollTimer = null;
  }

  function showStudio() {
    loginView.hidden = true;
    studioView.hidden = false;
    $("logoutBtn").hidden = false;
    refreshProviderStatus();
  }

  function showLogin(message = "") {
    loginView.hidden = false;
    studioView.hidden = true;
    $("logoutBtn").hidden = true;
    setMessage("loginMessage", message);
  }

  async function refreshProviderStatus() {
    try {
      const status = await api("/api/health");
      $("providerNotice").hidden = Boolean(status.providerConfigured);
      $("generateBtn").disabled = !status.providerConfigured || state.busy;
      if (!status.providerConfigured) {
        setMessage("generatorMessage", "محرك Kling لم يُربط بعد. أضف مفتاح API في إعدادات الخادم حتى يتفعّل التوليد.");
      }
    } catch {
      $("generateBtn").disabled = true;
      setMessage("generatorMessage", "تعذّر التحقق من حالة محرك الفيديو. حدّث الصفحة وحاول مجدداً.");
    }
  }

  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      state.history = Array.isArray(parsed) ? parsed.filter(item => item && typeof item.id === "string").slice(0, 10) : [];
    } catch {
      state.history = [];
    }
    renderHistory();
  }

  function saveHistory(taskId, prompt) {
    const title = String(prompt || "مشروع فيديو").trim().replace(/\s+/g, " ").slice(0, 64) || "مشروع فيديو";
    state.history = [{ id: taskId, title, createdAt: Date.now() }, ...state.history.filter(item => item.id !== taskId)].slice(0, 10);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history)); } catch {}
    renderHistory();
  }

  function renderHistory() {
    const host = $("projectHistory");
    if (!host) return;
    host.textContent = "";
    if (!state.history.length) {
      const empty = document.createElement("p");
      empty.className = "history-empty";
      empty.textContent = "ستظهر المشاريع التي تبدأها من هذا الجهاز هنا.";
      host.appendChild(empty);
      return;
    }
    state.history.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "history-item";
      button.setAttribute("aria-label", "فتح المشروع " + item.title);
      const title = document.createElement("span");
      title.className = "history-title";
      title.textContent = item.title;
      const meta = document.createElement("small");
      meta.textContent = new Date(item.createdAt || Date.now()).toLocaleDateString("ar-LB") + " · " + item.id.slice(0, 10);
      button.append(title, meta);
      button.addEventListener("click", () => openProject(item.id));
      host.appendChild(button);
    });
  }

  async function openProject(taskId) {
    stopPolling();
    state.taskId = taskId;
    localStorage.setItem("ai-bil-arabi-last-task", taskId);
    $("emptyResult").hidden = true;
    $("taskResult").hidden = false;
    $("taskIdLabel").textContent = "مهمة محفوظة · " + taskId;
    setTaskStatus("submitted", "جارٍ استرجاع حالة هذه المهمة...");
    await refreshTask();
  }

  async function checkSession() {
    try {
      const data = await api("/api/auth/me");
      if (data.authenticated) {
        showStudio();
        loadHistory();
        loadSocialLinks();
        const saved = state.history[0] && state.history[0].id;
        const fallback = localStorage.getItem("ai-bil-arabi-last-task");
        if (saved || fallback) await openProject(saved || fallback);
      } else showLogin();
    } catch {
      showLogin();
    }
  }

  $("loginForm").addEventListener("submit", async event => {
    event.preventDefault();
    const button = event.submitter;
    if (button) button.disabled = true;
    setMessage("loginMessage", "جارٍ التحقق...");
    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ password: $("passwordInput").value })
      });
      $("passwordInput").value = "";
      setMessage("loginMessage", "");
      showStudio();
      loadHistory();
      loadSocialLinks();
      if (state.history[0]) await openProject(state.history[0].id);
    } catch (error) {
      setMessage("loginMessage", error.message);
    } finally {
      if (button) button.disabled = false;
    }
  });

  $("togglePassword").addEventListener("click", () => {
    const input = $("passwordInput");
    input.type = input.type === "password" ? "text" : "password";
  });

  $("logoutBtn").addEventListener("click", async () => {
    try { await api("/api/auth/logout", { method: "POST", body: "{}" }); } catch {}
    stopPolling();
    state.taskId = "";
    showLogin("تم تسجيل الخروج.");
  });


  const SOCIAL_KEY = "ai-bil-arabi-social-links-v1";
  function loadSocialLinks() {
    try {
      const saved = JSON.parse(localStorage.getItem(SOCIAL_KEY) || "{}");
      $("instagramUrl").value = saved.instagram || "";
      $("tiktokUrl").value = saved.tiktok || "";
      $("youtubeUrl").value = saved.youtube || "";
    } catch {}
  }
  function validSocialUrl(value) {
    if (!value.trim()) return true;
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" && ["instagram.com", "www.instagram.com", "tiktok.com", "www.tiktok.com", "youtube.com", "www.youtube.com", "youtu.be"].includes(url.hostname);
    } catch { return false; }
  }
  $("saveSocialBtn").addEventListener("click", () => {
    const links = {
      instagram: $("instagramUrl").value.trim(),
      tiktok: $("tiktokUrl").value.trim(),
      youtube: $("youtubeUrl").value.trim()
    };
    if (!Object.values(links).every(validSocialUrl)) {
      $("socialSaveMessage").textContent = "تأكد من الروابط؛ استخدم روابط Instagram وTikTok وYouTube فقط.";
      return;
    }
    try {
      localStorage.setItem(SOCIAL_KEY, JSON.stringify(links));
      $("socialSaveMessage").textContent = "تم حفظ الروابط على هذا الجهاز.";
    } catch {
      $("socialSaveMessage").textContent = "تعذّر الحفظ في هذا المتصفح.";
    }
  });

  $("makeCaptionBtn").addEventListener("click", () => {
    const source = $("promptInput").value.trim();
    if (!source) {
      $("socialCaption").value = "فكرة جديدة تتحول إلى مشهد بصري بالذكاء الاصطناعي. ✨";
      return;
    }
    const clean = source.replace(/\\s+/g, " ").slice(0, 240);
    $("socialCaption").value = "من فكرة إلى مشهد… ✨\\n" + clean + "\\nما رأيكم بالنتيجة؟";
  });
  $("copyCaptionBtn").addEventListener("click", async () => {
    const caption = [$("socialCaption").value.trim(), $("socialHashtags").value.trim()].filter(Boolean).join("\\n\\n");
    if (!caption) {
      $("socialSaveMessage").textContent = "اكتب وصف المنشور أولاً.";
      return;
    }
    try {
      await navigator.clipboard.writeText(caption);
      $("socialSaveMessage").textContent = "تم نسخ الوصف والهاشتاغات.";
    } catch {
      $("socialCaption").focus();
      $("socialCaption").select();
      $("socialSaveMessage").textContent = "حدّد النص وانسخه يدوياً.";
    }
  });

  $("promptSearch").addEventListener("input", () => {
    const term = $("promptSearch").value.trim().toLocaleLowerCase();
    document.querySelectorAll(".idea-chip").forEach(button => {
      const haystack = (button.textContent + " " + button.dataset.idea).toLocaleLowerCase();
      button.hidden = !haystack.includes(term);
    });
  });
  $("randomPromptBtn").addEventListener("click", () => {
    const choices = Array.from(document.querySelectorAll(".idea-chip")).filter(button => !button.hidden);
    if (!choices.length) return;
    const choice = choices[Math.floor(Math.random() * choices.length)];
    $("promptInput").value = choice.dataset.idea || "";
    $("promptCount").textContent = $("promptInput").value.length + " / 4000";
    $("promptInput").focus();
  });

  function unitRate() {
    const resolution = $("resolutionInput").value;
    const base = resolution === "4k" ? 3.5 : resolution === "1080p" ? 1.5 : 1;
    const hdr = $("dynamicRangeInput").value === "hdr" ? (resolution === "4k" ? 0.5 : 0.3) : 0;
    return base + hdr;
  }

  function updateEstimate() {
    const resolution = $("resolutionInput").value;
    const hdrOption = Array.from($("dynamicRangeInput").options).find(option => option.value === "hdr");
    if (hdrOption) hdrOption.disabled = resolution === "720p";
    if (resolution === "720p" && $("dynamicRangeInput").value === "hdr") $("dynamicRangeInput").value = "sdr";
    const units = Number($("durationInput").value) * unitRate();
    $("estimateUnits").textContent = "حوالي " + (Number.isInteger(units) ? units : units.toFixed(1)) + " وحدة";
  }
  ["durationInput", "resolutionInput", "dynamicRangeInput"].forEach(id => $(id).addEventListener("change", updateEstimate));

  $("promptInput").addEventListener("input", () => {
    $("promptCount").textContent = $("promptInput").value.length + " / 4000";
  });

  document.querySelectorAll(".idea-chip").forEach(button => {
    button.addEventListener("click", () => {
      $("promptInput").value = button.dataset.idea || "";
      $("promptCount").textContent = $("promptInput").value.length + " / 4000";
      $("promptInput").focus();
    });
  });

  document.querySelectorAll(".mode-button").forEach(button => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      document.querySelectorAll(".mode-button").forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      const imageMode = state.mode === "image";
      $("imageUploadWrap").hidden = !imageMode;
      $("ratioWrap").hidden = imageMode;
    });
  });

  $("imageInput").addEventListener("change", event => {
    const file = event.target.files && event.target.files[0];
    state.imageData = "";
    $("removeImageBtn").hidden = true;
    $("imagePreview").innerHTML = "<span>…</span><b>يتم تجهيز الصورة</b>";
    if (!file) {
      $("imagePreview").innerHTML = "<span>＋</span><b>أضف صورة البداية</b><small>JPG أو PNG · حتى 15MB</small>";
      return;
    }
    if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 15 * 1024 * 1024) {
      event.target.value = "";
      $("imagePreview").innerHTML = "<span>!</span><b>اختر JPG أو PNG أصغر من 15MB</b>";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.imageData = String(reader.result || "");
      $("imagePreview").textContent = "";
      const image = document.createElement("img");
      image.src = state.imageData;
      image.alt = "معاينة صورة البداية";
      $("imagePreview").appendChild(image);
      $("removeImageBtn").hidden = false;
    };
    reader.onerror = () => {
      $("imagePreview").innerHTML = "<span>!</span><b>تعذّر قراءة الصورة</b>";
    };
    reader.readAsDataURL(file);
  });

  $("removeImageBtn").addEventListener("click", () => {
    state.imageData = "";
    $("imageInput").value = "";
    $("imagePreview").innerHTML = "<span>＋</span><b>أضف صورة البداية</b><small>JPG أو PNG · حتى 15MB</small>";
    $("removeImageBtn").hidden = true;
  });

  function buildPrompt() {
    const styles = {
      cinematic: "التوجيه البصري: تصوير سينمائي واقعي، خامات وتفاصيل دقيقة، عمق مجال احترافي، تكوين متوازن واستمرارية بصرية.",
      motion: "التوجيه البصري: موشن غرافيك احترافي، أشكال هندسية واضحة، حركة منظمة، انتقالات ناعمة وتكوين نظيف.",
      "2d": "التوجيه البصري: أنيميشن ثنائي الأبعاد مرسوم بعناية، شخصيات وخلفيات متناسقة، حركة سلسة وتعبير بصري واضح.",
      anime: "التوجيه البصري: أسلوب أنمي فني أصلي، خلفيات غنية، تعابير دقيقة وحركة مرسومة بسلاسة.",
      documentary: "التوجيه البصري: أسلوب وثائقي واقعي، تفاصيل طبيعية، حركة غير مصطنعة وإحساس تصوير ميداني احترافي.",
      advert: "التوجيه البصري: إعلان تجاري فاخر، إبراز التفاصيل والخامات، تكوين راقٍ وإضاءة منتج دقيقة."
    };
    const cameras = {
      push: "حركة الكاميرا: اقتراب سينمائي بطيء وثابت مع انتقال طبيعي.",
      tracking: "حركة الكاميرا: تتبّع ناعم يحافظ على الموضوع داخل الإطار.",
      orbit: "حركة الكاميرا: دوران مدروس حول الموضوع مع الحفاظ على ثبات التكوين.",
      aerial: "حركة الكاميرا: لقطة جوية واسعة بحركة انسيابية تكشف المكان تدريجياً.",
      locked: "حركة الكاميرا: كاميرا ثابتة مع حركة طبيعية داخل المشهد دون اهتزاز."
    };
    const lights = {
      golden: "الإضاءة: ذهبية دافئة ودرجات لونية غنية.",
      soft: "الإضاءة: طبيعية ناعمة وتباين مريح.",
      dramatic: "الإضاءة: درامية سينمائية وظلال محسوبة.",
      neon: "الإضاءة: نيون ليلية وانعكاسات لونية متوازنة.",
      studio: "الإضاءة: استوديو احترافية نظيفة مع إبراز التفاصيل."
    };
    const sounds = {
      ambient: "الصوت: أصوات بيئية طبيعية ومؤثرات متزامنة مع الحركة.",
      cinematic: "الصوت: موسيقى سينمائية ومؤثرات متزامنة مع الصورة.",
      arabicvoice: "الصوت: تعليق صوتي عربي واضح ومتزامن مع المشهد، مع مخارج حروف طبيعية.",
      dialogue: "الصوت: حوار طبيعي متزامن مع حركة الشخصيات والصورة.",
      mute: "الصوت: اجعل المشهد بصرياً بالأساس ولا تضف موسيقى أو تعليقاً مقصوداً."
    };
    return [
      $("promptInput").value.trim(),
      styles[$("styleInput").value],
      cameras[$("cameraInput").value],
      lights[$("lightingInput").value],
      sounds[$("audioInput").value],
      "متطلبات التنفيذ: حركة متماسكة وطبيعية، ثبات ملامح الموضوع، تفاصيل واضحة، واستمرارية بصرية وصوتية دون قفزات أو تشوهات."
    ].join("\n\n");
  }

  function setTaskStatus(status, message) {
    const pill = $("statusPill");
    pill.className = "status-pill";
    if (status === "submitted") {
      pill.classList.add("waiting");
      pill.textContent = "تم إرسال الطلب";
      $("taskProgress").firstElementChild.style.width = "22%";
    } else if (status === "processing") {
      pill.classList.add("processing");
      pill.textContent = "قيد التوليد";
      $("taskProgress").firstElementChild.style.width = "65%";
    } else if (status === "succeeded") {
      pill.classList.add("done");
      pill.textContent = "اكتمل الفيديو";
      $("taskProgress").firstElementChild.style.width = "100%";
    } else if (status === "failed") {
      pill.classList.add("failed");
      pill.textContent = "تعذّر التوليد";
      $("taskProgress").firstElementChild.style.width = "100%";
    } else {
      pill.classList.add("idle");
      pill.textContent = "بانتظار مشروع";
      $("taskProgress").firstElementChild.style.width = "10%";
    }
    $("taskMessage").textContent = message || "";
  }

  function displayTask(data) {
    setTaskStatus(data.status, data.message);
    if (data.status === "succeeded" && data.videoUrl) {
      $("resultVideo").src = data.videoUrl;
      $("resultVideo").hidden = false;
      $("downloadLink").href = data.videoUrl;
      $("downloadLink").hidden = false;
      $("downloadLink").textContent = "فتح الفيديو الناتج · " + (data.duration || "") + " ثوانٍ ↗";
      stopPolling();
    } else {
      $("resultVideo").hidden = true;
      $("downloadLink").hidden = true;
    }
    if (data.status === "failed") stopPolling();
    if (["submitted", "processing"].includes(data.status) && !state.pollTimer) {
      state.pollTimer = setInterval(refreshTask, 20000);
    }
  }

  async function refreshTask() {
    if (!state.taskId) return;
    try {
      const data = await api("/api/tasks/" + encodeURIComponent(state.taskId));
      displayTask(data);
    } catch (error) {
      setMessage("generatorMessage", error.message);
      stopPolling();
    }
  }

  async function generate() {
    if (state.busy) return;
    const rawPrompt = $("promptInput").value.trim();
    if (rawPrompt.length < 8) {
      setMessage("generatorMessage", "اكتب وصفاً واضحاً للفيديو قبل التوليد.");
      return;
    }
    if (state.mode === "image" && !state.imageData) {
      setMessage("generatorMessage", "أضف صورة البداية أولاً.");
      return;
    }
    const duration = Number($("durationInput").value);
    const resolution = $("resolutionInput").value;
    const dynamicRange = $("dynamicRangeInput").value;
    const units = duration * unitRate();
    const approved = window.confirm("التقدير نحو " + units + " وحدة Kling لفيديو " + duration + " ثانية بدقة " + resolution + (dynamicRange === "hdr" ? " مع HDR" : "") + ". قد تختلف الفاتورة النهائية. راجع الرصيد مع ولي أمرك. هل تريد المتابعة؟");
    if (!approved) return;

    state.busy = true;
    $("generateBtn").disabled = true;
    $("emptyResult").hidden = true;
    $("taskResult").hidden = false;
    $("resultVideo").hidden = true;
    $("downloadLink").hidden = true;
    $("taskIdLabel").textContent = "يتم إرسال طلب جديد...";
    setTaskStatus("submitted", "يتم إرسال وصفك وإعدادات المشهد إلى محرك الفيديو...");
    setMessage("generatorMessage", "");
    stopPolling();
    try {
      const data = await api("/api/generate", {
        method: "POST",
        body: JSON.stringify({
          prompt: buildPrompt(),
          duration,
          resolution,
          dynamicRange,
          aspectRatio: $("ratioInput").value,
          imageData: state.mode === "image" ? state.imageData : null
        })
      });
      if (!data.taskId) throw new Error("لم يرجع محرك الفيديو رقم المهمة.");
      state.taskId = data.taskId;
      localStorage.setItem("ai-bil-arabi-last-task", data.taskId);
      saveHistory(data.taskId, rawPrompt);
      $("taskIdLabel").textContent = "رقم المهمة · " + data.taskId;
      setTaskStatus(data.status || "submitted", "تم إرسال الطلب. سيبدأ تجهيز الفيديو بعد قليل.");
      await refreshTask();
    } catch (error) {
      setTaskStatus("failed", error.message);
      setMessage("generatorMessage", error.message);
    } finally {
      state.busy = false;
      await refreshProviderStatus();
    }
  }

  $("generateBtn").addEventListener("click", generate);
  $("refreshTaskBtn").addEventListener("click", refreshTask);

  updateEstimate();
  checkSession();
})();