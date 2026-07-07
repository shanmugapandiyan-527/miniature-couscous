"use client";

import Script from "next/script";

const quoteFormScript = `
let isQuoteSubmitting = false;

document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("quoteSubmitBtn");

  if (btn) {
    btn.addEventListener("click", submitQuoteForm);
  }
});

function submitQuoteForm() {
  if (isQuoteSubmitting) return;

  isQuoteSubmitting = true;

  const form = document.getElementById("quoteForm");
  const btn = document.getElementById("quoteSubmitBtn");

  if (!form || !btn) return;

  btn.disabled = true;

  fetch(form.action, {
    method: "POST",
    body: new FormData(form)
  })
    .then(response => response.json())
    .then(data => {
      if (data.status === "success") {
        form.reset();

        const quoteModal = document.getElementById("quoteModal");
        const quoteModalInstance = bootstrap.Modal.getInstance(quoteModal);

        if (quoteModalInstance) {
          quoteModalInstance.hide();
        }

        bootstrap.Modal.getOrCreateInstance(
          document.getElementById("successModal")
        ).show();
      } else {
        alert(data.message || "Submission failed");
      }
    })
    .catch(error => {
      console.error(error);
      alert("Something went wrong.");
    })
    .finally(() => {
      isQuoteSubmitting = false;
      btn.disabled = false;
    });
}
`;

const autoModalScript = `
document.addEventListener("DOMContentLoaded", function() {
  setTimeout(function() {
    const modalElement = document.getElementById('quoteModal');

    if (modalElement && window.bootstrap) {
      const myModal = new bootstrap.Modal(modalElement);
      myModal.show();
    }
  }, 5000);
});
`;

export function LegacyScripts() {
  return (
    <>
      <Script src="/js/jquery.js" strategy="beforeInteractive" />
      <Script src="/js/vendors.min.js" strategy="afterInteractive" />
      <Script src="/js/main.js" strategy="afterInteractive" />
      <Script id="quote-form-handler" strategy="afterInteractive">
        {quoteFormScript}
      </Script>
      <Script id="quote-auto-modal" strategy="afterInteractive">
        {autoModalScript}
      </Script>
    </>
  );
}
