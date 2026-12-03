(() => {
  const mount = document.querySelector("[data-blog-post]");
  const slug = new URLSearchParams(location.search).get("slug") || "";
  const fail = (message) => { mount.innerHTML = `<div class="note-reader__error"><p class="kicker">Post unavailable</p><h1>${window.Blog.escapeHtml(message)}</h1><a href="../">Back to the blog</a></div>`; };
  if (!window.Blog.configured || !slug) { fail("This post could not be found."); return; }
  window.Blog.createClient().from("blog_posts").select("title,excerpt,category,read_minutes,body,published_at").eq("slug", slug).eq("status", "published").lte("published_at", new Date().toISOString()).maybeSingle().then(({ data, error }) => {
    if (error || !data) { fail("This post could not be found."); return; }
    document.title = `${data.title} — Jermiah Jerome`;
    document.querySelector('meta[name="description"]').setAttribute("content", data.excerpt || data.title);
    mount.innerHTML = `<header class="note-reader__header"><a href="../" class="note-reader__back">← All posts</a><p class="note-prose__meta">${window.Blog.escapeHtml(data.category || "Article")} · ${Number(data.read_minutes) || 5} min read · ${window.Blog.formatDate(data.published_at)}</p><h1>${window.Blog.escapeHtml(data.title)}</h1><p class="note-prose__dek">${window.Blog.escapeHtml(data.excerpt || "")}</p></header><div class="note-prose__body">${window.Blog.renderMarkdown(data.body)}</div><footer class="note-reader__footer"><span>Written by Jermiah Jerome</span><a href="../">Read more posts</a></footer>`;
  });
})();
