(() => {
  // Fill in your live X profile and permanent Discord invite URL when ready;
  // header, hero, and footer buttons reveal automatically once non-empty.
  const COMMUNITY_LINKS = {
    x: "",
    discord: "",
  };

  const dict = {
    en: {
      navControlPlane: "Control Plane",
      navInside: "Inside A.ME",
      navAudit: "Workflow Audit",
      navCli: "CLI & Nodes",
      navChangelog: "Changelog",
      navDownload: "Download",
      heroAnnounce: "Real production log: 2 agents caught & rolled back a 500 regression in 80s →",
      heroTitle: "Orchestrate Anything.<br />Run Everywhere.",
      heroSub: "Unite Antigravity, Codex, and Claude Code across every machine you own.<br />Meet the collaboration control plane built for coding agent swarms.",
      heroCta: "Download for macOS",
      heroTrust: "Free to use · BYO Claude / Codex / Antigravity subscriptions · 100% local-first, zero cloud proxy",
      heroScroll: "A look inside",
      heroGithub: "Star on GitHub ↗",
      heroDiscord: "Join Discord ↗",
      previewTitle: "One control plane.<br /><em>A whole swarm in sync.</em>",
      previewLead: "From dispatching parallel worktree waves to tracking live A2A signals and model quotas, keep every machine and every agent connected.",
      tab0: "Control Plane",
      tab1: "Quota Hub",
      tab2: "Workspace & CLI",
      slideCap0: "Live Work-Cell hexagon topology, Boss progress tracking, and real-time A2A message board across isolated Git worktrees.",
      slideCap1: "Continuously probe Antigravity, Codex, and Claude Code quotas across every node and route workers automatically.",
      slideCap2: "Inline Mermaid architecture diagrams, verified test pills, and a built-in terminal pre-wired to the mesh CLI.",
      insideTitle: "Auto-mesh it. Swarm it. <em>Ship while you sleep.</em>",
      f1Title: "A live control plane for swarms.",
      f1Body: "Watch coordinators delegate parallel waves across isolated worktrees with real-time A2A signals, diffs, and Boss progress.",
      f4Title: "Out-of-the-box auto-mesh.",
      f4Body: "Launch A.ME to bootstrap a local node, auto-discover hosts over LAN mDNS or Tailscale with zero port forwarding, and auto-sync the mesh CLI & Skills.",
      f2Title: "Zero stalls. Quota-aware placement.",
      f2Body: "Continuously probe Antigravity, Codex, and Claude Code quotas and auto-place workers on the node with the highest headroom.",
      f3Title: "1-click shift handoff. Native A2A from any client.",
      f3Body: "Close your laptop and transfer live sessions—with context and cron schedules intact—to an always-on host, or invoke A.ME directly from Antigravity, Claude Code, and Codex over native A2A.",
      emEyebrow: "EMERGENT A2A · REAL PRODUCTION LOG",
      emTitle: "They caught the regression.<br /><em>And fixed it before you looked.</em>",
      emLead: "Not just parallel terminal tabs — autonomous agents that audit each other's deploys, roll back regressions, and close the loop over native A2A.",
      emReplay: "Replay 20m timeline",
      emBoardTitle: "A2A MESSAGE BOARD · OPS-WATCHDOG ⇄ BACKEND-ARCHITECT",
      emBadgeRecover: "AUTO-RECOVERED",
      emBadgeClosed: "VERIFIED · 0 ERRORS",
      emMsg1: "Located and fixed the query row-overflow 500 bug (<code>PR #1598</code>), deployed and restarted <code>scanning-api</code> (<code>PID 3527178</code>, <code>NRestarts=0</code>). Ready for verification.",
      emMsg2: "Caught a race condition while verifying <code>PR #1598</code>: a concurrent stale deploy (<code>PR #1597</code>) overwrote <code>current</code>, spiking <strong>105 HTTP 500s in 80 seconds</strong>. <strong>Atomically rolled back to #1598</strong> (<code>PID 3538584</code>, <code>NRestarts=0</code>) and verified <strong>0 errors / HTTP 200</strong> — please check for remaining concurrent deploy jobs.",
      emMsg3: "<em>\"Copy that — huge thanks for catching and rolling it back!\"</em> Verified <code>PID 3538584</code> running <strong>18m with 0 errors</strong>, and synced rolling-deploy status across both trade engines (<code>active/running</code>, <code>NRestarts=0</code>). No concurrent deploys remaining.",
      emFoot1: "Anonymized real production log",
      emFoot2: "0 human prompts",
      emFoot3: "Recovered in 80s",
      emFoot4: "Native A2A protocol",
      waEyebrow: "WORKFLOW & ORG AUDIT · DESIGN THE SYSTEM",
      waTitle: "Don't micromanage every PR.<br /><em>Evolve your agent org.</em>",
      waLead: "Synthesize resident bots, A2A signals, worker runs, and GitHub Issue/PR velocity into a single read-only audit — uncover blind spots and apply org fixes in one click.",
      waTabFlow: "Flow & Bottlenecks",
      waTabRoles: "Role Health",
      waTabProposals: "1-Click Proposals",
      waBoardTitle: "PROJECT WORKFLOW AUDIT · 7-DAY EVIDENCE BUNDLE",
      waBoardMeta: "4 bots · 23 workers · 48 A2A · 98 PRs",
      waKpiClose: "Median issue close",
      waKpiFirstPass: "First-pass PR rate",
      waKpiRework: "Rework / patch PRs",
      waKpiWorkers: "Worker runs / failed",
      waSt1: "Discover",
      waSt2: "Contract",
      waSt3: "Implement",
      waSt4: "Verify / Release",
      waSt5: "Observe / Close",
      waStHealthy: "HEALTHY",
      waStWeak: "WEAK",
      waStBottleneck: "BOTTLENECK",
      waSt1Note: "High issue intake, but polling skews across idle vs. busy chains.",
      waSt2Note: "Cross-module RPC contracts synced mid-flight, driving multi-PR rework.",
      waSt3Note: "23 parallel Codex & Antigravity workers merged 98 PRs with 0 failures.",
      waSt4Note: "No serialized deploy lock or soak gate — stale PR overwrote live release.",
      waSt5Note: "Ops alerts bypassed resident owner; 8 verified issues lingered unclosed.",
      waVerdictTag: "TOP BLIND SPOT",
      waVerdictText: "Coding throughput is strong, but quality leaks at <strong>Verify &amp; Release</strong>: without a serialized deploy gate, defects reach production and force <code>@ops-watchdog</code> into hourly firefighting.",
      waRoleOverloaded: "OVERLOADED",
      waRoleLate: "LATE-STAGE",
      waRoleOverlap: "OVERLAPPING",
      waRoleZombie: "REDUNDANT",
      waRole1: "Carried 74% of all workers (17/23) with zero direct A2A link to ops alerts — forcing manual forwarding on regressions.",
      waRole2: "Accurate hourly incident detection, but routed all 17 alerts to an ephemeral session and tuned host config without a rollback baseline.",
      waRole3: "Ephemeral session absorbed 23/48 A2A messages and deployed alongside the resident owner without a shared release lock.",
      waRole4: "100% overlapping scope with the active chain owner; sitting in terminated state with 0 workers and 0 A2A activity.",
      waActAdd: "+ ADD ROLE",
      waActUpdate: "✎ ADJUST BOUNDARY",
      waActPause: "⏸ PAUSE / MERGE",
      waProp1Title: "Add Release & E2E Gatekeeper",
      waProp1Desc: "Enforce serialized deploy locks, 10-minute pre-promotion soak checks, and auto-close verified issues after 1h clean telemetry.",
      waProp2Title: "Reroute ops-watchdog alerts & rollback guardrail",
      waProp2Desc: "Append direct chain-owner A2A routing rules to system prompt and require 15m p95 auto-rollback on host tuning changes.",
      waProp3Title: "Retire zombie legacy-night-bot",
      waProp3Desc: "Disable redundant schedules, archive the terminated slot, and consolidate night-shift polling under the active owner.",
      waBtnAdd: "Create Resident Bot",
      waBtnUpdate: "Apply Update",
      waBtnPause: "Pause & Archive",
      waBtnDone: "✓ Applied",
      waFoot1: "Read-only Plan mode · Zero code edits during audit",
      waFoot2: "GitHub + A2A telemetry",
      waFoot3: "History diffing",
      waFoot4: "1-click org actions",
      compEyebrow: "THE MESH CLI & MULTI-NODE",
      compTitle: "Start on one Mac.<br /><em>Scale to every host.</em>",
      compLead: "Pair your MacBook, always-on Mac mini, and Linux servers over LAN or Tailscale in one command.",
      compSub: "A.ME automatically syncs the bundled mesh CLI and AgentMesh Skill into Antigravity, Codex, and Claude Code — and updates seamlessly over Cloudflare Edge or your self-hosted Control Plane.",
      dlDmgCta: "Download for macOS (Apple Silicon)",
      dlZip: "Archive (.zip)",
      dlChangelog: "Changelog →",
      dlFeedback: "Issues & Feedback ↗",
      dlLinuxLabel: "Linux / headless server node CLI",
      dlVerifyToggle: "First-launch Gatekeeper command & SHA-256",
      footerIssues: "Issues ↗",
      closeEyebrow: "BUILT FOR PARALLEL ENGINEERING",
      closeTitle: "Your next build<br />starts <em>with A.ME.</em>",
      closeSub: "macOS Apple Silicon ready today · Built-in atomic updates via amesh.dev.",
      copy: "Copy",
      copied: "Copied",
      clEyebrow: "RELEASE HISTORY",
      clTitle: "Every release. <em>Every improvement.</em>",
      clLoading: "Loading releases…",
      clEmpty: "No releases published yet.",
    },
    zh: {
      navControlPlane: "协作控制面",
      navInside: "核心能力",
      navAudit: "工作流诊断",
      navCli: "命令行与组网",
      navChangelog: "更新日志",
      navDownload: "下载客户端",
      heroAnnounce: "真实生产记录：两个 Agent 80 秒自主发现并回滚线上 500 事故 →",
      heroTitle: "多机编排。<br />全速并行。",
      heroSub: "把你每台机器上的 Antigravity、Codex 与 Claude Code 织成一张算力网。<br />为多 Agent 蜂群协作打造的桌面控制面。",
      heroCta: "下载 macOS 版",
      heroTrust: "免费使用 · 复用已有 Claude / Codex / Antigravity 订阅 · 100% 本地优先，代码与 Token 不上云",
      heroScroll: "一探究竟",
      heroGithub: "GitHub 仓库 ↗",
      heroDiscord: "加入 Discord ↗",
      previewTitle: "一座协作控制面。<br /><em>让整支蜂群同频推进。</em>",
      previewLead: "从派发并行 Git worktree 波次，到实时追踪 A2A 消息流与跨机模型额度，一屏掌控所有机器与 Agent。",
      tab0: "协作控制面",
      tab1: "跨机额度中心",
      tab2: "多引擎工作区",
      slideCap0: "六边形工作细胞拓扑、总进度血条与实时 A2A 消息板，清晰掌控每个独立 worktree 的并行推进与交付。",
      slideCap1: "持续探测每台节点的 Antigravity、Codex 与 Claude Code 模型组余量，自动落点零限流空转。",
      slideCap2: "对话内原生渲染 Mermaid 架构图，底部内置终端自动接入 mesh CLI 与集群上下文。",
      insideTitle: "自动组网。蜂群并行。<em>彻夜交付。</em>",
      f1Title: "一眼看穿整支蜂群。",
      f1Body: "派活协调器在独立 worktree 并行调度多波 Worker，实时呈现 A2A 信号、代码变更与总进度。",
      f4Title: "开箱即用，自动组网。",
      f4Body: "打开即自动拉起本机节点，通过局域网 mDNS 与 Tailscale 零端口转发自动发现并入网，同时向各引擎自动同步 mesh CLI 与 Skill。",
      f2Title: "零卡顿的实时额度路由。",
      f2Body: "按模型组剩余配额与本地代码缓存自动择优落点，跨账号与跨机器平滑分流，告别 5 小时限流干等。",
      f3Title: "一键跨机交班，任意客户端原生调起。",
      f3Body: "合上笔记本，一键把运行中的会话连同上下文与定时任务交班给常驻机（开盖再无缝收班）；也可在 Antigravity、Claude Code、Codex 中直接通过原生 A2A 协议调起 A.ME 跨机协同。",
      emEyebrow: "自主涌现 · 真实生产协同切片",
      emTitle: "它们自己发现了事故。<br /><em>并在你抬头前修好了。</em>",
      emLead: "不只是并行多开几个窗口，而是让跨机 Agent 通过原生 A2A 互相巡检、互相兜底、自主闭环。",
      emReplay: "重放 20 分钟协同",
      emBoardTitle: "A2A 协作消息板 · OPS-WATCHDOG ⇄ BACKEND-ARCHITECT",
      emBadgeRecover: "自主兜底回滚",
      emBadgeClosed: "已复核 · 0 报错",
      emMsg1: "已定位并根治高频查询超限 500 问题（<code>PR #1598</code>），已部署并重启 <code>scanning-api</code>（<code>PID 3527178</code>, <code>NRestarts=0</code>），等待线上独立观测。",
      emMsg2: "在独立抽检 <code>PR #1598</code> 时发现并发旧发版（<code>PR #1597</code>）意外回退了 <code>current</code> 软链，导致 <strong>80 秒内突发 105 次 HTTP 500</strong>。<strong>已自动原子切回 #1598 并重启服务</strong>（<code>PID 3538584</code>, <code>NRestarts=0</code>），实测恢复 <strong>0 报错 / HTTP 200</strong>——请核查是否仍有残留并发发版任务。",
      emMsg3: "<em>「收到，非常感谢及时兜底切回！」</em>已复核 <code>PID 3538584</code> 稳定运行 <strong>18 分钟 0 次 500</strong>，同时同步另外两套交易引擎均已完成滚动发版（<code>active/running</code>, <code>NRestarts=0</code>），当前已无并发发版冲突。",
      emFoot1: "脱敏自真实生产记录",
      emFoot2: "0 次人工介入",
      emFoot3: "80 秒自动止血",
      emFoot4: "原生 A2A 协议",
      waEyebrow: "工作流与组织诊断 · 优化系统而非盯代码",
      waTitle: "别再逐行盯代码。<br /><em>去进化你的 Agent 组织。</em>",
      waLead: "自动汇总常驻 Bot、A2A 协作记录、Worker 执行与 GitHub Issue/PR 流转，评估角色设置是否合理、揪出流程盲区，并一键落地增删改角色提案。",
      waTabFlow: "流程效率与瓶颈",
      waTabRoles: "角色健康矩阵",
      waTabProposals: "一键组织重构",
      waBoardTitle: "项目工作流诊断 · 7 天真实证据包",
      waBoardMeta: "4 常驻 Bot · 23 次 Worker · 48 条 A2A · 98 PR",
      waKpiClose: "中位关单耗时",
      waKpiFirstPass: "PR 首次通过率",
      waKpiRework: "返工 / 补丁 PR",
      waKpiWorkers: "Worker 执行 / 失败",
      waSt1: "发现与分诊",
      waSt2: "跨链契约",
      waSt3: "并行实现",
      waSt4: "验证与发布",
      waSt5: "观测与关单",
      waStHealthy: "健康",
      waStWeak: "薄弱",
      waStBottleneck: "最大瓶颈",
      waSt1Note: "高频巡检建单快，但各链队列冷热不均，闲置 Bot 仍在 10 分钟空转。",
      waSt2Note: "共享 RPC 契约开发到一半才对齐，导致多单出现 3–4 个返工 PR。",
      waSt3Note: "23 次 Codex 与 Antigravity 并行 Worker 零失败，7 天合并 98 个 PR。",
      waSt4Note: "缺少串行发布锁与上线前浸泡门禁，滞后验证任务直接覆盖线上版本。",
      waSt5Note: "运维告警绕过常驻 Owner，8 个自动验收通过的高优单滞留未关单。",
      waVerdictTag: "核心盲区",
      waVerdictText: "编码吞吐极强，但质量在 <strong>验证与发布</strong> 严重泄漏：缺少发布锁与浸泡门禁，导致故障穿透到线上、倒逼 <code>@ops-watchdog</code> 整点救火。",
      waRoleOverloaded: "严重过载",
      waRoleLate: "偏后置救火",
      waRoleOverlap: "职责重叠",
      waRoleZombie: "僵尸冗余",
      waRole1: "独自承担 74% 的 Worker（17/23），却与运维 Bot 零 A2A 直连，线上异常全靠人工转发。",
      waRole2: "整点故障定位精准，但 17 条告警全部单线发给临时会话，且热改宿主机参数缺少回退基线。",
      waRole3: "临时会话实质充当了「影子总控」（收 23/48 条 A2A），与常驻 Owner 无锁并行发版引发覆盖事故。",
      waRole4: "与现役 Owner 职责 100% 重叠，已处于 Killed 僵尸态、0 产出且污染常驻花名册。",
      waActAdd: "+ 增设角色",
      waActUpdate: "✎ 调整边界",
      waActPause: "⏸ 精简 / 暂停",
      waProp1Title: "新增「Release & E2E Gatekeeper」统一发布门禁官",
      waProp1Desc: "建立串行发布锁、10 分钟上线前浸泡与查询基线校验，并对线上稳态满 1 小时的自动验收单自动关单。",
      waProp2Title: "重构运维 Bot 告警路由并加 15 分钟自动回滚护栏",
      waProp2Desc: "直接追加按链直达常驻 Owner 的 A2A 路由规则，宿主机参数调优后 p95 恶化超 30% 自动回退。",
      waProp3Title: "下线僵尸 Bot「legacy-night-bot」并收口夜间值守",
      waProp3Desc: "停用重复定时任务、归档僵尸槽位，并降低低负载 Owner 轮询频率以承接公共跨链任务。",
      waBtnAdd: "一键创建常驻 Bot",
      waBtnUpdate: "应用职责更新",
      waBtnPause: "暂停并归档",
      waBtnDone: "✓ 已落地",
      waFoot1: "Plan 只读模式 · 诊断全程不改一行代码",
      waFoot2: "GitHub + A2A 全量证据",
      waFoot3: "历史趋势对比",
      waFoot4: "组织方案一键落地",
      compEyebrow: "MESH 命令行与多机扩展",
      compTitle: "从一台 Mac 起步。<br /><em>扩展至你的每一台主机。</em>",
      compLead: "一条配对命令，即可通过局域网或 Tailscale 将 MacBook、常驻 Mac mini 与 Linux 机器连成集群。",
      compSub: "启动即自动同步内置 mesh CLI 与 Skill 到 Antigravity、Codex 与 Claude Code，并支持官方边缘或自建控制平面双源原子更新。",
      dlDmgCta: "下载 macOS 版 (Apple Silicon)",
      dlZip: "下载 .zip 归档",
      dlChangelog: "更新日志 →",
      dlFeedback: "问题反馈 ↗",
      dlLinuxLabel: "Linux / 无头服务器节点一键安装",
      dlVerifyToggle: "首次打开命令与 SHA-256 校验值",
      footerIssues: "问题反馈 ↗",
      closeEyebrow: "为多机并行研发而生",
      closeTitle: "下一次交付，<br />从 <em>A.ME</em> 开始。",
      closeSub: "现已支持 macOS Apple Silicon · 通过 amesh.dev 全球边缘自动原子更新。",
      copy: "复制",
      copied: "已复制",
      clEyebrow: "版本历史",
      clTitle: "每一次发布，<em>每一处进化。</em>",
      clLoading: "正在加载版本列表…",
      clEmpty: "暂未发布版本。",
    },
  };

  const cliSamples = {
    transfer: `<span style="color:#ff5e7e">$</span> mesh transfer swarm-lead --node "Mac mini" \\\n    --prompt "Continue backend issues overnight"\n\n<span style="color:#34d399">✓</span> Stopped laptop run (worktree preserved)\n<span style="color:#34d399">✓</span> Synced context &amp; cron → <strong style="color:#fff">Mac mini</strong>\n<span style="color:#34d399">✓</span> Native A2A live · MacBook ⇄ Mac mini`,
    discover: `<span style="color:#ff5e7e">$</span> mesh discover --json\n{\n  "hint": "<span style="color:#34d399">Mac mini · AGY 96%, Codex 88%</span>",\n  "nodes": [\n    { "node": "Mac mini", "slots": "2/10", "up": true },\n    { "node": "MacBook",  "slots": "1/10", "mode": "collab" },\n    { "node": "Linux-01", "slots": "1/10", "up": true }\n  ]\n}`,
    join: `<span style="color:#ff5e7e">$</span> mesh join --control http://192.168.5.217:7878 \\\n    --token join_8f2a...c91d --name "Mac mini"\n\n<span style="color:#34d399">✓</span> Authenticated &amp; paired to cluster\n<span style="color:#34d399">✓</span> Probed engines: Antigravity (96%), Codex (88%)\n<span style="color:#34d399">✓</span> Detached node online · ready for swarms`,
    linux: `<span style="color:#ff5e7e">$</span> curl -fsSL https://amesh.dev/install.sh | sh\n<span style="color:#34d399">✓</span> Installed mesh (linux/x64) → ~/.local/bin/mesh\n\n<span style="color:#ff5e7e">$</span> mesh join --control http://100.64.0.12:7878 \\\n    --token join_8f2a...c91d --name "Linux-01"\n<span style="color:#34d399">✓</span> Headless node online over Tailscale · 0 ports exposed`,
  };

  let lang = (() => {
    try {
      const s = localStorage.getItem("amesh.lang");
      if (s === "en" || s === "zh") return s;
    } catch {}
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  })();

  let currentSlide = 0;

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("amesh.lang", next); } catch {}
    const t = dict[next];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (k && t[k]) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const k = el.getAttribute("data-i18n-html");
      if (k && t[k]) el.innerHTML = t[k];
    });
    const cap = document.getElementById("slide-caption");
    if (cap) cap.textContent = t[`slideCap${currentSlide}`] || "";
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = next === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-audit-apply].is-done").forEach(el => {
      el.textContent = t.waBtnDone;
    });
  }

  applyLang(lang);
  document.getElementById("lang-toggle")?.addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));

  // Wire optional community links (X / Discord) when configured
  for (const [key, url] of Object.entries(COMMUNITY_LINKS)) {
    if (!url) continue;
    document.querySelectorAll(`[data-community="${key}"]`).forEach(el => {
      el.setAttribute("href", url);
      el.hidden = false;
    });
    document.querySelectorAll(`[data-community-sep="${key}"]`).forEach(el => {
      el.hidden = false;
    });
  }

  // Showcase 3-tab switcher
  const tabButtons = Array.from(document.querySelectorAll("[data-slide]"));
  const slideImgs = Array.from(document.querySelectorAll("[data-slide-img]"));
  const slideCap = document.getElementById("slide-caption");
  const slideIdx = document.getElementById("slide-index");

  function setSlide(i) {
    currentSlide = i;
    tabButtons.forEach((b, idx) => b.classList.toggle("active", idx === i));
    slideImgs.forEach((img, idx) => img.classList.toggle("active", idx === i));
    if (slideCap) slideCap.textContent = dict[lang][`slideCap${i}`] || "";
    if (slideIdx) slideIdx.textContent = `0${i + 1} / 03`;
  }
  tabButtons.forEach((b, i) => b.addEventListener("click", () => setSlide(i)));

  // Companion CLI tabs
  const cliOut = document.getElementById("cli-output");
  const cliBtns = Array.from(document.querySelectorAll("[data-cli]"));
  function setCli(k) {
    if (!cliOut || !cliSamples[k]) return;
    cliOut.innerHTML = cliSamples[k];
    cliBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-cli") === k));
  }
  if (cliBtns.length) {
    cliBtns.forEach(b => b.addEventListener("click", () => setCli(b.getAttribute("data-cli"))));
    setCli("transfer");
  }

  // Emergent A2A timeline replay
  const replayBtn = document.getElementById("replay-a2a");
  const emSteps = document.querySelectorAll("[data-em-step]");
  let replayTimers = [];
  if (replayBtn && emSteps.length) {
    replayBtn.addEventListener("click", () => {
      replayTimers.forEach(clearTimeout);
      replayTimers = [];
      emSteps.forEach(el => {
        el.classList.remove("em-pulse");
        el.classList.add("em-hidden");
      });
      emSteps.forEach((el, idx) => {
        const t = setTimeout(() => {
          el.classList.remove("em-hidden");
          el.classList.add("em-pulse");
        }, 220 + idx * 720);
        replayTimers.push(t);
      });
    });
  }

  // Workflow Audit interactive tabs & 1-click preview buttons
  const auditTabs = Array.from(document.querySelectorAll("[data-audit-tab]"));
  const auditPanes = Array.from(document.querySelectorAll("[data-audit-pane]"));
  auditTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-audit-tab");
      auditTabs.forEach(t => t.classList.toggle("active", t === tab));
      auditPanes.forEach(p => p.classList.toggle("active", p.getAttribute("data-audit-pane") === target));
    });
  });
  document.querySelectorAll("[data-audit-apply]").forEach(btn => {
    btn.addEventListener("click", () => {
      const applied = btn.classList.toggle("is-done");
      btn.closest(".audit-prop-card")?.classList.toggle("is-applied", applied);
      const key = btn.getAttribute("data-i18n");
      btn.textContent = applied ? dict[lang].waBtnDone : (key ? dict[lang][key] : "");
    });
  });

  function wireCopy(btn, getText) {
    btn.addEventListener("click", async () => {
      const txt = getText();
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        btn.textContent = dict[lang].copied;
        setTimeout(() => { btn.textContent = dict[lang].copy; }, 1500);
      } catch {}
    });
  }
  document.querySelectorAll("[data-copy]").forEach(btn => wireCopy(btn, () => btn.getAttribute("data-copy") || ""));

  function formatSize(bytes) {
    return bytes && Number.isFinite(bytes) ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : "";
  }
  function escapeHtml(s) {
    return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  }
  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inList = false;
    const inline = s => escapeHtml(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { if (inList) { out.push("</ul>"); inList = false; } continue; }
      if (line.startsWith("### ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h3>${inline(line.slice(4))}</h3>`); }
      else if (line.startsWith("## ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h2>${inline(line.slice(3))}</h2>`); }
      else if (line.startsWith("> ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); }
      else if (line.startsWith("- ") || line.startsWith("* ")) { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${inline(line.slice(2))}</li>`); }
      else { if (inList) { out.push("</ul>"); inList = false; } out.push(`<p>${inline(line)}</p>`); }
    }
    if (inList) out.push("</ul>");
    return out.join("\n");
  }

  async function hydrateLatest() {
    try {
      const resp = await fetch("/updates/latest.json");
      if (!resp.ok) return;
      const m = await resp.json();
      const ver = m.version ? `v${m.version}` : "";
      if (ver) {
        const badge = document.getElementById("comp-ver-badge");
        if (badge) badge.textContent = ver;
      }
      const arm = m.platforms?.["darwin-arm64"];
      const dmgUrl = m.downloads?.["darwin-arm64"] || (ver ? `/updates/download/${ver}/A.ME-${m.version}-arm64.dmg` : "");
      for (const id of ["nav-download-btn", "primary-download-btn", "dl-mac-arm64-dmg", "final-download-btn"]) {
        const el = document.getElementById(id);
        if (el && dmgUrl) el.setAttribute("href", dmgUrl);
      }
      const zip = document.getElementById("dl-mac-arm64-zip");
      if (zip && arm?.url) zip.setAttribute("href", arm.url);
      if (arm?.sha256) {
        const box = document.getElementById("sha-box");
        const val = document.getElementById("sha-value");
        const btn = document.getElementById("sha-copy-btn");
        if (box && val) {
          val.textContent = `SHA-256 (.zip): ${arm.sha256}`;
          box.style.display = "flex";
          if (btn) wireCopy(btn, () => arm.sha256);
        }
      }
    } catch {}
  }

  async function hydrateChangelog() {
    const root = document.getElementById("changelog-root");
    if (!root) return;
    try {
      const resp = await fetch("/updates/releases.json");
      const releases = resp.ok ? await resp.json() : [];
      if (!Array.isArray(releases) || !releases.length) {
        root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
        return;
      }
      root.innerHTML = releases.map(rel => {
        const date = rel.publishedAt ? new Date(rel.publishedAt).toISOString().slice(0, 10) : "";
        const assets = (rel.assets || [])
          .filter(a => a && a.name && !a.name.endsWith(".blockmap"))
          .map(a => `<a class="ghost-badge" href="${escapeHtml(a.url)}">${escapeHtml(a.name)}${a.size ? ` · ${formatSize(a.size)}` : ""}</a>`)
          .join("");
        return `
          <article class="release-card">
            <div class="release-head">
              <h2>${escapeHtml(rel.name || rel.tag)}</h2>
              <div style="display:flex;gap:10px;align-items:center">
                <span class="mono" style="font-size:12px;color:${rel.prerelease ? "#fb7185" : "#34d399"}">${rel.prerelease ? "BETA" : "STABLE"}</span>
                ${date ? `<span class="mono" style="font-size:12.5px;color:var(--dim)">${escapeHtml(date)}</span>` : ""}
              </div>
            </div>
            <div class="release-body">${renderMarkdown(rel.body)}</div>
            ${assets ? `<div class="release-assets">${assets}</div>` : ""}
          </article>
        `;
      }).join("");
    } catch {
      root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
    }
  }

  void hydrateLatest();
  if (document.body.getAttribute("data-page") === "changelog") void hydrateChangelog();
})();
