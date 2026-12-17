(function() {
  const METRIKA_ID = 115170018;
  const fields = ["base_url", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const output = document.getElementById("result_url");
  const copyBtn = document.getElementById("copy_btn");
  const resetBtn = document.getElementById("reset_btn");

  function reachGoal(goalName) {
    if (typeof ym === "function") {
      ym(METRIKA_ID, "reachGoal", goalName);
    }
  }

  function buildUrl() {
    if (!output) return;
    const rawUrl = (document.getElementById("base_url").value || "").trim();
    if (!rawUrl) {
      output.value = "";
      return;
    }
    let normalized = rawUrl;
    if (!/^https?:\/\//i.test(normalized)) {
      normalized = "https://" + normalized;
    }
    const params = [];
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function(id) {
      const el = document.getElementById(id);
      if (el && el.value.trim() !== "") {
        params.push(id + "=" + el.value.trim());
      }
    });
    if (params.length === 0) {
      output.value = normalized;
      return;
    }
    const sep = normalized.includes("?") ? "&" : "?";
    output.value = normalized + sep + params.join("&");
  }

  fields.forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", buildUrl);
  });

  if (copyBtn && output) {
    copyBtn.addEventListener("click", function() {
      if (!output.value) return;
      navigator.clipboard.writeText(output.value).then(function() {
        reachGoal("copy_utm");
        const oldText = copyBtn.textContent;
        copyBtn.textContent = "Скопировано!";
        setTimeout(function() { copyBtn.textContent = oldText; }, 1500);
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function() {
      fields.forEach(function(id) {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      buildUrl();
    });
  }

  document.querySelectorAll('[data-goal]').forEach(function(el) {
    el.addEventListener("click", function() {
      const goal = el.getAttribute("data-goal");
      if (goal) reachGoal(goal);
    });
  });

  buildUrl();
})();