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
    script.setAttribute("data-isso-lang", thread.dataset.commentsLanguage);
    script.setAttribute("data-isso-reply-notifications-default-enabled", "false");
    script.src = endpoint + "/js/embed.min.js";
    script.async = true;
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
