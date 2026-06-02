// Shared site chrome — injects nav, drawer, member menu, footer; wires up
// drawer toggle, member menu, Clerk auth, scroll reveal, counter animation.
// Each page sets <body data-page="method"> (or similar) so the matching nav
// link gets an "active" state.

(function () {
  // ─── HTML chrome injection ──────────────────────────────────────────
  const navLinks = [
    { href: "method.html",       page: "method",       i18n: "nav.method",       label: "Method" },
    { href: "anatomy.html",      page: "anatomy",      i18n: "nav.anatomy",      label: "Anatomy" },
    { href: "posture.html",      page: "posture",      i18n: "nav.posture",      label: "Posture" },
    { href: "encyclopedia.html", page: "encyclopedia", i18n: "nav.encyclopedia", label: "Encyclopedia" },
    { href: "scoliosis.html",    page: "scoliosis",    i18n: "nav.scoliosis",    label: "Scoliosis" },
    { href: "program.html",      page: "program",      i18n: "nav.program",      label: "Program" },
    { href: "quiz.html",         page: "quiz",         i18n: "nav.quiz",         label: "Quiz" },
    { href: "about.html",        page: "about",        i18n: "nav.about",        label: "About" },
  ];

  function currentPage() {
    return (document.body && document.body.dataset.page) || "";
  }

  function renderTopLinks() {
    const cur = currentPage();
    return navLinks
      .map((l) => `<a href="${l.href}" data-i18n="${l.i18n}"${l.page === cur ? ' class="active"' : ""}>${l.label}</a>`)
      .join("");
  }

  function renderDrawerLinks() {
    return navLinks
      .map((l) => `<a href="${l.href}" onclick="closeDrawer()" data-i18n="${l.i18n}">${l.label}</a>`)
      .join("");
  }

  function injectChrome() {
    // Drawer overlay + drawer
    const drawer = document.createElement("div");
    drawer.innerHTML = `
      <div class="drawer-overlay" id="drawerOverlay" onclick="closeDrawer()"></div>
      <div class="drawer" id="drawer">
        ${renderDrawerLinks()}
        <div class="lang-toggle" role="group" aria-label="Language">
          <button data-lang-btn="en" onclick="window.PilatesI18n.setLang('en')">EN</button>
          <button data-lang-btn="th" onclick="window.PilatesI18n.setLang('th')">TH</button>
        </div>
        <div class="d-cta">
          <a href="#" class="mono" style="font-size:12px;letter-spacing:.06em;color:var(--ink-2);padding:0;" data-i18n="nav.signin">Sign in</a>
          <a href="pricing.html" class="btn-primary" style="display:inline-flex;justify-content:center;" data-i18n="nav.cta">Create account →</a>
        </div>
      </div>
      <nav class="top" id="topNav">
        <div class="top-inner">
          <a href="index.html" class="brand"><span class="dot"></span><span>pilates<span class="ext">.exe</span></span></a>
          <div class="top-links">${renderTopLinks()}</div>
          <div class="top-cta">
            <a href="#" class="mono nav-signin" style="font-size:12px;" data-i18n="nav.signin">Sign in</a>
            <a href="pricing.html" class="btn-pill solid" data-i18n="nav.cta">Create account →</a>
            <div class="lang-toggle" role="group" aria-label="Language">
              <button data-lang-btn="en" onclick="window.PilatesI18n.setLang('en')">EN</button>
              <button data-lang-btn="th" onclick="window.PilatesI18n.setLang('th')">TH</button>
            </div>
            <button class="ham" id="hamBtn" onclick="toggleDrawer()" aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>
      <div class="member-menu-overlay" id="memberMenuOverlay"></div>
      <div class="member-menu" id="memberMenu" role="menu" aria-hidden="true">
        <div class="member-menu-id">
          <div class="nm" id="memberMenuName">Member</div>
          <div class="em" id="memberMenuEmail"></div>
        </div>
        <div class="member-menu-eyebrow" data-i18n="member.modules">Your modules</div>
        <a href="anatomy.html" role="menuitem"><span data-i18n="footer.link.anatomy">Anatomy module</span><span class="arr">→</span></a>
        <a href="encyclopedia.html" role="menuitem"><span data-i18n="footer.link.encyclopedia">Encyclopedia</span><span class="arr">→</span></a>
        <a href="scoliosis.html" role="menuitem"><span data-i18n="footer.link.scoliosis">Scoliosis protocol</span><span class="arr">→</span></a>
        <a href="quiz.html" role="menuitem"><span data-i18n="footer.link.quiz">Interactive quiz</span><span class="arr">→</span></a>
        <div class="member-menu-sep"></div>
        <div class="member-menu-eyebrow" data-i18n="member.programs">Your programs</div>
        <div id="memberMenuPrograms"></div>
        <div class="member-menu-sep"></div>
        <button type="button" id="memberMenuProfile" role="menuitem" data-i18n="member.account">Manage account</button>
        <button type="button" class="signout" id="memberMenuSignout" role="menuitem" data-i18n="member.signout">Sign out</button>
      </div>
    `;
    // Insert chrome at very start of <body>
    while (drawer.firstChild) document.body.insertBefore(drawer.firstChild, document.body.firstChild);

    // Footer at end of body (before scripts)
    const foot = document.createElement("div");
    foot.innerHTML = `
      <footer class="bot">
        <div>
          <div class="brand-name">pilates<em>.exe</em></div>
          <div class="brand-blurb" data-i18n="footer.tagline">Made by pilates lover in Bangkok, Thailand.</div>
        </div>
        <div>
          <h5 data-i18n="footer.col.study">Study</h5>
          <ul>
            <li><a href="method.html" data-i18n="footer.link.method">The method</a></li>
            <li><a href="anatomy.html" data-i18n="footer.link.anatomy">Anatomy module</a></li>
            <li><a href="posture.html" data-i18n="footer.link.posture">Posture &amp; movement</a></li>
            <li><a href="scoliosis.html" data-i18n="footer.link.scoliosis">Scoliosis protocol</a></li>
          </ul>
        </div>
        <div>
          <h5 data-i18n="footer.col.practice">Practice</h5>
          <ul>
            <li><a href="encyclopedia.html" data-i18n="footer.link.encyclopedia">Encyclopedia</a></li>
            <li><a href="program.html" data-i18n="footer.link.program">Build a program</a></li>
            <li><a href="quiz.html" data-i18n="footer.link.quiz">Interactive quiz</a></li>
          </ul>
        </div>
        <div>
          <h5>Account</h5>
          <ul>
            <li><a href="#" data-i18n="nav.signin">Sign in</a></li>
            <li><a href="pricing.html" data-i18n="nav.membership">Membership</a></li>
            <li><a href="about.html" data-i18n="footer.link.about">About</a></li>
          </ul>
        </div>
      </footer>
      <footer class="colophon">
        <div class="l">
          <span>© 2026 pilates.exe</span>
          <span style="opacity:.4">·</span>
          <span>Chawanee S.</span>
        </div>
        <div data-i18n="footer.colophon.set">For instructors &amp; practitioners</div>
      </footer>
    `;
    while (foot.firstChild) document.body.appendChild(foot.firstChild);
  }

  // ─── Drawer ────────────────────────────────────────────────────────
  function toggleDrawer() {
    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("drawerOverlay");
    const ham = document.getElementById("hamBtn");
    const open = drawer.classList.toggle("open");
    overlay.classList.toggle("open", open);
    ham.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  function closeDrawer() {
    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("drawerOverlay");
    const ham = document.getElementById("hamBtn");
    if (!drawer) return;
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    ham.classList.remove("open");
    document.body.style.overflow = "";
  }
  window.toggleDrawer = toggleDrawer;
  window.closeDrawer = closeDrawer;

  // ─── Scroll reveal & counters ──────────────────────────────────────
  function wireReveal() {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -5% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));
    // Watch for dynamically added .reveal nodes (React mounts).
    const mo = new MutationObserver((muts) => {
      muts.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          if (n.classList && n.classList.contains("reveal")) revealIO.observe(n);
          n.querySelectorAll && n.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));
        })
      );
    });
    mo.observe(document.body, { childList: true, subtree: true });

    function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
    function animateValue(el, target, suffix, decimals) {
      const duration = 1800;
      const start = performance.now();
      function tick(now) {
        const elapsed = Math.min(now - start, duration);
        const p = easeOutExpo(elapsed / duration);
        const val = decimals ? (p * target).toFixed(1) : Math.round(p * target);
        el.textContent = Number(val).toLocaleString() + suffix;
        if (elapsed < duration) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const raw = el.dataset.count;
          if (!raw) return;
          const target = parseFloat(raw);
          const suffix = el.dataset.suffix || "";
          const decimals = raw.includes(".");
          counterIO.unobserve(el);
          animateValue(el, target, suffix, decimals);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => counterIO.observe(el));
  }

  // ─── Nav scroll state ──────────────────────────────────────────────
  function wireNavScroll() {
    const nav = document.getElementById("topNav");
    if (!nav) return;
    window.addEventListener(
      "scroll",
      () => nav.classList.toggle("scrolled", window.scrollY > 40),
      { passive: true }
    );
  }

  // ─── Clerk auth ────────────────────────────────────────────────────
  async function bootClerk() {
    const start = Date.now();
    while (!window.Clerk) {
      if (Date.now() - start > 12000) throw new Error("Clerk script did not load");
      await new Promise((r) => setTimeout(r, 30));
    }
    await window.Clerk.load();
    return window.Clerk;
  }
  window.clerkReady = bootClerk();

  function openAuth(mode) {
    closeDrawer();
    window.clerkReady
      .then((clerk) => {
        if (mode === "signin") clerk.openSignIn();
        else clerk.openSignUp();
      })
      .catch(() =>
        alert("Sign-up is temporarily unavailable. If you use an ad or tracker blocker, please disable it for this site and reload.")
      );
  }
  window.openAuth = openAuth;

  // ─── Member dropdown menu ──────────────────────────────────────────
  function wireMemberMenu() {
    const memberMenu = document.getElementById("memberMenu");
    const memberMenuOverlay = document.getElementById("memberMenuOverlay");
    if (!memberMenu || !memberMenuOverlay) return;

    function positionMemberMenu() {
      const anchor = document.querySelector("nav.top .top-cta a.mono");
      if (!anchor) return;
      const r = anchor.getBoundingClientRect();
      const mw = memberMenu.offsetWidth || 262;
      const left = Math.min(Math.max(12, r.right - mw), window.innerWidth - mw - 12);
      memberMenu.style.left = left + "px";
      memberMenu.style.top = r.bottom + 10 + "px";
    }
    function renderMemberPrograms(user) {
      const box = document.getElementById("memberMenuPrograms");
      if (!box) return;
      box.textContent = "";
      const programs =
        user && user.unsafeMetadata && Array.isArray(user.unsafeMetadata.programs)
          ? user.unsafeMetadata.programs
          : [];
      if (!programs.length) {
        const empty = document.createElement("div");
        empty.className = "member-menu-empty";
        empty.textContent = "No saved programs yet";
        box.appendChild(empty);
        return;
      }
      programs.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "member-menu-prog";
        btn.setAttribute("role", "menuitem");
        const nm = document.createElement("span");
        nm.textContent = p.name || "Untitled program";
        const arr = document.createElement("span");
        arr.className = "arr";
        arr.textContent = "→";
        btn.appendChild(nm);
        btn.appendChild(arr);
        btn.addEventListener("click", () => {
          closeMemberMenu();
          // Jump to the program page with the program id in the hash —
          // program-component.jsx listens for pilates:load-program and on
          // the program page it will fire once it mounts (see below).
          if (document.body.dataset.page === "program") {
            window.dispatchEvent(new CustomEvent("pilates:load-program", { detail: p.id }));
          } else {
            window.location.href = "program.html#program-id=" + encodeURIComponent(p.id);
          }
        });
        box.appendChild(btn);
      });
    }

    function openMemberMenu() {
      const user = window.Clerk && window.Clerk.user;
      if (!user) return;
      document.getElementById("memberMenuName").textContent =
        user.fullName || user.firstName || user.username || "Member";
      const email = user.primaryEmailAddress && user.primaryEmailAddress.emailAddress;
      document.getElementById("memberMenuEmail").textContent = email || "";
      renderMemberPrograms(user);
      positionMemberMenu();
      memberMenu.classList.add("open");
      memberMenuOverlay.classList.add("open");
      memberMenu.setAttribute("aria-hidden", "false");
    }
    function closeMemberMenu() {
      memberMenu.classList.remove("open");
      memberMenuOverlay.classList.remove("open");
      memberMenu.setAttribute("aria-hidden", "true");
    }
    function toggleMemberMenu() {
      closeDrawer();
      if (memberMenu.classList.contains("open")) closeMemberMenu();
      else openMemberMenu();
    }
    window.toggleMemberMenu = toggleMemberMenu;
    window.closeMemberMenu = closeMemberMenu;

    memberMenuOverlay.addEventListener("click", closeMemberMenu);
    window.addEventListener("pilates:programs-changed", () => {
      if (memberMenu.classList.contains("open")) {
        renderMemberPrograms(window.Clerk && window.Clerk.user);
        positionMemberMenu();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMemberMenu();
    });
    window.addEventListener("resize", () => {
      if (memberMenu.classList.contains("open")) positionMemberMenu();
    });
    document.getElementById("memberMenuProfile").addEventListener("click", () => {
      closeMemberMenu();
      window.clerkReady.then((c) => {
        if (c.openUserProfile) c.openUserProfile();
      });
    });
    document.getElementById("memberMenuSignout").addEventListener("click", () => {
      closeMemberMenu();
      if (window.Clerk) window.Clerk.signOut();
    });
  }

  function wireAuthTriggers() {
    const signInLinks = document.querySelectorAll('a[data-i18n="nav.signin"]');
    signInLinks.forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const clerk = window.Clerk;
        if (clerk && clerk.user && typeof window.toggleMemberMenu === "function") {
          window.toggleMemberMenu();
        } else {
          openAuth("signin");
        }
      });
    });

    function wireSignupTriggers() {
      document.querySelectorAll(".btn-pill.solid, .plan-cta, .btn-primary").forEach((btn) => {
        if (btn.dataset.wired) return;
        const txt = (btn.textContent || "").trim().toLowerCase();
        if (txt.includes("account")) {
          btn.dataset.wired = "1";
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            openAuth("signup");
          });
        }
      });
    }
    wireSignupTriggers();
    // Re-run when i18n swaps labels in.
    window.addEventListener("pilates:i18n-applied", wireSignupTriggers);

    function reflectClerkAuth() {
      const user = window.Clerk && window.Clerk.user;
      signInLinks.forEach((a) => {
        if (user) {
          a.removeAttribute("data-i18n");
          a.textContent = "";
          if (user.imageUrl) {
            const im = document.createElement("img");
            im.className = "nav-avatar";
            im.src = user.imageUrl;
            im.alt = user.firstName || user.username || "Account";
            a.appendChild(im);
          } else {
            a.textContent = "· " + (user.firstName || user.username || "Account");
          }
          a.title = "Account menu";
        } else {
          a.setAttribute("data-i18n", "nav.signin");
          a.textContent = window.PilatesI18n ? window.PilatesI18n.t("nav.signin") : "Sign in";
          a.removeAttribute("title");
        }
      });
      document.documentElement.setAttribute("data-auth", user ? "in" : "out");
      window.dispatchEvent(new CustomEvent("pilates:auth", { detail: user || null }));
    }
    window.clerkReady.then((clerk) => {
      reflectClerkAuth();
      clerk.addListener(() => reflectClerkAuth());
    });
  }

  // ─── Boot ──────────────────────────────────────────────────────────
  function boot() {
    injectChrome();
    wireNavScroll();
    wireReveal();
    wireMemberMenu();
    wireAuthTriggers();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
