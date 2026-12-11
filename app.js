(() => {
  const overlay = document.getElementById("introOverlay");
  if (overlay && !sessionStorage.getItem("arcanaIntroSeen")) {
    window.addEventListener("load", () => {
      setTimeout(() => { overlay.classList.add("leave"); sessionStorage.setItem("arcanaIntroSeen","1"); }, 1250);
      setTimeout(() => overlay.remove(), 2050);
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
      button.setAttribute("aria-label", `${card.name} kartını seç`);
      button.innerHTML = `<span class="pick-back"><i>✳</i><b>ARCANA</b><small>${String(index+1).padStart(2,"0")}</small></span><span class="pick-name">${card.name}</span>`;
      button.addEventListener("click", () => {
        const at = chosen.indexOf(card.id);
        if (at >= 0) { chosen.splice(at,1); button.classList.remove("selected"); }
        else if (chosen.length < 3) { chosen.push(card.id); button.classList.add("selected"); }
        count.textContent = `${chosen.length} / 3 SEÇİLDİ`;
        hint.textContent = chosen.length === 3 ? "Seçimlerin tamamlandı. Hazırsan açılımını gör." : `${3-chosen.length} kart daha seçebilirsin.`;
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
      article.innerHTML = `<div class="revealed-art"><span class="revealed-roman">${card.roman}</span><span class="revealed-symbol">${card.symbol}</span><span class="revealed-title">${card.en}</span></div><div class="revealed-copy"><span class="position">${labels[i]}</span><h3>${card.name}</h3><p>${card.meaning}</p><small>${card.keywords}</small></div>`;
      reading.appendChild(article);
    });
    const combined = document.getElementById("combinedText");
    combined.textContent = `Bu açılımın ilk kartı, geride bıraktığın deneyimlerin bugünkü bakışına nasıl dokunduğunu hatırlatıyor. İkinci kart, şu anda dikkatini vermen gereken temayı gösteriyor. Son kart ise kesinleşmiş bir gelecek değil; bugünkü seçimlerinle şekillenebilecek bir ihtimali işaret ediyor. Kartların ortak daveti şu: ${selected[1].meaning}`;
  }
})();