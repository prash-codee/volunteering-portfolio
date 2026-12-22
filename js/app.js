(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // ── Utilities ───────────────────────────────────────────────────────────
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(message) {
    const container = $("#toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(label);
      } catch {
        showToast("Could not copy automatically");
      }
      ta.remove();
    }
  }

  function loadImageWithFallback(src, alt, onSuccess, onError) {
    if (!src) {
      onError();
      return;
    }
    const img = new Image();
    img.alt = alt || "";
    img.decoding = "async";
    img.onload = () => onSuccess(img);
    img.onerror = () => onError();
    img.src = src;
  }

  const ICONS = {
    users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    compass: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    monitor: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
    check: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    image: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>`,
    mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    award: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`
  };

  // ── Theme Toggle ────────────────────────────────────────────────────────
  function initTheme() {
    const html = document.documentElement;
    const saved = localStorage.getItem("portfolio-theme");
    const preferred = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    html.setAttribute("data-theme", preferred);

    const btn = $("#themeToggle");
    const syncLabel = () => {
      const current = html.getAttribute("data-theme");
      btn?.setAttribute("aria-label", current === "dark" ? "Switch to light mode" : "Switch to dark mode");
    };
    syncLabel();

    btn?.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      syncLabel();
    });
  }

  // ── Hero ────────────────────────────────────────────────────────────────
  function renderHero() {
    const p = DATA.profile;
    $("#heroLabel").textContent = p.label;
    $("#heroStatus").textContent = p.statusBadge;
    $("#heroFirstName").textContent = p.firstName;
    $("#heroLastName").textContent = p.lastName;
    $("#heroTagline").textContent = p.tagline;
    $("#heroFocus").textContent = p.focusSummary.join(" • ");
    $("#heroMetaLocation").textContent = p.location;
    $("#footerName").textContent = p.fullName;

    const igLink = $("#heroMetaInstagram");
    igLink.textContent = p.instagramHandle;
    igLink.href = p.instagramUrl;

    // Quick contact chips
    const quickContact = $("#heroQuickContact");
    quickContact.innerHTML = `
      <button type="button" class="quick-chip" data-copy="${esc(p.email)}" data-label="Email copied!">
        ${ICONS.mail}<span>${esc(p.email)}</span>
      </button>
      <button type="button" class="quick-chip" data-copy="${esc(p.phone)}" data-label="Phone number copied!">
        ${ICONS.phone}<span>${esc(p.phone)}</span>
      </button>
    `;

    // Avatar with fallback
    const frame = $("#heroAvatarFrame");
    const showFallback = () => {
      frame.innerHTML = `
        <div class="avatar-fallback">
          <div class="avatar-initials">${esc(p.initials)}</div>
          <p class="avatar-fallback-title">${esc(p.fullName)}</p>
          <p class="avatar-fallback-hint">Add photo at ${esc(p.avatarImage)}</p>
        </div>
      `;
    };
    loadImageWithFallback(
      p.avatarImage,
      p.fullName,
      (img) => {
        frame.innerHTML = "";
        frame.appendChild(img);
      },
      showFallback
    );

    // Stats strip
    const stats = [
      { value: DATA.experiences.length, label: "Experiences" },
      { value: DATA.certificates.length, label: "Certificates" },
      { value: DATA.skills.length, label: "Core Skills" },
      { value: DATA.preferredRoles.length, label: "Target Roles" }
    ];
    $("#statsStrip").innerHTML = stats
      .map(
        (s) => `
      <div class="stat-box">
        <span class="stat-num" data-target="${s.value}">0</span>
        <span class="stat-label">${esc(s.label)}</span>
      </div>`
      )
      .join("");

    // Count-up animation
    $$(".stat-num").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const start = performance.now();
      const duration = 700;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    // Rotating role typewriter
    initRotatingText(p.rotatingHighlights);
  }

  function initRotatingText(items) {
    const el = $("#rotatingRole");
    if (!el || !items || !items.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = items[0];
      return;
    }

    let idx = 0;
    let charIdx = items[0].length;
    let deleting = false;
    el.textContent = items[0];

    const step = () => {
      const word = items[idx];
      if (!deleting) {
        charIdx++;
        el.textContent = word.slice(0, charIdx);
        if (charIdx >= word.length) {
          deleting = true;
          setTimeout(step, 1800);
          return;
        }
        setTimeout(step, 55);
      } else {
        charIdx--;
        el.textContent = word.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          idx = (idx + 1) % items.length;
          setTimeout(step, 260);
          return;
        }
        setTimeout(step, 32);
      }
    };
    setTimeout(() => {
      deleting = true;
      step();
    }, 2200);
  }

  // ── About ───────────────────────────────────────────────────────────────
  function renderAbout() {
    $("#aboutProse").innerHTML = DATA.about.paragraphs
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");

    $("#quickFacts").innerHTML = DATA.about.quickFacts
      .map(
        (f) => `
      <div class="quick-fact">
        <span class="quick-fact-label">${esc(f.label)}</span>
        <span class="quick-fact-value">${esc(f.value)}</span>
      </div>`
      )
      .join("");

    $("#opportunitiesChips").innerHTML = DATA.opportunities
      .map((o) => `<span class="chip">${esc(o)}</span>`)
      .join("");
  }

  // ── Experience & Modal ──────────────────────────────────────────────────
  let activeExpFilter = "all";

  function renderExperiences() {
    const grid = $("#experienceGrid");
    const items = DATA.experiences.filter((exp) =>
      activeExpFilter === "all" ? true : exp.categories.includes(activeExpFilter)
    );

    grid.innerHTML =
      items
        .map(
          (exp) => `
      <button type="button" class="card exp-card" data-exp-id="${esc(exp.id)}">
        <div class="exp-cover" data-tone="${esc(exp.placeholderTone || "amber")}" data-cover-src="${esc(exp.coverImage || "")}">
          <div class="exp-cover-content">
            <span class="exp-badge">
              ${exp.certificateId ? ICONS.award : ""}
              <span>${esc(exp.badge)}</span>
            </span>
            <span class="exp-cover-label">${esc(exp.placeholderLabel || exp.organization)}</span>
          </div>
        </div>
        <div class="exp-body">
          <div class="exp-meta-line">
            <span>${esc(exp.organization)}</span>
            <span>${esc(exp.dateLabel)}</span>
          </div>
          <h3 class="exp-title">${esc(exp.title)}</h3>
          <p class="exp-role">${esc(exp.role)}</p>
          <p class="exp-summary">${esc(exp.summary)}</p>
          <div class="tag-row">
            ${exp.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="exp-footer">
            <span>View details</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </button>`
        )
        .join("") +
      (activeExpFilter === "all"
        ? `
      <div class="card exp-card-future">
        <div>
          <div class="future-icon">+</div>
          <h3 class="exp-title">Next Event Loading...</h3>
          <p class="exp-summary" style="margin: 8px 0 0;">
            Adding more events soon! Edit <code>js/data.js</code> to drop in new volunteering roles and photos.
          </p>
        </div>
      </div>`
        : "");

    // Hydrate cover photos if present
    $$(".exp-cover", grid).forEach((cover) => {
      const src = cover.dataset.coverSrc;
      loadImageWithFallback(
        src,
        "",
        (img) => cover.prepend(img),
        () => {}
      );
    });

    $$("[data-exp-id]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openExperienceModal(btn.dataset.expId));
    });
  }

  function openExperienceModal(expId) {
    const exp = DATA.experiences.find((e) => e.id === expId);
    if (!exp) return;

    const modal = $("#experienceModal");
    const body = $("#experienceModalBody");
    const linkedCert = exp.certificateId
      ? DATA.certificates.find((c) => c.id === exp.certificateId)
      : null;

    body.innerHTML = `
      <div class="modal-cover exp-cover" data-tone="${esc(exp.placeholderTone || "amber")}" id="expModalCover" style="height:auto; align-items:center; justify-content:center;">
        <div style="position:relative; z-index:1; text-align:center; padding:20px; color:#f3f5f8;">
          <span class="exp-cover-label">${esc(exp.placeholderLabel || exp.organization)}</span>
          <p style="margin:6px 0 0; font-family:var(--font-mono); font-size:0.72rem; opacity:0.7;">Photo slot: ${esc(exp.coverImage || "pics/events/")}</p>
        </div>
      </div>
      <div class="exp-meta-line">
        <span>${esc(exp.organization)} · ${esc(exp.location)}</span>
        <span>${esc(exp.dateLabel)}</span>
      </div>
      <h2 class="exp-title" id="expModalTitle" style="font-size:1.55rem;">${esc(exp.title)}</h2>
      <p class="exp-role">${esc(exp.role)}</p>
      <p style="color:var(--text-muted); margin:0;">${esc(exp.summary)}</p>
      <ul class="modal-list">
        ${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
      </ul>
      <div class="tag-row" style="margin-top:18px;">
        ${exp.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>
      ${
        linkedCert
          ? `<div style="margin-top:20px;">
              <button type="button" class="btn btn-primary btn-sm" id="modalViewCertBtn">
                ${ICONS.award}<span>View Certificate</span>
              </button>
            </div>`
          : ""
      }
    `;

    loadImageWithFallback(
      exp.coverImage,
      exp.title,
      (img) => {
        const cover = $("#expModalCover");
        if (cover) {
          cover.innerHTML = "";
          cover.appendChild(img);
        }
      },
      () => {}
    );

    if (linkedCert) {
      $("#modalViewCertBtn")?.addEventListener("click", () => {
        closeModal("experienceModal");
        const certIndex = DATA.certificates.findIndex((c) => c.id === linkedCert.id);
        openCertificateLightbox(Math.max(0, certIndex));
      });
    }

    openModal("experienceModal");
  }

  // ── Certificates ────────────────────────────────────────────────────────
  function buildCertificateMarkup(cert) {
    if (cert.style === "animetro") {
      return `
        <div class="cert-mock cert-mock-animetro">
          <div class="cert-mock-top">
            <span>Minna Bazaar</span>
            <span>AniMetro</span>
          </div>
          <div>
            <div class="cert-mock-heading">Certificate of Appreciation</div>
            <div style="font-size:0.72rem; opacity:0.8;">Presented to</div>
            <div class="cert-mock-name">${esc(cert.recipient)}</div>
            <p class="cert-mock-desc">${esc(cert.description)}</p>
          </div>
          <div class="cert-mock-sig">${esc(cert.signature)}</div>
        </div>
      `;
    }
    return `
      <div class="cert-mock cert-mock-riseway">
        <div class="cert-mock-top">
          <span>Riseway Studio</span>
          <span>${esc(cert.dateLabel)}</span>
        </div>
        <div>
          <div class="cert-mock-heading">Certificate of Appreciation</div>
          <div style="font-size:0.72rem; opacity:0.72;">This is to proudly certify that</div>
          <div class="cert-mock-name">${esc(cert.recipient)}</div>
          <p class="cert-mock-desc">${esc(cert.description)}</p>
        </div>
        <div class="cert-mock-sig">${esc(cert.signature)}</div>
      </div>
    `;
  }

  function renderCertificates() {
    const grid = $("#certificatesGrid");
    grid.innerHTML = DATA.certificates
      .map(
        (cert, idx) => `
      <article class="card cert-card" data-cert-index="${idx}" tabindex="0" role="button" aria-label="Open ${esc(cert.title)}">
        <div class="cert-preview" id="certPreview-${esc(cert.id)}">
          ${buildCertificateMarkup(cert)}
        </div>
        <div class="cert-info">
          <div>
            <h3 class="cert-title">${esc(cert.title)}</h3>
            <p class="cert-sub">${esc(cert.issuer)} · ${esc(cert.dateLabel)}</p>
          </div>
          <span class="cert-action">Open ↗</span>
        </div>
      </article>`
      )
      .join("");

    DATA.certificates.forEach((cert) => {
      loadImageWithFallback(
        cert.image,
        cert.title,
        (img) => {
          const preview = $(`#certPreview-${cert.id}`);
          if (preview) {
            preview.innerHTML = "";
            preview.appendChild(img);
          }
        },
        () => {}
      );
    });

    $$("[data-cert-index]", grid).forEach((card) => {
      const open = () => openCertificateLightbox(Number(card.dataset.certIndex));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ── Skills & Preferred Roles ────────────────────────────────────────────
  function renderSkills() {
    $("#skillsGrid").innerHTML = DATA.skills
      .map(
        (s) => `
      <div class="card skill-card reveal">
        <div class="skill-icon">${ICONS[s.icon] || ICONS.sparkles}</div>
        <h3 class="skill-title">${esc(s.title)}</h3>
        <p class="skill-desc">${esc(s.description)}</p>
      </div>`
      )
      .join("");
  }

  let activeRoleId = DATA.preferredRoles[0]?.id;

  function renderRoles() {
    $("#preferredRolesNote").textContent = DATA.preferredRolesNote;
    const list = $("#rolesList");
    const detail = $("#rolesDetail");

    list.innerHTML = DATA.preferredRoles
      .map(
        (r) => `
      <button type="button" class="role-tab ${r.id === activeRoleId ? "active" : ""}" data-role-id="${esc(r.id)}" role="tab" aria-selected="${r.id === activeRoleId}">
        <span class="role-tab-title">${esc(r.title)}</span>
        <span class="role-tab-short">${esc(r.shortDesc)}</span>
      </button>`
      )
      .join("");

    const role = DATA.preferredRoles.find((r) => r.id === activeRoleId) || DATA.preferredRoles[0];
    if (role) {
      detail.innerHTML = `
        <div>
          <span class="role-fit">${esc(role.fitLabel)}</span>
          <h3 class="role-detail-title">${esc(role.title)}</h3>
          <p style="margin:0; color:var(--text-muted);">${esc(role.shortDesc)}</p>
          <ul class="role-detail-list">
            ${role.details.map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <button type="button" class="btn btn-primary btn-sm" id="inviteForRoleBtn">
            Invite for ${esc(role.title)} →
          </button>
        </div>
      `;

      $("#inviteForRoleBtn")?.addEventListener("click", () => {
        const select = $("#inviteRole");
        if (select) {
          const match = Array.from(select.options).find((o) => o.value === role.title);
          if (match) select.value = role.title;
        }
        $("#contact")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => $("#inviteEvent")?.focus(), 450);
      });
    }

    $$("[data-role-id]", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRoleId = btn.dataset.roleId;
        renderRoles();
      });
    });
  }

  // ── Anime & Gaming Interests ────────────────────────────────────────────
  let activeInterestFilter = "all";

  function renderInterests() {
    $("#interestsIntro").textContent = DATA.interestsIntro;
    const grid = $("#interestsGrid");
    const items = DATA.interests.filter((item) =>
      activeInterestFilter === "all" ? true : item.category === activeInterestFilter
    );

    grid.innerHTML = items
      .map(
        (item) => `
      <article class="card interest-card" style="--item-accent:${esc(item.accent || "#f0a22d")};">
        <div class="interest-banner" data-interest-src="${esc(item.image || "")}">
          <span class="interest-tag">${esc(item.tag)}</span>
        </div>
        <div class="interest-body">
          <h3 class="interest-title">${esc(item.title)}</h3>
          <p class="interest-note">${esc(item.note)}</p>
        </div>
      </article>`
      )
      .join("");

    $$(".interest-banner", grid).forEach((banner) => {
      loadImageWithFallback(
        banner.dataset.interestSrc,
        "",
        (img) => banner.prepend(img),
        () => {}
      );
    });
  }

  // ── Gallery & Lightbox ──────────────────────────────────────────────────
  let activeGalleryFilter = "all";
  let currentGalleryItems = [];
  let lightboxState = { mode: null, index: 0 };

  function renderGallery() {
    const grid = $("#galleryGrid");
    currentGalleryItems = DATA.gallery.filter((item) =>
      activeGalleryFilter === "all" ? true : item.category === activeGalleryFilter
    );

    grid.innerHTML = currentGalleryItems
      .map(
        (item, idx) => `
      <button type="button" class="gallery-item" data-gal-index="${idx}" aria-label="Open ${esc(item.title)}">
        <div class="gallery-placeholder" id="galSlot-${esc(item.id)}">
          <div class="gallery-placeholder-icon">${ICONS.image}</div>
          <span class="gallery-placeholder-title">${esc(item.title)}</span>
          <span class="gallery-placeholder-path">${esc(item.folderHint || item.src)}</span>
        </div>
        <div class="gallery-overlay">
          <strong>${esc(item.title)}</strong>
          <span>${esc(item.caption)}</span>
        </div>
      </button>`
      )
      .join("");

    currentGalleryItems.forEach((item) => {
      loadImageWithFallback(
        item.src,
        item.title,
        (img) => {
          const slot = $(`#galSlot-${item.id}`);
          if (slot) {
            slot.replaceWith(img);
          }
        },
        () => {}
      );
    });

    $$("[data-gal-index]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        openGalleryLightbox(Number(btn.dataset.galIndex));
      });
    });
  }

  function openCertificateLightbox(index) {
    lightboxState = { mode: "certificates", index };
    renderLightbox();
    openModal("lightboxModal");
  }

  function openGalleryLightbox(index) {
    lightboxState = { mode: "gallery", index };
    renderLightbox();
    openModal("lightboxModal");
  }

  function renderLightbox() {
    const body = $("#lightboxBody");
    const list =
      lightboxState.mode === "certificates" ? DATA.certificates : currentGalleryItems;
    if (!list.length) return;

    const item = list[lightboxState.index];
    $("#lightboxPrev").style.visibility = list.length > 1 ? "visible" : "hidden";
    $("#lightboxNext").style.visibility = list.length > 1 ? "visible" : "hidden";

    if (lightboxState.mode === "certificates") {
      body.innerHTML = `
        <div class="lightbox-cert-wrap" id="lbCertWrap">
          ${buildCertificateMarkup(item)}
        </div>
        <div class="lightbox-caption">
          <h3 id="lightboxTitle">${esc(item.title)}</h3>
          <p>${esc(item.issuer)} · ${esc(item.dateLabel)} (${lightboxState.index + 1}/${list.length})</p>
        </div>
      `;
      loadImageWithFallback(
        item.image,
        item.title,
        (img) => {
          const wrap = $("#lbCertWrap");
          if (wrap) {
            wrap.innerHTML = "";
            wrap.appendChild(img);
          }
        },
        () => {}
      );
    } else {
      body.innerHTML = `
        <div class="lightbox-cert-wrap" id="lbGalWrap" style="display:grid; place-items:center; background:var(--bg-elevated);">
          <div class="gallery-placeholder">
            <div class="gallery-placeholder-icon">${ICONS.image}</div>
            <span class="gallery-placeholder-title">${esc(item.title)}</span>
            <span class="gallery-placeholder-path">Drop image at ${esc(item.folderHint || item.src)}</span>
          </div>
        </div>
        <div class="lightbox-caption">
          <h3 id="lightboxTitle">${esc(item.title)}</h3>
          <p>${esc(item.caption)} (${lightboxState.index + 1}/${list.length})</p>
        </div>
      `;
      loadImageWithFallback(
        item.src,
        item.title,
        (img) => {
          const wrap = $("#lbGalWrap");
          if (wrap) {
            wrap.innerHTML = "";
            wrap.appendChild(img);
          }
        },
        () => {}
      );
    }
  }

  function stepLightbox(delta) {
    const list =
      lightboxState.mode === "certificates" ? DATA.certificates : currentGalleryItems;
    if (list.length <= 1) return;
    lightboxState.index = (lightboxState.index + delta + list.length) % list.length;
    renderLightbox();
  }

  // ── Contact & Invite Builder ────────────────────────────────────────────
  function renderContact() {
    const p = DATA.profile;
    $("#closingNote").textContent = p.closingNote;
    $("#availabilityStatus").textContent = DATA.availability.status;
    $("#availabilityText").textContent = DATA.availability.description;

    $("#contactCards").innerHTML = `
      <div class="contact-card">
        <div>
          <span class="contact-card-label">Email</span>
          <a class="contact-card-value" href="mailto:${esc(p.email)}">${esc(p.email)}</a>
        </div>
        <button type="button" class="icon-btn" data-copy="${esc(p.email)}" data-label="Email copied!" aria-label="Copy email">
          ${ICONS.copy}
        </button>
      </div>
      <div class="contact-card">
        <div>
          <span class="contact-card-label">Phone</span>
          <a class="contact-card-value" href="tel:${esc(p.phone)}">${esc(p.phone)}</a>
        </div>
        <button type="button" class="icon-btn" data-copy="${esc(p.phone)}" data-label="Phone number copied!" aria-label="Copy phone">
          ${ICONS.copy}
        </button>
      </div>
      <div class="contact-card">
        <div>
          <span class="contact-card-label">Instagram</span>
          <a class="contact-card-value" href="${esc(p.instagramUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.instagramHandle)}</a>
        </div>
        <button type="button" class="icon-btn" data-copy="${esc(p.instagramHandle)}" data-label="Instagram handle copied!" aria-label="Copy Instagram handle">
          ${ICONS.copy}
        </button>
      </div>
      <div class="contact-card">
        <div>
          <span class="contact-card-label">Location</span>
          <span class="contact-card-value">${esc(p.location)}</span>
        </div>
      </div>
    `;

    const buildInviteText = () => {
      const eventName = $("#inviteEvent").value.trim() || "Upcoming Event";
      const type = $("#inviteType").value;
      const role = $("#inviteRole").value;
      const date = $("#inviteDate").value.trim() || "TBD";
      const msg = $("#inviteMessage").value.trim();

      return [
        `Hi Prasad,`,
        ``,
        `We'd love to invite you to volunteer for "${eventName}" (${type}).`,
        `• Role: ${role}`,
        `• Date / Timeline: ${date}`,
        msg ? `\n${msg}` : "",
        ``,
        `Let us know if you're available!`
      ]
        .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
        .join("\n");
    };

    $("#inviteForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const eventName = $("#inviteEvent").value.trim() || "Volunteering Opportunity";
      const subject = encodeURIComponent(`Volunteer Invite: ${eventName}`);
      const body = encodeURIComponent(buildInviteText());
      window.location.href = `mailto:${p.email}?subject=${subject}&body=${body}`;
      showToast("Opening email draft...");
    });

    $("#copyInviteBtn")?.addEventListener("click", () => {
      copyText(buildInviteText(), "Invite message copied!");
    });
  }

  // ── Filter Bindings ─────────────────────────────────────────────────────
  function bindFilterBar(containerSelector, onChange) {
    const container = $(containerSelector);
    if (!container) return;
    $$(".filter-pill", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-pill", container).forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        onChange(btn.dataset.filter);
      });
    });
  }

  // ── Modals ──────────────────────────────────────────────────────────────
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    const anyOpen = $$(".modal-backdrop").some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = "";
  }

  function initModals() {
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    $("#lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
    $("#lightboxNext")?.addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal-backdrop").forEach((m) => {
          if (!m.hidden) closeModal(m.id);
        });
      }
      if (!$("#lightboxModal").hidden) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      }
    });
  }

  // ── Mobile Menu, Scroll Progress, Scroll Spy, Reveal ────────────────────
  function initNavigationAndScroll() {
    const menuBtn = $("#mobileMenuBtn");
    const drawer = $("#mobileDrawer");

    menuBtn?.addEventListener("click", () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      menuBtn.setAttribute("aria-expanded", String(!open));
    });

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Global delegated copy buttons
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (btn) {
        copyText(btn.dataset.copy, btn.dataset.label || "Copied!");
      }
    });

    // Scroll progress & back-to-top
    const progressBar = $("#scrollProgress");
    const backBtn = $("#backToTop");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (backBtn) backBtn.hidden = window.scrollY < 420;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Active nav highlight
    const navLinks = $$(".nav-link");
    const sections = navLinks
      .map((l) => $(l.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === id));
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((s) => spy.observe(s));

      // Reveal animation
      const revealer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      $$(".reveal").forEach((el) => revealer.observe(el));
    } else {
      $$(".reveal").forEach((el) => el.classList.add("in-view"));
    }
  }

  // ── Init ────────────────────────────────────────────────────────────────
  initTheme();
  renderHero();
  renderAbout();
  renderExperiences();
  renderCertificates();
  renderSkills();
  renderRoles();
  renderInterests();
  renderGallery();
  renderContact();
  initModals();

  bindFilterBar("#experienceFilters", (filter) => {
    activeExpFilter = filter;
    renderExperiences();
  });
  bindFilterBar("#interestsFilters", (filter) => {
    activeInterestFilter = filter;
    renderInterests();
  });
  bindFilterBar("#galleryFilters", (filter) => {
    activeGalleryFilter = filter;
    renderGallery();
  });

  initNavigationAndScroll();
})();
