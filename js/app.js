const PLATFORMS_URL = "./data/platforms.json";
const SITE_URL = "./data/site.json";

/** @type {Array<Record<string, unknown>>} */
let platforms = [];
let activeFilter = "all";
let searchQuery = "";

async function loadData() {
  const [platformRes, siteRes] = await Promise.all([
    fetch(PLATFORMS_URL),
    fetch(SITE_URL),
  ]);

  if (!platformRes.ok) {
    throw new Error("无法加载平台数据");
  }

  platforms = await platformRes.json();
  document.getElementById("project-count").textContent = String(platforms.length);

  if (siteRes.ok) {
    const site = await siteRes.json();
    applySiteConfig(site);
  }

  render();
}

function applySiteConfig(site) {
  const heroTitle = document.getElementById("hero-title");
  const heroLead = document.getElementById("hero-lead");
  if (site.tagline) {
    heroTitle.textContent = site.tagline;
  }
  if (site.description) {
    heroLead.textContent = site.description;
  }
  if (site.heroNote) {
    const note = document.getElementById("hero-note-text");
    if (note) {
      note.textContent = site.heroNote;
    }
  }
  if (site.contact) {
    const { label, hint, wechat, email } = site.contact;
    if (label) {
      document.getElementById("contact-title").textContent = `🎁 ${label}`;
    }
    if (hint) {
      document.getElementById("contact-hint").textContent = hint;
    }
    if (wechat) {
      document.getElementById("contact-wechat").textContent = wechat;
    }
    if (email) {
      document.getElementById("contact-email").textContent = email;
    }
  }
  const yuan = site.redPacketYuan;
  if (yuan != null) {
    const promo = document.getElementById("promo-pill");
    if (promo) {
      promo.textContent = `🎁 内推专享：经本站码或链接注册并达标，Hero Neo 额外发现金红包 ${yuan} 元`;
    }
    const chip = document.querySelector(".hero-chips .chip");
    if (chip) {
      chip.textContent = `🧧 入驻达标另领 ${yuan} 元红包`;
    }
    const rewardStep = document.getElementById("cashback-reward-detail");
    if (rewardStep) {
      rewardStep.textContent = `平台侧完成有效开通、签约或首笔任务后，把成功页面截图发我，核对无误即发 ${yuan} 元感谢红包。`;
    }
  }
}

function categoryClass(category) {
  return category === "quant" ? "tag-quant" : "tag-ai";
}

function matchesFilter(platform) {
  if (activeFilter !== "all" && platform.category !== activeFilter) {
    return false;
  }
  if (!searchQuery) {
    return true;
  }
  const haystack = [
    platform.name,
    platform.company,
    platform.inviteCode,
    platform.categoryLabel,
    platform.description,
    platform.audience,
    ...(platform.featureTags || []),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(searchQuery);
}

function render() {
  const filtered = platforms.filter(matchesFilter);
  renderCards(filtered);
  renderTable(filtered);
}

function renderCards(items) {
  const grid = document.getElementById("cards-grid");

  if (items.length === 0) {
    grid.innerHTML =
      '<div class="empty-state">没有匹配结果，换个关键词或筛选试试。</div>';
    return;
  }

  grid.innerHTML = items.map((p) => cardTemplate(p)).join("");
  bindCardActions(grid);
}

function hasInvite(p) {
  return Boolean(p.inviteCode) && !p.invitePending;
}

function inviteDisplay(p) {
  if (hasInvite(p)) {
    return escapeHtml(p.inviteCode);
  }
  return '<span class="invite-pending">暂未开放邀请</span>';
}

function cardTemplate(p) {
  const tags = (p.featureTags || [])
    .map((t) => `<span>${escapeHtml(t)}</span>`)
    .join("");
  const guides = (p.guides || [])
    .map((g) => `<li>${escapeHtml(g)}</li>`)
    .join("");
  const copyBtn = hasInvite(p)
    ? `<button type="button" class="btn btn-ghost" data-copy="${escapeHtml(p.inviteCode)}">📋 一键复制</button>`
    : "";
  const primaryLabel = hasInvite(p) ? "复制代码并打开官网 ↗" : "打开官网 ↗";

  return `
    <article class="platform-card" data-id="${escapeHtml(p.id)}">
      <div class="card-meta">
        <span class="tag ${categoryClass(p.category)}">${escapeHtml(p.categoryLabel)}</span>
        <span class="tag tag-ribbon">${escapeHtml(p.ribbon)}</span>
      </div>
      <div class="reward-banner">🎁 ${escapeHtml(p.reward)}</div>
      <h3 class="card-title">${escapeHtml(p.name)}</h3>
      <div class="earnings-strip"><span aria-hidden="true">💰</span><span>${escapeHtml(p.earnings)}</span></div>
      <p class="card-desc">${escapeHtml(p.description)}</p>
      <div class="audience-box"><strong>🎯 更匹配：</strong>${escapeHtml(p.audience)}</div>
      <div class="feature-tags">${tags}</div>
      <div class="invite-box">
        <div class="invite-label">内推码</div>
        <div class="invite-code" data-code>${inviteDisplay(p)}</div>
        <div class="invite-actions">${copyBtn}</div>
      </div>
      <span class="guide" data-guides="${escapeHtml(p.id)}">
        <details>
          <summary>📖 入驻注意事项（${(p.guides || []).length} 条） <span>展开 ▼</span></summary>
          <ul>${guides}</ul>
        </details>
      </span>
      <div class="card-footer">
        <button type="button" class="btn btn-gold btn-primary-block" data-register data-url="${escapeHtml(p.url)}" data-code="${escapeHtml(p.inviteCode || "")}" data-has-invite="${hasInvite(p) ? "1" : "0"}">
          ${primaryLabel}
        </button>
        <button type="button" class="btn btn-danger-outline" data-scroll="#contact">🧧 兑红包</button>
      </div>
    </article>
  `;
}

function renderTable(items) {
  const tbody = document.getElementById("table-body");
  tbody.innerHTML = items
    .map(
      (p) => `
    <tr>
      <td><strong>${escapeHtml(p.name)}</strong><br><small style="color:var(--text-faint)">${escapeHtml(p.company)}</small></td>
      <td>${escapeHtml(p.categoryLabel)}</td>
      <td class="mono">${hasInvite(p) ? escapeHtml(p.inviteCode) : "暂未开放"}</td>
      <td>${escapeHtml(p.earnings)}</td>
      <td>
        <div class="table-actions">
          ${hasInvite(p) ? `<button type="button" class="btn btn-ghost" data-copy="${escapeHtml(p.inviteCode)}">复制</button>` : ""}
          <button type="button" class="btn btn-outline" data-register data-url="${escapeHtml(p.url)}" data-code="${escapeHtml(p.inviteCode || "")}" data-has-invite="${hasInvite(p) ? "1" : "0"}">去注册 ↗</button>
        </div>
      </td>
    </tr>
  `,
    )
    .join("");
  bindCardActions(tbody);
}

function bindCardActions(root) {
  root.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy")));
  });
  root.querySelectorAll("[data-register]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-code");
      const url = btn.getAttribute("data-url");
      const withInvite = btn.getAttribute("data-has-invite") === "1";
      const open = () => {
        if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      };
      if (withInvite && code) {
        copyText(code).then(open);
      } else {
        open();
        showToast("已打开官网（该平台暂未开放邀请码）");
      }
    });
  });
}

async function copyText(text) {
  if (!text) {
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(`内推码已复制：${text}`);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(`内推码已复制：${text}`);
  }
}

let toastTimer;
function showToast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      render();
    });
  });

  const search = document.getElementById("search-input");
  search.addEventListener("input", () => {
    searchQuery = search.value.trim().toLowerCase();
    render();
  });
}

function initFaq() {
  document.querySelectorAll(".faq-item button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector("button").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const mobile = document.getElementById("nav-mobile");
  toggle.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  mobile.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobile.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initScrollButtons() {
  document.querySelectorAll("[data-scroll]").forEach((el) => {
    el.addEventListener("click", () => {
      const sel = el.getAttribute("data-scroll");
      document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function fixCardFooterMarkup() {
  document.getElementById("cards-grid").addEventListener("click", (e) => {
    const scrollBtn = e.target.closest("[data-scroll]");
    if (scrollBtn) {
      const sel = scrollBtn.getAttribute("data-scroll");
      document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
    }
  });
}

loadData().catch((err) => {
  console.error(err);
  document.getElementById("cards-grid").innerHTML =
    '<div class="empty-state">列表没加载出来，请用本地 HTTP 方式打开本站（详见 README）。</div>';
});

initFilters();
initFaq();
initNav();
initScrollButtons();
fixCardFooterMarkup();