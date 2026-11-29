(function () {
  const PHONE = "77759758836";

  function askStudentInfo() {
    const rawName = prompt("Оқушының аты-жөнін жазыңыз:");
    if (rawName === null) return null;
    const name = rawName.trim();

    if (!name) {
      alert("Аты-жөні жазылмады.");
      return null;
    }

    const rawClass = prompt("Сыныбын жазыңыз (мысалы: 9-сынып):");
    const studentClass = rawClass === null ? "" : rawClass.trim();

    return { name, studentClass };
  }

  function getTestTitleFromPage() {
    const h1 = document.querySelector("h1");
    if (h1 && h1.textContent.trim()) return h1.textContent.trim();
    return document.title.trim() || "Грамматика тесті";
  }

  function getResultLineFromPage() {
    const resEl = document.getElementById("result") || document.querySelector(".result");
    if (resEl && resEl.textContent.trim()) {
      return resEl.textContent.replace(/\s+/g, " ").trim();
    }
    return "Нәтиже көрсетілмеді";
  }

  function openWhatsAppWithText(text) {
    const url = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Егер беттегі код window.sendTestResultToWhatsApp(title, score, total) шақырса
  window.sendTestResultToWhatsApp = function (testTitle, score, total) {
    const info = askStudentInfo();
    if (!info) return;

    const percent = total > 0 ? Math.round((score / total) * 100) : 0;
    const cleanTitle = (testTitle || getTestTitleFromPage()).trim();
    const resultLine = "Нәтиже: " + total + " сұрақтың " + score + "-і дұрыс (" + percent + "%).";

    const lines = [
      "Сәлемтсіз бе, Бахытхан ағай!",
      "Оқушы: " + info.name + (info.studentClass ? " (" + info.studentClass + ")" : ""),
      "Тест: " + cleanTitle,
      resultLine
    ];

    openWhatsAppWithText(lines.join("\n"));
  };

  // Бетте батырма болса да дұрыс жұмыс істеуі үшін
  function handleButtonClick() {
    const info = askStudentInfo();
    if (!info) return;

    const title = getTestTitleFromPage();
    let resultLine = getResultLineFromPage();
    if (!/^Нәтиже:/i.test(resultLine)) {
      resultLine = "Нәтиже: " + resultLine;
    }

    const lines = [
      "Сәлемтсіз бе, Бахытхан ағай!",
      "Оқушы: " + info.name + (info.studentClass ? " (" + info.studentClass + ")" : ""),
      "Тест: " + title,
      resultLine
    ];

    openWhatsAppWithText(lines.join("\n"));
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
    btn.addEventListener("click", handleButtonClick);

    const resultEl = document.getElementById("result") || document.querySelector(".result");
    if (resultEl && resultEl.parentNode) {
      resultEl.parentNode.insertBefore(btn, resultEl.nextSibling);
    } else {
      document.body.appendChild(btn);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    ensureWhatsAppButton();
  });
})();