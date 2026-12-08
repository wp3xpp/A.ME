(() => {
  const dict = {
    en: {
      navFeatures: "Features",
      navQuickStart: "Quick Start",
      navDownload: "Download",
      navChangelog: "Changelog",
      navGetApp: "Download",
      heroPillText: "Available for macOS · Live auto-updates via amesh.dev",
      heroTitle: 'One Workspace.<br /><span class="accent">Every Machine. Every Agent.</span>',
      heroSub: "A.ME unites Antigravity, Codex, and Claude Code across your MacBook, Mac mini, and Linux hosts — with quota-aware scheduling, visual Work-Cell swarms, and always-on resident bots.",
      heroDownloadMac: "Download for macOS (Apple Silicon)",
      heroChangelog: "View Changelog",
      heroAllPlatforms: "All platforms & checksums",
      tabSwarm: "Swarm Topology",
      tabQuota: "Quota Routing",
      tabBots: "Resident Bots",
      mockBotsLabel: "Resident Bots",
      mockProjectsLabel: "Projects",
      mockSwarmTitle: "Zero-Downtime API v3 Migration (3/4 Waves Done)",
      featuresEyebrow: "Built for Multi-Machine Workflows",
      featuresTitle: "Everything your coding agents need to work as a team",
      featuresSub: "Stop juggling terminal tabs, SSH windows, and rate-limited accounts. A.ME turns every machine you own into one coordinated agent mesh.",
      feat1Title: "Cross-Machine, Multi-Engine Pool",
      feat1Body: "Pair your MacBook, Mac mini, and Linux servers over LAN or Tailscale. Schedule Antigravity, Codex, and Claude Code automatically based on live model-group quota headroom and slot availability.",
      feat2Title: "Work-Cell Swarm Collaboration",
      feat2Body: "Spawn a coordinator that delegates waves of parallel workers in isolated Git worktrees. Track real-time A2A message flow, hexagonal topology, Boss progress, and inline Mermaid architecture diagrams.",
      feat3Title: "Resident Bots & Detached Sidecar",
      feat3Body: "Keep specialized ops and review bots running 24/7 with cron schedules. The local node runs detached from the UI so you can close or auto-update A.ME without killing active agent turns.",
      feat4Title: "Zero-Friction CLI & Skill Sync",
      feat4Body: "A.ME automatically installs and updates the bundled mesh CLI and AgentMesh Skill, letting external Antigravity, Codex, and Claude Code sessions discover and invoke your cluster natively.",
      qsEyebrow: "Up and Running in 60 Seconds",
      qsTitle: "Start locally, scale to every machine you own",
      qs1Title: "Install A.ME Desktop",
      qs1Body: "Drag A.ME.app into Applications. It automatically discovers your logged-in Antigravity, Codex, and Claude Code engines.",
      qs2Title: "Pair a Second Machine",
      qs2Body: "Click “Pair Node” in Cluster Hub to generate a one-time join command for your Mac mini or Linux workstation.",
      qs3Title: "Dispatch Parallel Tasks",
      qs3Body: "Pick a project, start a Coordinator or Resident Bot, and let A.ME route work across nodes and engines automatically.",
      dlEyebrow: "Downloads",
      dlTitle: "Get the latest release of A.ME",
      dlSub: "All packages include SHA-256 verification and automatic in-app updates.",
      downloadDmg: "Download .dmg",
      downloadZip: "Download .zip",
      viewReleases: "View Releases",
      feedTitle: "Official Auto-Update Feed",
      feedSub: "Served globally over Cloudflare Edge with SHA-256 integrity verification. Self-hosted teams can also mirror directly to their Control Plane.",
      copy: "Copy",
      copied: "Copied",
      clEyebrow: "Release History",
      clTitle: "Changelog",
      clSub: "Every A.ME desktop release, verified checksum, and direct download link.",
      clLoading: "Loading releases…",
      clEmpty: "No releases published yet.",
    },
    zh: {
      navFeatures: "核心亮点",
      navQuickStart: "快速上手",
      navDownload: "下载",
      navChangelog: "更新日志",
      navGetApp: "下载客户端",
      heroPillText: "支持 macOS · 通过 amesh.dev 全球边缘自动更新",
      heroTitle: '一个工作台。<br /><span class="accent">调度每台机器上的每个 Agent。</span>',
      heroSub: "A.ME 将 MacBook、Mac mini 与 Linux 主机上的 Antigravity、Codex、Claude Code 织成一张算力网——按实时模型额度自动调度，可视化工作细胞蜂群协作，常驻 Bot 全天候待命。",
      heroDownloadMac: "下载 macOS 版 (Apple Silicon)",
      heroChangelog: "查看更新日志",
      heroAllPlatforms: "全部平台与校验值",
      tabSwarm: "工作细胞蜂群",
      tabQuota: "跨机额度调度",
      tabBots: "常驻运维 Bot",
      mockBotsLabel: "常驻 BOTS",
      mockProjectsLabel: "项目",
      mockSwarmTitle: "API v3 零停机迁移（已完成 3/4 波次）",
      featuresEyebrow: "为多机并行研发而生",
      featuresTitle: "让你的所有编程 Agent 像一支协作团队一样工作",
      featuresSub: "告别零散终端、反复 SSH 与单账号限流。A.ME 把你手头的每一台电脑与服务器连成统一的 Agent 算力网格。",
      feat1Title: "跨机多引擎算力池",
      feat1Body: "通过局域网或 Tailscale 秒级接入 MacBook、Mac mini 与 Linux 服务器。自动按实时模型组剩余额度与并发槽位，智能路由 Antigravity、Codex 与 Claude Code。",
      feat2Title: "工作细胞蜂群协作视图",
      feat2Body: "由派活协调器在独立 Git worktree 中并行拉起多波 Worker，实时可视化六边形工作细胞拓扑、A2A 消息流、总进度血条与内联 Mermaid 架构图。",
      feat3Title: "常驻 Bot 与脱离界面的后台节点",
      feat3Body: "通过 Cron 定时巡检与常驻运维 Bot 实现 24/7 值守。本机节点与桌面界面解耦运行，随时关闭或热更新客户端也不会中断正在执行的任务。",
      feat4Title: "零配置 CLI 与 Skill 自动同步",
      feat4Body: "启动即自动维护内置 mesh 命令行与 Skill，让外部 Antigravity、Codex 与 Claude Code 会话也能原生发现并跨机调用你的集群。",
      qsEyebrow: "60 秒上手",
      qsTitle: "从本机起步，随时扩展到你的每一台设备",
      qs1Title: "安装 A.ME 桌面客户端",
      qs1Body: "将 A.ME.app 拖入「应用程序」即可使用，启动自动探测本机已登录的 Antigravity、Codex 与 Claude Code 引擎。",
      qs2Title: "配对第二台机器",
      qs2Body: "在「集群工作台」点击配对节点，复制一次性命令到你的 Mac mini 或 Linux 服务器即可秒级入网。",
      qs3Title: "派发并行任务",
      qs3Body: "选择项目，启动派活协调器或常驻 Bot，交由 A.ME 按额度与代码缓存自动跨机编排交付。",
      dlEyebrow: "下载中心",
      dlTitle: "获取最新版 A.ME",
      dlSub: "所有安装包均提供 SHA-256 完整性校验，并内置客户端一键自动更新。",
      downloadDmg: "下载 .dmg 安装包",
      downloadZip: "下载 .zip 更新包",
      viewReleases: "查看全部版本",
      feedTitle: "官方自动更新源",
      feedSub: "通过 Cloudflare 全球边缘节点分发并进行 SHA-256 校验；自建团队也可在客户端设置中一键切换为控制平面更新源。",
      copy: "复制",
      copied: "已复制",
      clEyebrow: "版本历史",
      clTitle: "更新日志",
      clSub: "A.ME 桌面端所有正式版本的更新内容、直链下载与完整性校验信息。",
      clLoading: "正在加载版本列表…",
      clEmpty: "暂未发布版本。",
    },
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem("amesh.lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch {}
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  let lang = getInitialLang();

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("amesh.lang", next); } catch {}
    const table = dict[next];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key && table[key]) el.textContent = table[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (key && table[key]) el.innerHTML = table[key];
    });
    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = next === "zh" ? "EN" : "中文";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("amesh.theme", theme); } catch {}
  }

  const savedTheme = (() => {
    try { return localStorage.getItem("amesh.theme"); } catch { return null; }
  })();
  const initialTheme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);
  applyLang(lang);

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(lang === "zh" ? "en" : "zh");
  });

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // Preview tabs
  document.querySelectorAll("[data-preview-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-preview-tab");
      document.querySelectorAll("[data-preview-tab]").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll("[data-preview-panel]").forEach(p => {
        p.classList.toggle("active", p.getAttribute("data-preview-panel") === target);
      });
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = dict[lang].copied;
        setTimeout(() => { btn.textContent = dict[lang].copy; }, 1600);
      } catch {}
    });
  });

  function formatSize(bytes) {
    if (!bytes || !Number.isFinite(bytes)) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inList = false;
    const inline = s => escapeHtml(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        if (inList) { out.push("</ul>"); inList = false; }
        continue;
      }
      if (line.startsWith("### ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<h3>${inline(line.slice(4))}</h3>`);
      } else if (line.startsWith("## ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<h2>${inline(line.slice(3))}</h2>`);
      } else if (line.startsWith("> ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`);
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push(`<li>${inline(line.slice(2))}</li>`);
      } else {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<p>${inline(line)}</p>`);
      }
    }
    if (inList) out.push("</ul>");
    return out.join("\n");
  }

  // Hydrate latest version & download links from /updates/latest.json
  async function hydrateLatest() {
    try {
      const resp = await fetch("/updates/latest.json");
      if (!resp.ok) return;
      const manifest = await resp.json();
      const ver = manifest.version ? `v${manifest.version}` : "";
      if (ver) {
        const tagEl = document.getElementById("hero-version-tag");
        if (tagEl) tagEl.textContent = ver;
      }
      const arm = manifest.platforms?.["darwin-arm64"];
      const dmgUrl = manifest.downloads?.["darwin-arm64"] || (ver ? `/updates/download/${ver}/A.ME-${manifest.version}-arm64.dmg` : "");
      const primaryBtn = document.getElementById("primary-download-btn");
      if (primaryBtn && dmgUrl) primaryBtn.setAttribute("href", dmgUrl);
      const dmgLink = document.getElementById("dl-mac-arm64-dmg");
      if (dmgLink && dmgUrl) dmgLink.setAttribute("href", dmgUrl);
      const zipLink = document.getElementById("dl-mac-arm64-zip");
      if (zipLink && arm?.url) zipLink.setAttribute("href", arm.url);

      const meta = document.getElementById("hero-file-meta");
      if (meta && arm) {
        const sizeStr = arm.size ? ` · ${formatSize(arm.size)}` : "";
        const shaStr = arm.sha256 ? ` · SHA-256 ${arm.sha256.slice(0, 10)}…` : "";
        meta.textContent = `${ver} · macOS 13+ (arm64)${sizeStr}${shaStr}`;
      }

      const mapPlatform = (key, btnId, metaId) => {
        const asset = manifest.platforms?.[key];
        const btn = document.getElementById(btnId);
        const m = document.getElementById(metaId);
        if (asset?.url && btn) {
          btn.setAttribute("href", asset.url);
          btn.classList.add("btn-primary");
          btn.textContent = `Download ${ver}`;
          if (m && asset.size) m.textContent = `${formatSize(asset.size)} · SHA-256 verified`;
        }
      };
      mapPlatform("darwin-x64", "dl-mac-x64-btn", "dl-mac-x64-meta");
      mapPlatform("linux-x64", "dl-linux-x64-btn", "dl-linux-x64-meta");
      mapPlatform("win32-x64", "dl-win-x64-btn", "dl-win-x64-meta");
    } catch {}
  }

  async function hydrateChangelog() {
    const root = document.getElementById("changelog-root");
    if (!root) return;
    try {
      let releases = [];
      const resp = await fetch("/updates/releases.json");
      if (resp.ok) {
        releases = await resp.json();
      } else {
        const fallback = await fetch("/updates/latest.json");
        if (fallback.ok) {
          const latest = await fallback.json();
          releases = [{
            tag: `v${latest.version}`,
            name: `A.ME v${latest.version}`,
            publishedAt: latest.releaseDate,
            prerelease: latest.channel === "beta",
            body: latest.notes || "",
            assets: Object.entries(latest.platforms || {}).map(([platform, info]) => ({
              name: `${platform} (${info.kind || "archive"})`,
              url: info.url,
              size: info.size,
            })),
          }];
        }
      }
      if (!Array.isArray(releases) || releases.length === 0) {
        root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--text-muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
        return;
      }
      root.innerHTML = releases.map(rel => {
        const date = rel.publishedAt ? new Date(rel.publishedAt).toISOString().slice(0, 10) : "";
        const assetsHtml = (rel.assets || [])
          .filter(a => a && a.name && !a.name.endsWith(".blockmap"))
          .map(a => `<a class="btn" style="font-size:12.5px;padding:6px 11px" href="${escapeHtml(a.url)}">${escapeHtml(a.name)}${a.size ? ` · ${formatSize(a.size)}` : ""}</a>`)
          .join("");
        return `
          <article class="release-card">
            <div class="release-head">
              <h2>${escapeHtml(rel.name || rel.tag)}</h2>
              <div style="display:flex;gap:8px;align-items:center">
                ${rel.prerelease ? '<span class="badge">Beta</span>' : '<span class="badge green">Stable</span>'}
                ${date ? `<span style="color:var(--text-muted);font-size:12.5px;font-family:var(--mono)">${escapeHtml(date)}</span>` : ""}
              </div>
            </div>
            <div class="release-body">${renderMarkdown(rel.body)}</div>
            ${assetsHtml ? `<div class="release-assets">${assetsHtml}</div>` : ""}
          </article>
        `;
      }).join("");
    } catch {
      root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--text-muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
    }
  }

  void hydrateLatest();
  if (document.body.getAttribute("data-page") === "changelog") {
    void hydrateChangelog();
  }
})();
