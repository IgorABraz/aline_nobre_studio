const CHAVE_PIX = "13988151191"; // Substitui pela chave Pix real
const copyBtn = document.getElementById("copyPixBtn");
const toast = document.getElementById("toast");

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

function copiarTextoFallback(texto) {
  const temp = document.createElement("textarea");
  temp.value = texto;
  temp.setAttribute("readonly", "");
  temp.style.position = "fixed";
  temp.style.top = "-9999px";
  document.body.appendChild(temp);
  temp.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(temp);
  return ok;
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    let copiou = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(CHAVE_PIX);
        copiou = true;
      } catch {
        copiou = copiarTextoFallback(CHAVE_PIX);
      }
    } else {
      copiou = copiarTextoFallback(CHAVE_PIX);
    }

    if (copiou) {
      copyBtn.dataset.copied = "true";
      showToast("Chave Pix copiada!");
      setTimeout(() => {
        delete copyBtn.dataset.copied;
      }, 2000);
    } else {
      showToast("Não foi possível copiar automaticamente.");
    }
  });
}