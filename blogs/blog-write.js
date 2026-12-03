(() => {
  const authPanel = document.querySelector("[data-writer-auth]");
  const shell = document.querySelector("[data-writer-shell]");
  const loginForm = document.querySelector("[data-login-form]");
  const authStatus = document.querySelector("[data-auth-status]");
  const postForm = document.querySelector("[data-post-form]");
  const postsMount = document.querySelector("[data-writer-posts]");
  const saveStatus = document.querySelector("[data-save-status]");
  const emailInput = document.querySelector("#writer-email");
  const preview = document.querySelector("[data-preview]");
  const previewSlug = document.querySelector("[data-preview-slug]");
  let client; let session; let posts = []; let slugWasEdited = false;
  emailInput.value = window.Blog.config.adminEmail || "";

  const status = (message, isError = false) => { saveStatus.textContent = message; saveStatus.classList.toggle("is-error", isError); };
  const formData = () => Object.fromEntries(new FormData(postForm).entries());
  const updatePreview = () => {
    const data = formData(); const category = data.category || "Field note"; const minutes = Number(data.read_minutes) || 5;
    previewSlug.textContent = data.slug || "new-post";
    preview.innerHTML = `<p class="note-prose__meta">${window.Blog.escapeHtml(category)} · ${minutes} min read</p><h1>${window.Blog.escapeHtml(data.title || "Your title will appear here")}</h1><p class="note-prose__dek">${window.Blog.escapeHtml(data.excerpt || "Your short introduction will set up the article.")}</p><div class="note-prose__body">${window.Blog.renderMarkdown(data.body || "")}</div>`;
    localStorage.setItem("blog-local-draft", JSON.stringify(data));
  };
  const resetForm = () => {
    postForm.reset(); postForm.elements.id.value = ""; postForm.elements.read_minutes.value = "5"; slugWasEdited = false; status("New post"); updatePreview(); postForm.elements.title.focus();
  };
  const loadIntoForm = (post) => {
    ["id", "title", "slug", "excerpt", "category", "read_minutes", "body"].forEach((key) => { postForm.elements[key].value = post[key] ?? ""; });
    slugWasEdited = true; status(post.status === "published" ? "Published" : "Draft saved"); updatePreview(); scrollTo({ top: postForm.offsetTop - 40, behavior: "smooth" });
  };
  const renderLibrary = () => {
    if (!posts.length) { postsMount.innerHTML = '<p class="writer-library__empty">No saved posts yet.</p>'; return; }
    postsMount.innerHTML = posts.map((post) => `<button type="button" class="writer-post" data-post-id="${post.id}"><span>${window.Blog.escapeHtml(post.title)}</span><small>${post.status === "published" ? "Published" : "Draft"} · ${new Date(post.updated_at).toLocaleDateString()}</small></button>`).join("");
  };
  const loadPosts = async () => {
    const { data, error } = await client.from("blog_posts").select("id,title,slug,excerpt,category,read_minutes,body,status,published_at,updated_at").order("updated_at", { ascending: false });
    if (error) { status(error.message, true); return; } posts = data || []; renderLibrary();
  };
  const persist = async (publish) => {
    if (!postForm.reportValidity()) return;
    const values = formData(); const now = new Date().toISOString(); const current = posts.find((post) => post.id === values.id);
    const payload = {
      title: values.title.trim(), slug: window.Blog.slugify(values.slug || values.title),
      excerpt: values.excerpt.trim() || values.body.trim().replace(/[#*_>`\[\]()]/g, "").slice(0, 220), category: values.category.trim() || "Field note",
      read_minutes: Math.max(1, Math.min(60, Number(values.read_minutes) || 5)), body: values.body.trim(),
      status: publish ? "published" : (current?.status || "draft"), published_at: publish ? (current?.published_at || now) : (current?.published_at || null),
      updated_at: now, author_id: session.user.id,
    };
    status(publish ? "Publishing…" : "Saving draft…");
    const query = values.id ? client.from("blog_posts").update(payload).eq("id", values.id).select().single() : client.from("blog_posts").insert(payload).select().single();
    const { data, error } = await query;
    if (error) { status(error.message, true); return; }
    postForm.elements.id.value = data.id; localStorage.removeItem("blog-local-draft"); status(publish ? "Published — it is live in Notes." : "Draft saved."); await loadPosts();
  };
  const showSession = async (nextSession) => {
    session = nextSession;
    const isOwner = session?.user?.email?.toLowerCase() === window.Blog.config.adminEmail.toLowerCase();
    authPanel.hidden = Boolean(isOwner); shell.hidden = !isOwner;
    if (session && !isOwner) { authStatus.textContent = "This account is not allowed to publish."; await client.auth.signOut(); return; }
    if (isOwner) {
      await loadPosts();
      const localDraft = localStorage.getItem("blog-local-draft");
      if (localDraft && !postForm.elements.id.value) {
        try { const draft = JSON.parse(localDraft); ["title", "slug", "excerpt", "category", "read_minutes", "body"].forEach((key) => { postForm.elements[key].value = draft[key] || ""; }); updatePreview(); status("Recovered your local draft."); }
        catch { localStorage.removeItem("blog-local-draft"); }
      }
    }
  };
  if (!window.Blog.configured) { authStatus.textContent = "The publishing database is not connected yet."; loginForm.querySelector("button").disabled = true; return; }
  client = window.Blog.createClient();
  client.auth.getSession().then(({ data }) => showSession(data.session));
  client.auth.onAuthStateChange((_event, nextSession) => {
    window.setTimeout(() => showSession(nextSession), 0);
  });
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault(); authStatus.textContent = "Sending secure link…"; const redirectTo = `${location.origin}${location.pathname}`;
    const { error } = await client.auth.signInWithOtp({ email: window.Blog.config.adminEmail, options: { emailRedirectTo: redirectTo, shouldCreateUser: true } });
    authStatus.textContent = error ? error.message : "Check your email and open the sign-in link.";
  });
  postForm.addEventListener("input", (event) => { if (event.target.name === "slug") slugWasEdited = true; if (event.target.name === "title" && !slugWasEdited) postForm.elements.slug.value = window.Blog.slugify(event.target.value); updatePreview(); });
  postsMount.addEventListener("click", (event) => { const button = event.target.closest("[data-post-id]"); if (!button) return; const post = posts.find((item) => item.id === button.dataset.postId); if (post) loadIntoForm(post); });
  document.querySelector("[data-new-post]").addEventListener("click", resetForm);
  document.querySelector("[data-save-draft]").addEventListener("click", () => persist(false));
  document.querySelector("[data-publish]").addEventListener("click", () => persist(true));
  document.querySelector("[data-sign-out]").addEventListener("click", () => client.auth.signOut());
  updatePreview();
})();
