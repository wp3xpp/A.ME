(() => {
  const dict = {
    en: {
      navFeatures: "Capabilities",
      navCompare: "Why A.ME",
      navDownload: "Download",
      navChangelog: "Changelog",
      navGetApp: "Download",
      heroBadgeText: "macOS Apple Silicon · Edge auto-updates live",
      heroTitle: 'Turn every machine you own<br /><span class="hero-title-muted">into one coding agent swarm.</span>',
      heroSub: "A.ME unites Antigravity, Codex, and Claude Code across your MacBook, Mac mini, and Linux servers — with live quota routing, isolated Work-Cell swarms, and zero-interruption background nodes.",
      heroDownloadCta: "Download for macOS",
      heroSecondaryCta: "Release Notes",
      ecoLabel: "Works natively with",
      mockBotsLabel: "Resident Bots",
      mockProjectsLabel: "Projects",
      stage0Title: "API v3 Migration · 4 parallel worktrees",
      story0: "Work-Cell Swarm",
      story1: "Quota-Aware Routing",
      story2: "24/7 Resident Bots",
      story3: "Zero-Downtime Sidecar",
      capEyebrow: "Architecture & Capabilities",
      capTitle: "Engineered for real multi-machine agent fleets",
      capSub: "Every subsystem is designed around long-running autonomous work: quota headroom, isolated worktrees, live coordination, and zero dropped turns.",
      b1Title: "Cross-Machine, Quota-Aware Placement",
      b1Body: "Connect your MacBook, always-on Mac mini, and Linux boxes in seconds. A.ME continuously probes model-group quotas across Antigravity, Codex, and Claude Code — automatically routing every new worker to the node with the highest headroom and cached repo.",
      b2Title: "Work-Cell Swarms & Git Worktrees",
      b2Body: "Every spawned worker gets its own clean Git worktree and branch — zero file collisions. Watch live hexagonal cell topology, message boards, and rendered Mermaid diagrams as tasks finish.",
      b2Caption: "Orphan worktrees are garbage-collected automatically after merge.",
      b3Title: "Detached Node & Resident Bots",
      b3Body: "Your local mesh node runs detached with an automatic restart watchdog. Quit the UI or apply an update anytime without aborting long-running turns, while cron bots guard your repos 24/7.",
      b4Title: "Native mesh CLI & External Skill Sync",
      b4Body: "A.ME automatically installs and syncs the mesh CLI and AgentMesh Skill into Antigravity, Codex, and Claude Code — so even external terminal sessions can discover nodes, spawn remote workers, and exchange A2A messages.",
      cmpEyebrow: "Why Switch",
      cmpTitle: "Built for when one machine and one terminal stop scaling",
      cmpBeforeTitle: "Single-machine workflow",
      cmpAfterTitle: "With A.ME",
      cmpB1: "One laptop runs hot juggling 5 parallel builds and tests",
      cmpB2: "Hit a 5-hour rate limit on one account and stall completely",
      cmpB3: "Context-switch across scattered SSH windows and terminal tabs",
      cmpB4: "Restarting or updating your IDE kills in-flight autonomous tasks",
      cmpA1: "Offload heavy waves to your Mac mini or Linux box while your laptop stays quiet",
      cmpA2: "Automatic routing across Antigravity, Codex, and Claude accounts by live headroom",
      cmpA3: "One unified Work-Cell swarm view with A2A message board, approvals, and diffs",
      cmpA4: "Detached background node keeps every running agent alive across UI restarts",
      dlEyebrow: "Download A.ME",
      dlTitle: "Ready for macOS Apple Silicon",
      dlSub: "macOS 13+ (M1 / M2 / M3 / M4) · SHA-256 verified · Built-in atomic updates via amesh.dev.",
      downloadDmg: "Download .dmg",
      downloadZip: "Archive (.zip)",
      dlVerifyToggle: "First-launch tip & SHA-256 checksum",
      dlGatekeeperNote: "If macOS Gatekeeper prompts on this preview build, run once after moving A.ME.app to Applications:",
      feedTitle: "Dual-Feed Auto-Updates",
      feedSub: "Clients receive verified updates over Cloudflare Edge by default, or switch in one click to your self-hosted Control Plane for air-gapped LAN clusters.",
      viewChangelog: "View full changelog",
      roadmapNote: "macOS Intel, Linux (AppImage / .deb), and Windows installers are tracked on our release pipeline.",
      roadmapLink: "Check latest builds →",
      finalTitle: "Give your coding agents a real mesh.",
      finalSub: "Start on one Mac in 60 seconds, then pair every spare machine you own.",
      copy: "Copy",
      copied: "Copied",
      clEyebrow: "Release History",
      clTitle: "Changelog",
      clSub: "Every A.ME desktop release, verified checksum, and direct edge download.",
      clLoading: "Loading releases…",
      clEmpty: "No releases published yet.",
    },
    zh: {
      navFeatures: "核心能力",
      navCompare: "为什么用 A.ME",
      navDownload: "下载",
      navChangelog: "更新日志",
      navGetApp: "下载客户端",
      heroBadgeText: "macOS Apple Silicon · 边缘自动更新已就绪",
      heroTitle: '把你手头的每台电脑，<br /><span class="hero-title-muted">织成一支 AI 编程蜂群。</span>',
      heroSub: "A.ME 将 MacBook、Mac mini 与 Linux 主机上的 Antigravity、Codex、Claude Code 连成统一算力网——按实时模型额度自动调度、独立 Git worktree 蜂群并行、脱离界面的后台节点零中断运行。",
      heroDownloadCta: "下载 macOS 版",
      heroSecondaryCta: "查看更新日志",
      ecoLabel: "原生协同生态",
      mockBotsLabel: "常驻 BOTS",
      mockProjectsLabel: "项目",
      stage0Title: "API v3 零停机迁移 · 4 个并行 Worktree",
      story0: "工作细胞蜂群",
      story1: "实时额度路由",
      story2: "24/7 常驻 Bot",
      story3: "零中断后台节点",
      capEyebrow: "架构与核心能力",
      capTitle: "为真实的多机 Agent 舰队而生",
      capSub: "每一个子系统都围绕长时自主开发打磨：实时配额余量、隔离工作树、实时协同消息与零中断热更新。",
      b1Title: "跨机多引擎，按实时额度自动落点",
      b1Body: "秒级接入你的 MacBook、常驻 Mac mini 与 Linux 服务器。A.ME 持续探测 Antigravity、Codex 与 Claude Code 的模型组剩余额度，自动把新任务路由到余量最足、已有代码缓存的节点。",
      b2Title: "工作细胞蜂群 & 独立 Git Worktree",
      b2Body: "每个并行 Worker 自动分配干净的独立 worktree 与分支，彻底告别代码冲突。通过六边形工作细胞拓扑、实时消息板与内联 Mermaid 架构图一眼掌握全局进度。",
      b2Caption: "任务合并归档后，孤立 worktree 会自动清理回收。",
      b3Title: "脱离界面的后台节点 & 常驻 Bot",
      b3Body: "本机节点独立于桌面界面运行并自带守护看门狗——随时退出客户端或重启更新，都不会打断正在执行的 Agent；同时支持 Cron 定时常驻巡检 Bot。",
      b4Title: "原生 mesh 命令行 & Skill 自动同步",
      b4Body: "启动即自动安装并同步内置 mesh CLI 与 AgentMesh Skill 到 Antigravity、Codex 与 Claude Code，让你在外部终端会话里也能原生发现集群、跨机拉起 Worker 与收发 A2A 消息。",
      cmpEyebrow: "为什么切换",
      cmpTitle: "当一台电脑、一个终端窗口开始不够用时",
      cmpBeforeTitle: "传统单机模式",
      cmpAfterTitle: "使用 A.ME",
      cmpB1: "一台笔记本同时跑 5 个构建与测试，风扇起飞卡顿",
      cmpB2: "单个账号撞到 5 小时限流，整条研发流水线干等",
      cmpB3: "在七八个 SSH 与终端窗口之间反复切换找进度",
      cmpB4: "重启或升级客户端，跑了一半的长任务直接中断",
      cmpA1: "重活交给常驻 Mac mini / Linux 节点，笔记本保持安静流畅",
      cmpA2: "Antigravity、Codex、Claude 多机多账号按剩余额度自动分流",
      cmpA3: "一屏工作细胞蜂群、消息板、审批收件箱与代码变更总览",
      cmpA4: "后台节点与桌面 UI 解耦，关闭窗口或热更新 0 中断",
      dlEyebrow: "下载 A.ME",
      dlTitle: "现已支持 macOS Apple Silicon",
      dlSub: "macOS 13+ (M1 / M2 / M3 / M4) · SHA-256 完整性校验 · 通过 amesh.dev 自动原子更新。",
      downloadDmg: "下载 .dmg 安装包",
      downloadZip: "下载 .zip 归档",
      dlVerifyToggle: "首次打开提示与 SHA-256 校验值",
      dlGatekeeperNote: "预览版暂未接入 Apple 公证；拖入「应用程序」后如遇系统提示，执行一次即可：",
      feedTitle: "双源自动更新",
      feedSub: "默认走 Cloudflare 全球边缘加速与 SHA-256 校验；自建团队也可在客户端设置里一键切到当前控制平面内网分发。",
      viewChangelog: "查看完整更新日志",
      roadmapNote: "macOS Intel、Linux（AppImage / .deb）与 Windows 安装包将随多架构 CI 陆续发布。",
      roadmapLink: "查看全部版本 →",
      finalTitle: "给你的编程 Agent 一张真正的算力网。",
      finalSub: "60 秒在单台 Mac 上跑起来，再把闲置机器逐台接入。",
      copy: "复制",
      copied: "已复制",
      clEyebrow: "版本历史",
      clTitle: "更新日志",
      clSub: "A.ME 桌面端所有版本的更新记录、校验值与边缘直链下载。",
      clLoading: "正在加载版本列表…",
      clEmpty: "暂未发布版本。",
    },
  };

  const cliSamples = {
    discover: `<span class="cli-prompt">$</span> <span class="cli-key">mesh discover --json</span>\n{\n  "scheduling_hint": "<span class="cli-ok">Mac mini has highest Codex (88%) &amp; AGY (96%) headroom</span>",\n  "nodes": [\n    { "name": "Mac mini", "status": "online", "slots": "2/10" },\n    { "name": "MacBook",  "status": "online", "slots": "1/10", "sharing": "collab_only" }\n  ]\n}`,
    spawn: `<span class="cli-prompt">$</span> <span class="cli-key">mesh spawn --engine codex --project acme-core --task "Add retry backoff"</span>\n<span class="cli-ok">✓</span> Placed on <strong>Mac mini</strong> (headroom +14%, repo cached)\n  agent_id:  wkr-9c4f21a8\n  worktree:  ~/.agentmesh/worktrees/wkr-9c4f21a8 (branch: alex/wkr-9c4f21a8)`,
    ask: `<span class="cli-prompt">$</span> <span class="cli-key">mesh ask --to ci-watchdog "Verify staging latency after PR #412"</span>\n<span class="cli-ok">✓</span> Delivered via real-time A2A hook (inbox_hint pushed)\n  reply: "p99 42ms, 0 error logs in last 30m — safe to release."`,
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
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark");
  applyLang(lang);

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(lang === "zh" ? "en" : "zh");
  });
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // 4-step auto-advancing hero stage
  const stageWrap = document.getElementById("hero-stage");
  const storyBtns = Array.from(document.querySelectorAll("[data-story-btn]"));
  const storyPanels = Array.from(document.querySelectorAll("[data-story-panel]"));
  let currentStep = 0;
  let storyTimer = null;
  let paused = false;

  function setStoryStep(index) {
    currentStep = ((index % 4) + 4) % 4;
    storyBtns.forEach((btn, i) => {
      btn.classList.remove("active");
      void btn.offsetWidth; // restart progress bar animation cleanly
      if (i === currentStep) btn.classList.add("active");
    });
    storyPanels.forEach((panel, i) => {
      panel.classList.toggle("active", i === currentStep);
    });
  }

  function scheduleStory() {
    if (storyTimer) clearInterval(storyTimer);
    if (!storyBtns.length) return;
    storyTimer = setInterval(() => {
      if (!paused) setStoryStep(currentStep + 1);
    }, 5000);
  }

  if (stageWrap && storyBtns.length) {
    storyBtns.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        setStoryStep(i);
        scheduleStory();
      });
    });
    stageWrap.addEventListener("mouseenter", () => {
      paused = true;
      stageWrap.classList.add("paused");
    });
    stageWrap.addEventListener("mouseleave", () => {
      paused = false;
      stageWrap.classList.remove("paused");
    });
    scheduleStory();
  }

  // Interactive CLI widget
  const cliOutput = document.getElementById("cli-output");
  const cliTabs = Array.from(document.querySelectorAll("[data-cli-tab]"));
  function setCliTab(name) {
    if (!cliOutput || !cliSamples[name]) return;
    cliOutput.innerHTML = cliSamples[name];
    cliTabs.forEach(btn => btn.classList.toggle("active", btn.getAttribute("data-cli-tab") === name));
  }
  if (cliTabs.length) {
    cliTabs.forEach(btn => btn.addEventListener("click", () => setCliTab(btn.getAttribute("data-cli-tab"))));
    setCliTab("discover");
  }

  // Copy buttons
  function wireCopy(btn, getText) {
    btn.addEventListener("click", async () => {
      const text = getText();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = dict[lang].copied;
        setTimeout(() => { btn.textContent = dict[lang].copy; }, 1600);
      } catch {}
    });
  }
  document.querySelectorAll("[data-copy]").forEach(btn => {
    wireCopy(btn, () => btn.getAttribute("data-copy") || "");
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
      if (!line) { if (inList) { out.push("</ul>"); inList = false; } continue; }
      if (line.startsWith("### ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h3>${inline(line.slice(4))}</h3>`); }
      else if (line.startsWith("## ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h2>${inline(line.slice(3))}</h2>`); }
      else if (line.startsWith("> ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); }
      else if (line.startsWith("- ") || line.startsWith("* ")) {
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push(`<li>${inline(line.slice(2))}</li>`);
      } else { if (inList) { out.push("</ul>"); inList = false; } out.push(`<p>${inline(line)}</p>`); }
    }
    if (inList) out.push("</ul>");
    return out.join("\n");
  }

  async function hydrateLatest() {
    try {
      const resp = await fetch("/updates/latest.json");
      if (!resp.ok) return;
      const manifest = await resp.json();
      const ver = manifest.version ? `v${manifest.version}` : "";
      if (ver) {
        for (const id of ["hero-version-tag", "hero-btn-ver"]) {
          const el = document.getElementById(id);
          if (el) el.textContent = ver;
        }
      }
      const arm = manifest.platforms?.["darwin-arm64"];
      const dmgUrl = manifest.downloads?.["darwin-arm64"] || (ver ? `/updates/download/${ver}/A.ME-${manifest.version}-arm64.dmg` : "");
      for (const id of ["primary-download-btn", "dl-mac-arm64-dmg", "final-download-btn"]) {
        const el = document.getElementById(id);
        if (el && dmgUrl) el.setAttribute("href", dmgUrl);
      }
      const zipLink = document.getElementById("dl-mac-arm64-zip");
      if (zipLink && arm?.url) zipLink.setAttribute("href", arm.url);

      if (arm?.sha256) {
        const shaBox = document.getElementById("sha-box");
        const shaVal = document.getElementById("sha-value");
        const shaBtn = document.getElementById("sha-copy-btn");
        if (shaBox && shaVal) {
          shaVal.textContent = `SHA-256 (.zip): ${arm.sha256}`;
          shaBox.style.display = "flex";
          if (shaBtn) wireCopy(shaBtn, () => arm.sha256);
        }
      }
    } catch {}
  }

  async function hydrateChangelog() {
    const root = document.getElementById("changelog-root");
    if (!root) return;
    try {
      let releases = [];
      const resp = await fetch("/updates/releases.json");
      if (resp.ok) releases = await resp.json();
      if (!Array.isArray(releases) || releases.length === 0) {
        root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--text-muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
        return;
      }
      root.innerHTML = releases.map(rel => {
        const date = rel.publishedAt ? new Date(rel.publishedAt).toISOString().slice(0, 10) : "";
        const assetsHtml = (rel.assets || [])
          .filter(a => a && a.name && !a.name.endsWith(".blockmap"))
          .map(a => `<a class="btn" style="height:32px;font-size:12px;padding:0 11px" href="${escapeHtml(a.url)}">${escapeHtml(a.name)}${a.size ? ` · ${formatSize(a.size)}` : ""}</a>`)
          .join("");
        return `
          <article class="release-card">
            <div class="release-head">
              <h2>${escapeHtml(rel.name || rel.tag)}</h2>
              <div style="display:flex;gap:8px;align-items:center">
                ${rel.prerelease ? '<span class="status-chip">Beta</span>' : '<span class="status-chip green">Stable</span>'}
                ${date ? `<span class="tnum" style="color:var(--text-muted);font-size:12.5px;font-family:var(--mono)">${escapeHtml(date)}</span>` : ""}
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
