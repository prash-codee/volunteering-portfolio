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
    const certCount = DATA.experiences.filter((e) => Boolean(e.certificate)).length;
    const stats = [
      { value: DATA.experiences.length, label: "Experiences" },
      { value: certCount, label: "Certificates" },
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

    grid.innerHTML = items
      .map(
        (exp) => `
      <button type="button" class="card exp-card" data-exp-id="${esc(exp.id)}">
        <div class="exp-cover ${exp.certificate ? "exp-cover-cert" : ""}" data-tone="${esc(exp.placeholderTone || "amber")}" data-cover-src="${esc(exp.certificate ? exp.certificate.image || "" : exp.coverImage || "")}">
          ${
            exp.certificate
              ? `<div class="exp-cover-cert-fallback">${buildCertificateMarkup(exp.certificate)}</div>`
              : ""
          }
          <div class="exp-cover-content">
            <span class="exp-badge">
              ${exp.certificate ? ICONS.award : ""}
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
            <span>${exp.certificate ? "View certificate & details" : "View photos & details"}</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </button>`
      )
      .join("");

    // Hydrate cover banners (certificate sneak peek for cert cards, cover photo for event cards)
    $$(".exp-cover", grid).forEach((cover) => {
      const src = cover.dataset.coverSrc;
      loadImageWithFallback(
        src,
        "",
        (img) => {
          cover.querySelector(".exp-cover-cert-fallback")?.remove();
          cover.prepend(img);
        },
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

    const body = $("#experienceModalBody");
    const cert = exp.certificate || null;
    const photos = Array.isArray(exp.photos) ? exp.photos : [];

    body.innerHTML = `
      ${
        cert
          ? `<div class="modal-top-media">
              <div class="modal-media-head">
                <span class="modal-section-label" style="margin:0;">Certificate of Appreciation</span>
                <button type="button" class="btn btn-primary btn-sm" id="expModalCertFullBtn">
                  <span>View Full Size</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
              <button type="button" class="modal-cert-card" id="expModalCertBtn" aria-label="View full size ${esc(cert.title)}">
                <div class="cert-preview modal-cert-preview" id="expModalCertPreview">
                  ${buildCertificateMarkup(cert)}
                </div>
              </button>
            </div>`
          : `<div class="modal-top-media">
              <div class="modal-cover exp-cover" data-tone="${esc(exp.placeholderTone || "amber")}" id="expModalCover" style="height:auto; align-items:center; justify-content:center; margin-bottom:0;">
                <div style="position:relative; z-index:1; text-align:center; padding:20px; color:#f3f5f8;">
                  <span class="exp-cover-label">${esc(exp.placeholderLabel || exp.organization)}</span>
                </div>
              </div>
              <div class="modal-media-actions" id="expModalCoverActions" hidden>
                <button type="button" class="btn btn-primary btn-sm" id="expModalCoverFullBtn">
                  <span>View Full Size</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>`
      }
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
        photos.length
          ? `<div class="modal-section" id="expPhotosSection" hidden>
              <h3 class="modal-section-label">Event Photos</h3>
              <div class="modal-photos-grid" id="expPhotosGrid"></div>
            </div>`
          : ""
      }
    `;

    // Wire certificate preview at top of modal (if this experience has one)
    if (cert) {
      loadImageWithFallback(
        cert.image,
        cert.title,
        (img) => {
          const preview = $("#expModalCertPreview");
          if (preview) {
            preview.innerHTML = "";
            preview.appendChild(img);
          }
        },
        () => {}
      );

      const openFullCert = () => openCustomLightbox([cert], 0, "certificate");
      $("#expModalCertBtn")?.addEventListener("click", openFullCert);
      $("#expModalCertFullBtn")?.addEventListener("click", openFullCert);
    } else {
      // No certificate: wire cover image & full-size button on top of modal
      loadImageWithFallback(
        exp.coverImage,
        exp.title,
        (img) => {
          const cover = $("#expModalCover");
          if (cover) {
            cover.innerHTML = "";
            cover.appendChild(img);
            cover.style.cursor = "pointer";
            cover.addEventListener("click", () => {
              openCustomLightbox([{ title: exp.title, caption: exp.organization, src: exp.coverImage }], 0, "gallery");
            });
          }
          const actions = $("#expModalCoverActions");
          if (actions) actions.hidden = false;
          $("#expModalCoverFullBtn")?.addEventListener("click", () => {
            openCustomLightbox([{ title: exp.title, caption: exp.organization, src: exp.coverImage }], 0, "gallery");
          });
        },
        () => {}
      );
    }

    // Populate any uploaded event photos inside the experience modal
    if (photos.length) {
      const loadedPhotos = [];
      const section = $("#expPhotosSection");
      const grid = $("#expPhotosGrid");

      photos.forEach((photo) => {
        loadImageWithFallback(
          photo.src,
          photo.caption || exp.title,
          (img) => {
            const idx = loadedPhotos.length;
            loadedPhotos.push({
              title: exp.title,
              caption: photo.caption || exp.title,
              src: photo.src
            });
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "modal-photo-tile";
            tile.setAttribute("aria-label", `View ${photo.caption || exp.title}`);
            tile.appendChild(img);
            tile.addEventListener("click", () => {
              openCustomLightbox(loadedPhotos, idx, "gallery");
            });
            grid?.appendChild(tile);
            if (section) section.hidden = false;
          },
          () => {}
        );
      });
    }

    openModal("experienceModal");
  }

  // ── Certificate Preview Helper (Used inside Experience Modals) ──────────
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
          <span>${esc(cert.issuer)}</span>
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

    const printRoles = $("#printRolesList");
    if (printRoles) {
      printRoles.innerHTML = DATA.preferredRoles
        .map(
          (r) => `
        <div class="print-role-card">
          <h4>${esc(r.title)}</h4>
          <p>${esc(r.shortDesc)}</p>
        </div>`
        )
        .join("");
    }

    $$("[data-role-id]", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRoleId = btn.dataset.roleId;
        renderRoles();
      });
    });
  }

  // ── Lightbox ────────────────────────────────────────────────────────────
  let lightboxState = { mode: "gallery", items: [], index: 0 };

  function openCustomLightbox(items, index, mode = "gallery") {
    lightboxState = { mode, items, index };
    renderLightbox();
    openModal("lightboxModal");
  }

  function renderLightbox() {
    const body = $("#lightboxBody");
    const list = lightboxState.items || [];
    if (!list.length) return;

    const item = list[lightboxState.index];
    $("#lightboxPrev").style.visibility = list.length > 1 ? "visible" : "hidden";
    $("#lightboxNext").style.visibility = list.length > 1 ? "visible" : "hidden";

    if (lightboxState.mode === "certificate") {
      body.innerHTML = `
        <div class="lightbox-cert-wrap" id="lbCertWrap">
          ${buildCertificateMarkup(item)}
        </div>
        <div class="lightbox-caption">
          <h3 id="lightboxTitle">${esc(item.title)}</h3>
          <p>${esc(item.issuer)} · ${esc(item.dateLabel)}</p>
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
            <span class="gallery-placeholder-path">Photo coming soon</span>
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
    const list = lightboxState.items || [];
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
        if (!$("#lightboxModal").hidden) {
          closeModal("lightboxModal");
        } else if (!$("#experienceModal").hidden) {
          closeModal("experienceModal");
        }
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

  // ── Print-Only Full-Size Certificates & Event Photos (Last PDF Pages) ───
  function renderPrintCertificates() {
    const container = $("#printCertificatesSection");
    if (!container) return;

    const certs = DATA.experiences
      .filter((e) => Boolean(e.certificate))
      .map((e) => ({ ...e.certificate, eventTitle: e.title }));

    // Collect unique event photos across all experiences (skipping certificates)
    const seen = new Set();
    const eventPhotos = [];
    DATA.experiences.forEach((e) => {
      const list = Array.isArray(e.photos) && e.photos.length
        ? e.photos
        : e.coverImage
        ? [{ src: e.coverImage, caption: e.title }]
        : [];
      list.forEach((ph) => {
        if (!ph?.src || seen.has(ph.src)) return;
        seen.add(ph.src);
        eventPhotos.push({
          src: ph.src,
          title: ph.caption || e.title,
          subtitle: `${e.organization} · ${e.location}`
        });
      });
    });

    if (!certs.length && !eventPhotos.length) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = `
      ${
        certs.length
          ? `<div class="print-certs-block">
              <div class="print-certs-head">
                <span class="section-num">CERTIFICATES</span>
                <h2 class="section-title">Certificates of Appreciation</h2>
              </div>
              <div class="print-certs-grid">
                ${certs
                  .map(
                    (c, i) => `
                  <figure class="print-cert-item">
                    <div class="print-cert-frame" id="printCertFrame-${i}">
                      ${buildCertificateMarkup(c)}
                    </div>
                    <figcaption>
                      <strong>${esc(c.title)}</strong>
                      <span>${esc(c.issuer)} · ${esc(c.dateLabel)}</span>
                    </figcaption>
                  </figure>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
      ${
        eventPhotos.length
          ? `<div class="print-photos-block" id="printPhotosBlock">
              <div class="print-certs-head">
                <span class="section-num">EVENT PHOTOS</span>
                <h2 class="section-title">Katha &amp; Kaudi &amp; Event Highlights</h2>
              </div>
              <div class="print-certs-grid" id="printPhotosGrid">
                ${eventPhotos
                  .map(
                    (ph, i) => `
                  <figure class="print-cert-item" id="printPhotoItem-${i}">
                    <div class="print-cert-frame">
                      <img src="${esc(ph.src)}" alt="${esc(ph.title)}" loading="eager" decoding="sync" />
                    </div>
                    <figcaption>
                      <strong>${esc(ph.title)}</strong>
                      <span>${esc(ph.subtitle)}</span>
                    </figcaption>
                  </figure>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    `;

    certs.forEach((c, i) => {
      loadImageWithFallback(
        c.image,
        c.title,
        (img) => {
          const frame = $(`#printCertFrame-${i}`);
          if (frame) {
            frame.innerHTML = "";
            frame.appendChild(img);
          }
        },
        () => {}
      );
    });

    // Remove any event photo card whose image file doesn't exist so zero blank boxes print
    const photosBlock = $("#printPhotosBlock");
    if (photosBlock) {
      const figs = $$(".print-cert-item", photosBlock);
      const syncBlockVisibility = () => {
        const remaining = $$(".print-cert-item", photosBlock).length;
        photosBlock.hidden = remaining === 0;
      };
      figs.forEach((fig) => {
        const img = fig.querySelector("img");
        if (!img) return;
        img.addEventListener("error", () => {
          fig.remove();
          syncBlockVisibility();
        });
      });
    }
  }

  // ── Download as PDF (Crisp Vector Print Layout) ─────────────────────────
  function initDownloadPdf() {
    const waitForPrintImages = () => {
      const imgs = $$("#printCertificatesSection img");
      if (!imgs.length) return Promise.resolve();
      const pending = imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      });
      return Promise.race([
        Promise.all(pending),
        new Promise((resolve) => setTimeout(resolve, 2500))
      ]);
    };

    const triggerPrint = async () => {
      const prevFilter = activeExpFilter;
      const prevTitle = document.title;

      // Ensure every experience and animated element is visible in the PDF
      if (activeExpFilter !== "all") {
        activeExpFilter = "all";
        renderExperiences();
      }
      $$(".reveal").forEach((el) => el.classList.add("in-view"));
      document.title = `${DATA.profile.fullName} - Event Volunteer Portfolio`;

      await waitForPrintImages();

      const restore = () => {
        document.title = prevTitle;
        if (prevFilter !== "all") {
          activeExpFilter = prevFilter;
          renderExperiences();
        }
        window.removeEventListener("afterprint", restore);
      };
      window.addEventListener("afterprint", restore);
      setTimeout(() => window.print(), 120);
    };

    $("#heroDownloadPdf")?.addEventListener("click", triggerPrint);
    $("#headerDownloadPdf")?.addEventListener("click", triggerPrint);
  }

  // ── Init ────────────────────────────────────────────────────────────────
  initTheme();
  renderHero();
  renderAbout();
  renderExperiences();
  renderPrintCertificates();
  renderSkills();
  renderRoles();
  renderContact();
  initModals();
  initDownloadPdf();

  bindFilterBar("#experienceFilters", (filter) => {
    activeExpFilter = filter;
    renderExperiences();
  });

  initNavigationAndScroll();
})();
