(function () {
  const PHONE = "77759758836"; // Өзіңіздің нөміріңізді жазыңыз (7-мен басталатын, + белгісінсіз)

  function getTestTitle() {
    const h1 = document.querySelector("h1");
    if (h1 && h1.textContent.trim()) return h1.textContent.trim();
    return document.title.trim() || "Грамматика тесті";
  }

  function getResultText() {
    const candidates = [
      document.getElementById("result"),
      document.getElementById("score"),
      document.querySelector(".result"),
      document.querySelector("#quiz-result")
    ];
    for (const el of candidates) {
      if (el && el.textContent.trim()) return el.textContent.trim();
    }
    const allText = document.body.innerText || "";
    const line = allText.split("\n").find((l) => l.includes("Нәтиже:"));
    return line ? line.trim() : "Нәтиже көрсетілмеді";
  }

  function getStudentInfo() {
    const nameEl =
      document.getElementById("student-name") ||
      document.querySelector('input[name*="name" i]') ||
      document.querySelector('input[placeholder*="аты" i]');
    const classEl =
      document.getElementById("student-class") ||
      document.querySelector('input[name*="class" i]') ||
      document.querySelector('input[placeholder*="сынып" i]');

    return {
      name: nameEl ? nameEl.value.trim() : "",
      studentClass: classEl ? classEl.value.trim() : "",
      nameEl,
      classEl
    };
  }

  function sendToWhatsApp() {
    const info = getStudentInfo();
    if (!info.name) {
      alert("Алдымен аты-жөніңізді жазыңыз.");
      if (info.nameEl) info.nameEl.focus();
      return;
    }

    const testTitle = getTestTitle();
    const currentResult = getResultText();

    const lines = [
      "Сәлемтсіз бе, Бахытхан ағай!",
      "Оқушы: " + info.name + (info.studentClass ? " (" + info.studentClass + ")" : ""),
      "Тест: " + testTitle,
      currentResult
    ];

    const message = encodeURIComponent(lines.join("\n"));
    const url = "https://wa.me/" + PHONE + "?text=" + message;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function ensureWhatsAppButton() {
    if (document.getElementById("wa-send-btn")) return;

    const btn = document.createElement("button");
    btn.id = "wa-send-btn";
    btn.type = "button";
    btn.textContent = "Нәтижені WhatsApp-қа жіберу";
    btn.style.marginTop = "12px";
    btn.style.padding = "10px 16px";
    btn.style.cursor = "pointer";
    btn.addEventListener("click", sendToWhatsApp);

    const infoBox = document.getElementById("student-info-box");
    const resultEl = document.getElementById("result") || document.querySelector(".result");

    if (infoBox && infoBox.parentNode) {
      infoBox.parentNode.insertBefore(btn, infoBox.nextSibling);
    } else if (resultEl && resultEl.parentNode) {
      resultEl.parentNode.insertBefore(btn, resultEl.nextSibling);
    } else {
      document.body.appendChild(btn);
    }
  }

  const observer = new MutationObserver(function () {
    ensureWhatsAppButton();
  });

  document.addEventListener("DOMContentLoaded", function () {
    ensureWhatsAppButton();
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  });
})();
