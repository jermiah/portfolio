(() => {
  const list = document.querySelector("[data-blog-list]");
  if (!list) return;
  const emptyState = (message) => { list.innerHTML = `<div class="notes-empty"><p>${window.Blog.escapeHtml(message)}</p></div>`; };
  if (!window.Blog.configured) { emptyState("The publishing desk is being connected. The first post will appear here soon."); return; }
  window.Blog.createClient().from("blog_posts").select("title,slug,excerpt,category,read_minutes,published_at").eq("status", "published").lte("published_at", new Date().toISOString()).order("published_at", { ascending: false }).then(({ data, error }) => {
    if (error) { emptyState("Blog posts could not be loaded right now. Please try again shortly."); return; }
    if (!data?.length) { emptyState("The first post is being written."); return; }
    list.innerHTML = data.map((post) => `<article class="article note-card"><time datetime="${window.Blog.escapeHtml(post.published_at)}">${window.Blog.escapeHtml(post.category || "Article")} · ${Number(post.read_minutes) || 5} min</time><h2>${window.Blog.escapeHtml(post.title)}</h2><p class="copy">${window.Blog.escapeHtml(post.excerpt || "")}</p><a href="post/?slug=${encodeURIComponent(post.slug)}">Read the post</a></article>`).join("");
  });
})();
