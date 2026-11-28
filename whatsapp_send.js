(function () {
  const PHONE = "77759758836";

  function getTestTitle() {
    const h1 = document.querySelector("h1");
    if (h1 && h1.textContent.trim()) return h1.textContent.trim();
    return document.title.trim() || "Грамматикалық тест";
  }

  function getResultText() {
    const resultEl = document.getElementById("result");
    if (!resultEl) return "";
    return resultEl.textContent.replace(/\s+/g, " ").trim();
  }

  function ensureStudentInputs(container) {
    if (document.getElementById("student-info-box")) {
      return document.getElementById("student-info-box");
    }

    const box = document.createElement("div");
    box.id = "student-info-box";
    box.style.marginTop = "14px";
    box.style.marginBottom = "10px";
    box.style.display = "flex";
    box.style.flexWrap = "wrap";
    box.style.gap = "10px";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "student-name-input";
    nameInput.placeholder = "Оқушының аты-жөні (мыс: Асан Әли)";
    nameInput.style.flex = "1 1 220px";
    nameInput.style.padding = "9px 12px";
    nameInput.style.border = "1px solid #cbd5e1";
    nameInput.style.borderRadius = "8px";
    nameInput.style.fontSize = "14px";

    const classInput = document.createElement("input");
    classInput.type = "text";
    classInput.id = "student-class-input";
    classInput.placeholder = "Сыныбы (мыс: 9 «А»)";
    classInput.style.flex = "0 1 150px";
    classInput.style.padding = "9px 12px";
    classInput.style.border = "1px solid #cbd5e1";
    classInput.style.borderRadius = "8px";
    classInput.style.fontSize = "14px";

    box.appendChild(nameInput);
    box.appendChild(classInput);

    container.parentNode.insertBefore(box, container.nextSibling);
    return box;
  }

  function ensureWhatsAppButton() {
    const resultEl = document.getElementById("result");
    if (!resultEl) return;

    const resultText = getResultText();
    if (!resultText) return;

    ensureStudentInputs(resultEl);

    let btn = document.getElementById("send-whatsapp-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "send-whatsapp-btn";
      btn.type = "button";
      btn.textContent = "Нәтижені WhatsApp-қа жіберу";
      btn.style.marginTop = "8px";
      btn.style.padding = "10px 18px";
      btn.style.backgroundColor = "#25D366";
      btn.style.color = "#ffffff";
      btn.style.border = "none";
      btn.style.borderRadius = "8px";
      btn.style.fontSize = "15px";
      btn.style.fontWeight = "600";
      btn.style.cursor = "pointer";

      btn.addEventListener("click", function () {
        const nameEl = document.getElementById("student-name-input");
        const classEl = document.getElementById("student-class-input");
        const studentName = nameEl ? nameEl.value.trim() : "";
        const studentClass = classEl ? classEl.value.trim() : "";

        if (!studentName) {
          alert("Алдымен оқушының аты-жөнін жазыңыз.");
          if (nameEl) nameEl.focus();
          return;
        }

        const testTitle = getTestTitle();
        const currentResult = getResultText();

        const lines = [
          "Сәлеметсіз бе, Бахытхан ағай!",
          "Оқушы: " + studentName + (studentClass ? " (" + studentClass + ")" : ""),
          "Тест: " + testTitle,
          "Нәтиже: " + currentResult
        ];

        const message = encodeURIComponent(lines.join("\n"));
        const url = "https://wa.me/" + PHONE + "?text=" + message;
        window.open(url, "_blank", "noopener,noreferrer");
      });

      const infoBox = document.getElementById("student-info-box");
      if (infoBox && infoBox.parentNode) {
        infoBox.parentNode.insertBefore(btn, infoBox.nextSibling);
      } else {
        resultEl.parentNode.insertBefore(btn, resultEl.nextSibling);
      }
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