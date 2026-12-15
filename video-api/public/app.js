(() => {
  const $ = id => document.getElementById(id);
  const state = { mode: "text", imageData: "", taskId: "", pollTimer: null, busy: false };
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
    el.textContent = message || "";
    el.style.color = good ? "#9cddbd" : "";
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
      $("generateBtn").disabled = !status.providerConfigured;
      if (!status.providerConfigured) setMessage("generatorMessage", "لم يتم إعداد مفتاح مزود الفيديو على الخادم بعد.");
    } catch {}
  }

  async function checkSession() {
    try {
      const data = await api("/api/auth/me");
      if (data.authenticated) {
        showStudio();
        const saved = localStorage.getItem("ai-bil-arabi-last-task");
        if (saved) {
          state.taskId = saved;
          $("emptyResult").hidden = true;
          $("taskResult").hidden = false;
          $("taskIdLabel").textContent = "مهمة سابقة · " + saved;
          await refreshTask();
        }
      } else showLogin();
    } catch { showLogin(); }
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
    if (state.pollTimer) clearInterval(state.pollTimer);
    state.taskId = "";
    localStorage.removeItem("ai-bil-arabi-last-task");
    showLogin("تم تسجيل الخروج.");
  });

  function updateEstimate() {
    const seconds = Number($("durationInput").value);
    const multiplier = $("resolutionInput").value === "1080p" ? 1.5 : 1;
    const units = seconds * multiplier;
    $("estimateUnits").textContent = "حوالي " + (Number.isInteger(units) ? units : units.toFixed(1)) + " وحدة";
  }
  $("durationInput").addEventListener("change", updateEstimate);
  $("resolutionInput").addEventListener("change", updateEstimate);

  $("promptInput").addEventListener("input", () => {
    $("promptCount").textContent = $("promptInput").value.length + " / 2500";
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

  $("imageInput").addEventListener("change", async event => {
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
      $("imagePreview").innerHTML = "";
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
      if (state.pollTimer) clearInterval(state.pollTimer);
      state.pollTimer = null;
    } else {
      $("resultVideo").hidden = true;
      $("downloadLink").hidden = true;
    }
    if (data.status === "failed" && state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
  }

  async function refreshTask() {
    if (!state.taskId) return;
    try {
      const data = await api("/api/tasks/" + encodeURIComponent(state.taskId));
      displayTask(data);
    } catch (error) {
      setMessage("generatorMessage", error.message);
    }
  }

  async function generate() {
    if (state.busy) return;
    const prompt = $("promptInput").value.trim();
    if (prompt.length < 8) {
      setMessage("generatorMessage", "اكتب وصفاً واضحاً للفيديو قبل التوليد.");
      return;
    }
    if (state.mode === "image" && !state.imageData) {
      setMessage("generatorMessage", "أضف صورة البداية أولاً.");
      return;
    }
    const duration = Number($("durationInput").value);
    const resolution = $("resolutionInput").value;
    const units = duration * (resolution === "1080p" ? 1.5 : 1);
    const approved = window.confirm("سيستهلك هذا الطلب رصيداً تقديرياً قدره " + units + " وحدة من مزود الفيديو. هل تريد المتابعة؟");
    if (!approved) return;

    state.busy = true;
    $("generateBtn").disabled = true;
    $("emptyResult").hidden = true;
    $("taskResult").hidden = false;
    $("resultVideo").hidden = true;
    $("downloadLink").hidden = true;
    $("taskIdLabel").textContent = "يتم إرسال طلب جديد...";
    setTaskStatus("submitted", "يتم إرسال الوصف إلى محرك الفيديو...");
    setMessage("generatorMessage", "");
    try {
      const data = await api("/api/generate", {
        method: "POST",
        body: JSON.stringify({
          prompt,
          duration,
          resolution,
          aspectRatio: $("ratioInput").value,
          imageData: state.mode === "image" ? state.imageData : null
        })
      });
      if (!data.taskId) throw new Error("لم يرجع مزود الفيديو رقم المهمة.");
      state.taskId = data.taskId;
      localStorage.setItem("ai-bil-arabi-last-task", data.taskId);
      $("taskIdLabel").textContent = "رقم المهمة · " + data.taskId;
      setTaskStatus(data.status || "submitted", "تم إرسال الطلب. سيبدأ تجهيز الفيديو بعد قليل.");
      if (state.pollTimer) clearInterval(state.pollTimer);
      state.pollTimer = setInterval(refreshTask, 8000);
      await refreshTask();
    } catch (error) {
      setTaskStatus("failed", error.message);
      setMessage("generatorMessage", error.message);
    } finally {
      state.busy = false;
      $("generateBtn").disabled = false;
      refreshProviderStatus();
    }
  }

  $("generateBtn").addEventListener("click", generate);
  $("refreshTaskBtn").addEventListener("click", refreshTask);

  updateEstimate();
  checkSession();
})();