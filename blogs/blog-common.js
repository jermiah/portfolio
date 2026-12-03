(() => {
  const config = window.BLOG_CONFIG || {};
  const configured = /^https:\/\/.+\.supabase\.co$/.test(config.supabaseUrl || "") && /^(sb_publishable_|eyJ)/.test(config.supabasePublishableKey || "");
  const escapeHtml = (value = "") => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  const slugify = (value = "") => String(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 180);
  const inlineMarkdown = (source = "") => {
    let text = escapeHtml(source);
    text = text.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
    return text;
  };
  const renderMarkdown = (source = "") => {
    const lines = String(source).replace(/\r\n?/g, "\n").split("\n");
    const html = []; let paragraph = []; let inList = false; let inCode = false; let codeLines = [];
    const flushParagraph = () => { if (paragraph.length) { html.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`); paragraph = []; } };
    const closeList = () => { if (inList) { html.push("</ul>"); inList = false; } };
    lines.forEach((line) => {
      if (line.trim().startsWith("```")) { flushParagraph(); closeList(); if (inCode) { html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`); codeLines = []; } inCode = !inCode; return; }
      if (inCode) { codeLines.push(line); return; }
      if (!line.trim()) { flushParagraph(); closeList(); return; }
      const heading = line.match(/^(#{1,3})\s+(.+)$/);
      if (heading) { flushParagraph(); closeList(); const level = heading[1].length + 1; html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`); return; }
      const listItem = line.match(/^[-*]\s+(.+)$/);
      if (listItem) { flushParagraph(); if (!inList) { html.push("<ul>"); inList = true; } html.push(`<li>${inlineMarkdown(listItem[1])}</li>`); return; }
      const quote = line.match(/^>\s?(.+)$/);
      if (quote) { flushParagraph(); closeList(); html.push(`<blockquote>${inlineMarkdown(quote[1])}</blockquote>`); return; }
      paragraph.push(line.trim());
    });
    flushParagraph(); closeList(); if (inCode && codeLines.length) html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    return html.join("\n");
  };
  const formatDate = (value) => new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
  const createClient = () => !configured || !window.supabase?.createClient ? null : window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey);
  window.Blog = Object.freeze({ config, configured, createClient, escapeHtml, formatDate, renderMarkdown, slugify });
})();
