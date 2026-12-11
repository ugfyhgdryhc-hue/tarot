(() => {
  const overlay = document.getElementById("introOverlay");
  if (overlay && !sessionStorage.getItem("arcanaIntroSeen")) {
    window.addEventListener("load", () => {
      setTimeout(() => { overlay.classList.add("leave"); sessionStorage.setItem("arcanaIntroSeen","1"); }, 1100);
      setTimeout(() => overlay.remove(), 1900);
    });
  } else if (overlay) overlay.remove();

  const grid = document.getElementById("cardGrid");
  if (grid) {
    const chosen = [];
    const count = document.getElementById("selectionCount");
    const hint = document.getElementById("selectionHint");
    const next = document.getElementById("continueButton");
    TAROT_CARDS.forEach((card, index) => {
      const button = document.createElement("button");
      button.className = "pick-card";
      button.type = "button";
      button.setAttribute("aria-label", `Kapalı tarot kartı ${index + 1}`);
      // Kart seçimi boyunca yüz, isim ve sembol gösterilmez; yalnızca ortak kart arkası görünür.
      button.innerHTML = `<span class="pick-back"><span class="back-ornament">✧</span><span class="back-center">☾</span><span class="back-brand">ARCANA</span><span class="back-number">${String(index+1).padStart(2,"0")}</span></span>`;
      button.addEventListener("click", () => {
        const at = chosen.indexOf(card.id);
        if (at >= 0) { chosen.splice(at,1); button.classList.remove("selected"); }
        else if (chosen.length < 3) { chosen.push(card.id); button.classList.add("selected"); }
        count.textContent = `${chosen.length} / 3 SEÇİLDİ`;
        hint.textContent = chosen.length === 3 ? "Üç kartın seçildi. Açılımını görmek için devam et." : `${3-chosen.length} kart daha seç. Kartların yüzleri henüz kapalı.`;
        next.disabled = chosen.length !== 3;
        next.classList.toggle("disabled", chosen.length !== 3);
      });
      grid.appendChild(button);
    });
    next.addEventListener("click", () => {
      if (chosen.length !== 3) return;
      sessionStorage.setItem("arcanaChosen", JSON.stringify(chosen));
      window.location.href = "reading.html";
    });
  }

  const reading = document.getElementById("readingCards");
  if (reading) {
    const ids = JSON.parse(sessionStorage.getItem("arcanaChosen") || "[]");
    if (ids.length !== 3) { window.location.replace("choose.html"); return; }
    const labels = ["GEÇMİŞTEN GELEN", "ŞİMDİ", "ÖNÜNDEKİ OLASILIK"];
    const selected = ids.map(id => TAROT_CARDS.find(c => c.id === id)).filter(Boolean);
    selected.forEach((card, i) => {
      const article = document.createElement("article");
      article.className = "revealed-card";
      article.style.animationDelay = `${i*180}ms`;
      article.innerHTML = `<div class="revealed-art"><span class="revealed-roman">${card.roman || "✦"}</span><span class="revealed-symbol">${card.symbol}</span><span class="revealed-title">${card.en}</span></div><div class="revealed-copy"><span class="position">${labels[i]}</span><h3>${card.name}</h3><p>${card.meaning}</p><small>${card.keywords}</small></div>`;
      reading.appendChild(article);
    });
    document.getElementById("combinedText").textContent =
      `İlk kart, bugüne taşınan deneyimlere; ikinci kart, şu anda öne çıkan meseleye; üçüncü kart ise bugünkü seçimlerinle şekillenebilecek olasılıklara bakman için bir çerçeve sunuyor. Bu üç sembolü birlikte düşünürken özellikle şu temaya dikkat et: ${selected[1].meaning}`;
  }
})();