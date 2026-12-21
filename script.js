(() => {
  const cosmosLayer = document.getElementById("cosmos-layer");
  const copyBtn = document.getElementById("copy-email");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Whisper-quiet pointer depth drift on desktop only
  if (cosmosLayer && !prefersReducedMotion && hasFinePointer) {
    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    const applyDrift = () => {
      cosmosLayer.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
      rafId = null;
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        targetX = -nx * 14;
        targetY = -ny * 10;
        if (!rafId) {
          rafId = window.requestAnimationFrame(applyDrift);
        }
      },
      { passive: true }
    );
  }

  // Copy email helper
  if (copyBtn) {
    let timer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      copyBtn.textContent = "Copied";
      copyBtn.classList.add("is-copied");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("is-copied");
      }, 1800);
    });
  }
})();
