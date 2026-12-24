// Load Isso only when the comment area is near the viewport.
const thread = document.querySelector("#isso-thread[data-comments-endpoint]");
if (thread) {
  const status = thread.querySelector(".post-comments__status");
  let started = false;
  function loadComments() {
    if (started) return;
    started = true;
    const endpoint = thread.dataset.commentsEndpoint;
    const script = document.createElement("script");
    script.setAttribute("data-isso", endpoint + "/");
    const { commentsLanguage } = thread.dataset;
    script.setAttribute("data-isso-lang", commentsLanguage);
    for (const field of ["author", "email", "website"]) {
      const placeholder = thread.getAttribute(`data-comments-${field}-placeholder`);
      if (placeholder) {
        script.setAttribute(`data-isso-postbox-${field}-placeholder-text-${commentsLanguage}`, placeholder);
      }
    }
    script.setAttribute("data-isso-reply-notifications-default-enabled", "false");
    script.src = endpoint + "/js/embed.min.js";
    script.async = true;
    // Isso inserts the main form asynchronously after fetching its config.
    const note = thread.parentElement.querySelector(".post-comments__note");
    if (note) {
      const observer = new MutationObserver(() => {
        const form = thread.querySelector(":scope > .isso-postbox");
        if (!form) return;
        observer.disconnect();
        form.append(note);
        note.hidden = false;
      });
      observer.observe(thread, { childList: true });
      script.addEventListener("error", () => observer.disconnect());
    }
    script.addEventListener("load", () => status?.remove());
    script.addEventListener("error", () => {
      if (status) status.textContent = thread.dataset.commentsError;
    });
    document.head.appendChild(script);
  }

  if (window.location.hash.startsWith("#isso-") || !("IntersectionObserver" in window)) {
    loadComments();
  } else {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      loadComments();
    }, { rootMargin: "300px" });
    observer.observe(thread);
  }
}
