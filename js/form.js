document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("thanksModal");
  const closeButton = document.querySelector("#thanksModal .close");
  const contactForm = document.getElementById("contactForm");

  if (!contactForm || !modal) return;

  const primaryGroup = contactForm.querySelector(".radio-group");
  const requestRadio = contactForm.querySelector('input[name="inquiryType"][value="依頼"]');
  const inquiryRadio = contactForm.querySelector('input[name="inquiryType"][value="問い合わせ"]');
  const nameInput = contactForm.querySelector('#name[name="name"]');
  const emailInput = contactForm.querySelector('#email[name="email"]');
  const messageInput = contactForm.querySelector('#message[name="message"]');
  const formStartedAt = contactForm.querySelector('input[name="formStartedAt"]');
  const submitButton = contactForm.querySelector('.submit-btn');
  const consentInput = contactForm.querySelector('#consent[name="consent"]');
  const policyToggle = document.getElementById('modal-toggle');
  const policyModalContent = document.getElementById('policy-modal-content');
  const policyOverlay = policyToggle?.nextElementSibling;
  const policyModal = policyOverlay?.nextElementSibling;
  let isSubmitting = false;
  let policyContentLoaded = false;
  let thanksOpener;
  const thanksBackground = new Map();
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "お問い合わせありがとうございます / Thank you for your inquiry");

  function setLocalizedText(element, japanese, english) {
    const ja = document.createElement("span");
    ja.lang = "ja";
    ja.textContent = japanese;
    const en = document.createElement("span");
    en.lang = "en";
    en.textContent = english;
    element.replaceChildren(ja, en);
    window.refreshPortfolioLanguageContent?.();
  }

  // Keep the Site Policy modal fixed to the viewport, not to the filtered main content.
  if (
    policyToggle &&
    policyOverlay?.classList.contains('modal-overlay') &&
    policyModal?.classList.contains('modal-box')
  ) {
    document.body.append(policyToggle, policyOverlay, policyModal);
  }

  modal.style.display = "none";
  if (modal.parentElement !== document.body) document.body.appendChild(modal);
  if (formStartedAt) formStartedAt.value = String(Date.now());

  if (closeButton) {
    closeButton.textContent = "×";
    const updateCloseButtonLabel = event => {
      const language = event?.detail?.language || window.getPortfolioLanguage?.() || document.documentElement.lang;
      closeButton.setAttribute("aria-label", language === "en" ? "Close" : "閉じる");
      modal.setAttribute("aria-label", language === "en" ? "Thank you for your inquiry" : "お問い合わせありがとうございます");
    };
    document.addEventListener("portfolio:languagechange", updateCloseButtonLabel);
    updateCloseButtonLabel();
  }

  if (nameInput) nameInput.maxLength = 100;
  if (emailInput) emailInput.maxLength = 254;
  if (messageInput) {
    messageInput.maxLength = 3000;
    messageInput.required = true;
  }

  function openPolicyModal() {
    if (policyToggle) {
      policyToggle.checked = true;
      policyToggle.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function updatePolicyScrollLock() {
    const isPolicyOpen = Boolean(policyToggle?.checked);
    document.documentElement.classList.toggle("policy-modal-open", isPolicyOpen);
    document.body.classList.toggle("policy-modal-open", isPolicyOpen);
  }

  function applyPolicyViewed() {
    if (!policyContentLoaded || !policyToggle?.checked || !consentInput) return;
    consentInput.disabled = false;
  }

  policyToggle?.addEventListener("change", () => {
    updatePolicyScrollLock();
    applyPolicyViewed();
  });
  updatePolicyScrollLock();

  if (consentInput) {
    consentInput.checked = false;
    consentInput.disabled = true;
    consentInput.setAttribute("aria-describedby", "consent-text");
  }

  if (policyModalContent) {
    fetch(new URL("policy.html", window.location.href), { cache: "no-store" })
      .then(response => {
        if (!response.ok) throw new Error(`Policy HTTP ${response.status}`);
        return response.text();
      })
      .then(markup => {
        const policyDocument = new DOMParser().parseFromString(markup, "text/html");
        const policyContents = Array.from(policyDocument.querySelectorAll("#policy > .content"));
        if (!policyContents.length) throw new Error("Policy content not found");
        // The dialog header supplies the title; omit only each cloned root heading.
        policyContents.forEach(content => content.querySelector(":scope > h2")?.remove());
        policyModalContent.innerHTML = policyContents.map(content => content.outerHTML).join("");
        policyModalContent.setAttribute("aria-busy", "false");
        window.refreshPortfolioLanguageContent?.();
        policyContentLoaded = true;
        applyPolicyViewed();
      })
      .catch(error => {
        policyModalContent.setAttribute("aria-busy", "false");
        const ja = Object.assign(document.createElement("p"), {
          lang: "ja",
          textContent: "サイトポリシーを読み込めませんでした。ページを再読み込みしてください。"
        });
        const en = Object.assign(document.createElement("p"), {
          lang: "en",
          textContent: "Unable to load the Site Policy. Please reload the page."
        });
        policyModalContent.replaceChildren(ja, en);
        window.refreshPortfolioLanguageContent?.();
        console.error("Site policy loading error:", error);
      });
  }

  const honeypotWrap = document.createElement("div");
  honeypotWrap.className = "contact-honeypot";
  honeypotWrap.setAttribute("aria-hidden", "true");
  honeypotWrap.innerHTML = '<label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>';
  contactForm.appendChild(honeypotWrap);
  const honeypot = honeypotWrap.querySelector("input");

  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  submitButton?.insertAdjacentElement("beforebegin", status);

  const inputs = contactForm.querySelectorAll(".input-text");
  function toggleLabel(input) { input.classList.toggle("not-empty", input.value.trim() !== ""); }
  inputs.forEach(input => {
    toggleLabel(input);
    input.addEventListener("input", () => toggleLabel(input));
  });

  const style = document.createElement("style");
  style.textContent = `
    .radio-group label { letter-spacing: 1px; }
    .contact-honeypot { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; clip: rect(0 0 0 0) !important; clip-path: inset(50%) !important; white-space: nowrap !important; }
    .form-status { min-height: 1.5em; margin: 1rem 0 0; font-size: clamp(var(--legacy-px-0_7), calc(var(--legacy-px-0_62) + .3vw), var(--legacy-px-0_85)); opacity: .7; }
    .submit-btn[disabled] { opacity: .4; cursor: wait; }
    @media screen and (max-width: 600px) {
            }
  `;
  document.head.appendChild(style);

  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (isSubmitting) return;
    if (honeypot?.value) return;
    if (!policyContentLoaded || !consentInput?.checked) {
      setLocalizedText(status, "サイトポリシーを確認し、同意チェックを選択してください。", "Please review the Site Policy and explicitly agree before submitting.");
      openPolicyModal();
      return;
    }
    if (!contactForm.reportValidity()) return;
    const selectedType = contactForm.querySelector('input[name="inquiryType"]:checked')?.value || "";
    if (formStartedAt && !formStartedAt.value) formStartedAt.value = String(Date.now());
    const formData = new FormData(contactForm);
    formData.set("text", selectedType || "問い合わせ");
    formData.set("formStartedAt", formStartedAt?.value || String(Date.now()));
    thanksOpener = document.activeElement !== document.body ? document.activeElement : submitButton;
    isSubmitting = true;
    if (submitButton) submitButton.disabled = true;
    setLocalizedText(status, "送信中...", "Sending...");
    try {
      const response = await fetch(contactForm.action, { method: "POST", body: formData });
      const result = await response.text();
      if (!response.ok || !result.includes("Successfully submitted")) throw new Error(result || `HTTP ${response.status}`);
      for (const child of document.body.children) {
        if (child === modal || child.matches("script,style,link,#cursor,#stalker")) continue;
        thanksBackground.set(child, child.inert); child.inert = true;
      }
      modal.style.display = "flex";
      modal.classList.add("show");
      closeButton?.focus({ preventScroll: true });
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      contactForm.reset();
      inputs.forEach(input => input.classList.remove("not-empty"));
      setLocalizedText(status, "送信しました。", "Your message has been sent.");
    } catch (error) {
      setLocalizedText(status, "送信できませんでした。時間をおいて再度お試しください。", "We could not send your message. Please try again later.");
      console.error("Contact form submission error:", error);
    } finally {
      isSubmitting = false;
      if (submitButton) submitButton.disabled = false;
    }
  });

  function closeThanksModal() {
    modal.classList.remove("show");
    for (const [child, inert] of thanksBackground) child.inert = inert;
    thanksBackground.clear();
    thanksOpener?.focus({ preventScroll: true });
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    setTimeout(() => (modal.style.display = "none"), 300);
  }
  closeButton?.addEventListener("click", closeThanksModal);
  modal.addEventListener("keydown", event => {
    if (event.key === "Escape") { event.preventDefault(); closeThanksModal(); }
    if (event.key === "Tab") { event.preventDefault(); closeButton?.focus(); }
  });
  window.addEventListener("click", event => { if (event.target === modal) closeThanksModal(); });
});

document.addEventListener("DOMContentLoaded", function () {
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = modal?.previousElementSibling;
    if (modal && overlay?.classList.contains("modal-overlay")) {
      modal.classList.add("show");
      overlay.classList.add("show");
    }
  }
  function closeModal(modalElement) {
    modalElement.classList.remove("show");
    const overlay = modalElement.previousElementSibling;
    if (overlay && overlay.classList.contains("modal-overlay")) overlay.classList.remove("show");
  }
  document.querySelectorAll(".button[data-modal]").forEach(button => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(button.getAttribute("data-modal"));
    });
  });
  document.querySelectorAll(".modal").forEach(modal => {
    const overlay = modal.previousElementSibling;
    const closeBtn = modal.querySelector(".close");
    if (overlay?.classList.contains("modal-overlay")) overlay.addEventListener("click", () => closeModal(modal));
    closeBtn?.addEventListener("click", () => closeModal(modal));
  });
});
