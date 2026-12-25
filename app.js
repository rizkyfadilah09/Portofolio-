/* ==========================================================================
   APP ENGINE — Portofolio Rizky Fadilah
   Handles view rendering (Home & Case Study), interactive filters,
   accessible lightbox, copy-email toast, scroll-spy dock, theme toggle,
   and GSAP + ScrollTrigger choreography (compositor-only, reduced-motion safe).
   ========================================================================== */

(function () {
  'use strict';

  var D = window.PORTOFOLIO || {};
  var html = document.documentElement;
  var mainEl = document.getElementById('main');
  var footerRoot = document.getElementById('siteFooter');
  var headerEl = document.getElementById('siteHeader');
  var progressEl = document.getElementById('scrollProgress');
  var REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HAS_FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var activeFilter = 'semua';
  var activeYear = 'semua';
  var trainingExpanded = false;
  var TRAINING_INITIAL_LIMIT = 6;
  var currentRoute = '';
  var gsapCtx = null;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function accentText(str) {
    return esc(str).replace(/\{([^}]*)\}/g, '<span class="serif-accent">$1</span>');
  }

  function plainText(str) {
    return String(str || '').replace(/[{}]/g, '');
  }

  var ICONS = {
    email: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    whatsapp: '<path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6z"/>',
    bank: '<path d="M3 21h18"/><path d="M3 10h18"/><path d="m12 3 9 7H3l9-7z"/><path d="M5 10v11"/><path d="M10 10v11"/><path d="M14 10v11"/><path d="M19 10v11"/>',
    campus: '<path d="m22 10-10-5L2 10l10 5 10-5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    zoom: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    doc: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>'
  };

  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.spark) + '</svg>';
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    var btn = $('#modeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = html.getAttribute('data-mode') === 'gelap' ? 'terang' : 'gelap';
      html.setAttribute('data-mode', next);
      var meta = $('#metaThemeColor');
      if (meta) meta.setAttribute('content', next === 'gelap' ? '#14100d' : '#f7f1e8');
      try { localStorage.setItem('portofolio.mode', next); } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     Toast Notification & Clipboard
     ------------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text); }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  /* ------------------------------------------------------------------------
     Accessible Lightbox Modal
     ------------------------------------------------------------------------ */
  var lightboxDlg = null;

  function openLightbox(src, title) {
    if (!lightboxDlg) {
      lightboxDlg = document.createElement('dialog');
      lightboxDlg.className = 'lightbox';
      lightboxDlg.setAttribute('aria-label', 'Pratinjau gambar');
      lightboxDlg.innerHTML =
        '<div class="lightbox-inner">' +
          '<button type="button" class="lightbox-close" aria-label="Tutup pratinjau">&times;</button>' +
          '<img src="" alt="">' +
          '<p class="lightbox-caption"></p>' +
        '</div>';
      document.body.appendChild(lightboxDlg);

      $('.lightbox-close', lightboxDlg).addEventListener('click', function () {
        lightboxDlg.close();
      });
      lightboxDlg.addEventListener('click', function (e) {
        if (e.target === lightboxDlg) lightboxDlg.close();
      });
    }

    var img = $('img', lightboxDlg);
    var cap = $('.lightbox-caption', lightboxDlg);
    img.src = src;
    img.alt = title || '';
    cap.textContent = title || '';
    if (typeof lightboxDlg.showModal === 'function') {
      lightboxDlg.showModal();
    } else {
      lightboxDlg.setAttribute('open', '');
    }
  }

  /* ------------------------------------------------------------------------
     Shared Rendering Helpers
     ------------------------------------------------------------------------ */
  function renderCertCard(c, attrs) {
    var extra = attrs || '';
    return '<li class="cert-card"' + extra + '>' +
      '<button type="button" class="cert-thumb" data-lightbox="' + esc(c.gambar) + '" data-title="' + esc(c.judul) + '" aria-label="Perbesar ' + esc(c.judul) + '">' +
        '<img src="' + esc(c.gambar) + '" alt="' + esc(c.judul) + '" loading="lazy" decoding="async">' +
        '<span class="cert-zoom-hint" aria-hidden="true">' + icon('zoom') + '</span>' +
      '</button>' +
      '<div class="cert-body">' +
        '<small class="cert-meta">' + esc(c.penerbit) + '</small>' +
        '<h3 class="cert-title">' + esc(c.judul) + '</h3>' +
        '<p class="cert-desc">' + esc(c.ket) + '</p>' +
        (c.tautan ? '<a class="cert-verify" href="' + esc(c.tautan) + '" target="_blank" rel="noopener">Verifikasi ' + icon('external') + '</a>' : '') +
      '</div>' +
    '</li>';
  }

  function renderFooter() {
    var k = D.kontak || {};
    var mailHref = 'mailto:' + (D.email || '');
    var year = new Date().getFullYear();

    var dockItem = function (id, href, label, ico) {
      return '<li data-dock="' + id + '"><a href="' + href + '" aria-label="' + esc(label) + '">' + icon(ico) + '<span>' + esc(label) + '</span></a></li>';
    };

    var httpSocials = (D.sosial || []).filter(function (s) { return /^https?:/.test(s.url); });

    footerRoot.innerHTML =
      '<section class="cta-section" id="kontak" aria-labelledby="ctaTitle">' +
        '<div class="container">' +
          '<div class="cta-card gsap-reveal">' +
            '<h2 id="ctaTitle">' + accentText(k.judul) + '</h2>' +
            '<p class="cta-desc">' + esc(k.ket) + '</p>' +
            '<div class="cta-actions">' +
              '<a class="btn btn-primary" href="' + esc(mailHref) + '">' + icon('email') + esc(k.tombolEmail || 'Kirim Email') + '</a>' +
              '<button class="btn btn-secondary" type="button" data-copy-email="' + esc(D.email || '') + '">' + icon('copy') + esc(k.tombolSalin || 'Salin Alamat') + '</button>' +
              (D.whatsapp ? '<a class="btn btn-secondary" href="' + esc(D.whatsapp) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(k.tombolWa || 'WhatsApp') + '</a>' : '') +
            '</div>' +
            '<p class="cta-email-text">' + esc(D.email || '') + '</p>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="dock-wrap">' +
            '<nav class="dock-pill" aria-label="Navigasi bawah">' +
              '<span class="dock-indicator" aria-hidden="true"></span>' +
              '<ul class="dock-list">' +
                dockItem('beranda', '#beranda', 'Beranda', 'home') +
                dockItem('karya', '#karya', 'Karya', 'code') +
                dockItem('sertifikat', '#sertifikat', 'Sertifikat', 'award') +
                dockItem('tentang', '#tentang', 'Tentang', 'users') +
                dockItem('kontak', '#kontak', 'Kontak', 'email') +
                httpSocials.map(function (s) {
                  return '<li class="dock-social"><a href="' + esc(s.url) + '" target="_blank" rel="me noopener" aria-label="' + esc(s.nama) + '" title="' + esc(s.nama) + '">' + icon(s.ikon) + '</a></li>';
                }).join('') +
              '</ul>' +
            '</nav>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<small>&copy; ' + year + ' ' + esc(D.nama) + '. Hak cipta karya dan konten dilindungi.</small>' +
            '<small>Template dasar oleh <a href="https://malikisaputra.biz.id" target="_blank" rel="noopener">Maliki Saputra</a></small>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* ------------------------------------------------------------------------
     Home View
     ------------------------------------------------------------------------ */
  function renderHome() {
    document.title = D.nama + ' — Banking, Data Analytics, AI & Front-End Development';
    var h = D.hero || {};
    var p = D.pernyataan || {};
    var k = D.karya || {};
    var s = D.sertifikat || {};
    var tr = D.pelatihan || {};
    var t = D.tentang || {};
    var cr = D.cara || {};

    var linkedin = (D.sosial || []).filter(function (item) { return item.ikon === 'linkedin'; })[0];
    var trainingYears = [];
    (tr.daftar || []).forEach(function (item) {
      if (trainingYears.indexOf(item.tahun) === -1) trainingYears.push(item.tahun);
    });
    trainingYears.sort(function (a, b) { return b - a; });

    var heroHtml =
      '<section class="hero" id="beranda" aria-labelledby="heroTitle">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<p class="hero-kicker hero-anim"><span class="hero-kicker-dot" aria-hidden="true"></span>' + esc(h.sapaan) + '</p>' +
            '<h1 class="hero-title hero-anim" id="heroTitle">' + esc(h.judulUtama) + '<span class="serif-accent">' + esc(h.judulAksen) + '</span></h1>' +
            '<p class="hero-lead hero-anim">' + esc(h.lead) + '</p>' +
            '<div class="hero-actions hero-anim">' +
              '<a class="btn btn-primary" href="#karya">Lihat Karya ' + icon('arrowRight', 'arrow-move') + '</a>' +
              '<a class="btn btn-secondary" href="mailto:' + esc(D.email) + '">' + icon('email') + 'Hubungi Saya</a>' +
              (linkedin ? '<a class="btn btn-secondary" href="' + esc(linkedin.url) + '" target="_blank" rel="me noopener" aria-label="Profil LinkedIn">' + icon('linkedin') + 'LinkedIn</a>' : '') +
            '</div>' +
            '<ul class="hero-meta hero-anim">' +
              (h.meta || []).map(function (m) {
                return '<li class="hero-meta-item">' + icon(m.ikon) + '<span>' + esc(m.teks) + '</span></li>';
              }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="hero-visual">' +
            '<figure class="hero-portrait-frame hero-visual-anim" id="heroPortrait">' +
              '<img src="' + esc(D.fotoHero) + '" alt="' + esc(D.fotoHeroAlt) + '" width="512" height="640" fetchpriority="high" decoding="async">' +
            '</figure>' +
            (h.kartuApung ? (
              '<div class="hero-float-card hero-visual-anim" id="heroFloat">' +
                '<span class="hero-float-icon">' + icon(h.kartuApung.ikon) + '</span>' +
                '<div><strong>' + esc(h.kartuApung.judul) + '</strong><span>' + esc(h.kartuApung.sub) + '</span></div>' +
              '</div>'
            ) : '') +
          '</div>' +
        '</div>' +
      '</section>';

    var manifestoHtml =
      '<section class="section" aria-labelledby="manifestoTitle">' +
        '<div class="container">' +
          '<div class="manifesto-card gsap-reveal">' +
            '<div class="manifesto-top">' +
              '<p class="eyebrow">' + esc(p.eyebrow) + '</p>' +
              '<h2 class="manifesto-quote" id="manifestoTitle">' + esc(p.teks) + '</h2>' +
            '</div>' +
            '<div class="pillar-grid">' +
              '<div class="pillar-col">' +
                '<h3>' + esc(p.kolomKiriJudul) + '</h3>' +
                '<ul class="pillar-list">' + (p.kiri || []).map(function (it) {
                  return '<li class="pillar-item">' + icon(it.ikon) + '<span>' + esc(it.teks) + '</span></li>';
                }).join('') + '</ul>' +
              '</div>' +
              '<div class="pillar-col">' +
                '<h3>' + esc(p.kolomKananJudul) + '</h3>' +
                '<ul class="pillar-list">' + (p.kanan || []).map(function (it) {
                  return '<li class="pillar-item">' + icon(it.ikon) + '<span>' + esc(it.teks) + '</span></li>';
                }).join('') + '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var projectsHtml =
      '<section class="section" id="karya" aria-labelledby="karyaTitle">' +
        '<div class="container">' +
          '<header class="section-header gsap-reveal">' +
            '<p class="eyebrow">' + esc(k.eyebrow) + '</p>' +
            '<h2 class="section-title" id="karyaTitle">' + accentText(k.judul) + '</h2>' +
            '<p class="section-subtitle">' + esc(k.subjudul) + '</p>' +
          '</header>' +
          '<div class="projects-grid">' +
            (k.daftar || []).map(function (item) {
              return '<article class="project-card gsap-batch-item">' +
                '<a class="project-media" href="#' + esc(item.id) + '" aria-label="Baca studi kasus ' + esc(item.label) + '">' +
                  '<div class="project-device">' +
                    '<div class="project-device-bar" aria-hidden="true"><span></span><span></span><span></span></div>' +
                    '<img src="' + esc(item.pratinjau) + '" alt="Pratinjau antarmuka ' + esc(item.label) + '" loading="lazy" decoding="async">' +
                  '</div>' +
                '</a>' +
                '<div class="project-body">' +
                  '<div class="project-meta-line">' +
                    '<span class="project-category">' + esc(item.kategori) + '</span>' +
                    '<span>' + esc(item.tahun) + '</span>' +
                  '</div>' +
                  '<h3 class="project-title">' + esc(plainText(item.judul)) + '</h3>' +
                  '<p class="project-summary">' + esc(item.ringkas) + '</p>' +
                  '<ul class="project-tags">' + (item.tag || []).map(function (tg) {
                    return '<li class="tag">' + esc(tg) + '</li>';
                  }).join('') + '</ul>' +
                  '<div class="project-actions">' +
                    (item.tautan ? '<a class="btn btn-primary btn-sm" href="' + esc(item.tautan) + '" target="_blank" rel="noopener">Buka Web Live ' + icon('external') + '</a>' : '') +
                    '<a class="btn btn-secondary btn-sm" href="#' + esc(item.id) + '">Studi Kasus ' + icon('arrowRight', 'arrow-move') + '</a>' +
                  '</div>' +
                '</div>' +
              '</article>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>';

    var statsHtml =
      '<div class="stats-grid">' +
        (D.statistik || []).map(function (st) {
          return '<div class="stat-card gsap-batch-item">' +
            '<p class="stat-value" data-count="' + esc(st.nilai) + '">' + esc(st.nilai) + '</p>' +
            '<p class="stat-label">' + esc(st.label) + '</p>' +
            '<p class="stat-desc">' + esc(st.ket) + '</p>' +
            '<small class="stat-source">' + esc(st.sumber) + '</small>' +
          '</div>';
        }).join('') +
      '</div>';

    var certsHtml =
      '<section class="section" id="sertifikat" aria-labelledby="sertifikatTitle">' +
        '<div class="container">' +
          '<header class="section-header gsap-reveal">' +
            '<p class="eyebrow">' + esc(s.eyebrow) + '</p>' +
            '<h2 class="section-title" id="sertifikatTitle">' + accentText(s.judul) + '</h2>' +
            '<p class="section-subtitle">' + esc(s.subjudul) + '</p>' +
          '</header>' +
          statsHtml +
          '<div class="filter-bar" role="group" aria-label="Filter kategori sertifikat">' +
            (s.kategori || []).map(function (cat) {
              var count = cat.id === 'semua'
                ? (s.daftar || []).length
                : (s.daftar || []).filter(function (c) { return c.kategori === cat.id; }).length;
              return '<button type="button" class="filter-btn" data-cert-filter="' + esc(cat.id) + '" aria-pressed="' + (cat.id === activeFilter ? 'true' : 'false') + '">' +
                esc(cat.label) + '<span class="filter-count">' + count + '</span></button>';
            }).join('') +
          '</div>' +
          '<ul class="certs-grid" id="certGrid">' +
            (s.daftar || []).map(function (c) {
              return renderCertCard(c, ' data-cat="' + esc(c.kategori) + '"');
            }).join('') +
          '</ul>' +
        '</div>' +
      '</section>';

    var trainingHtml =
      '<section class="section" id="pelatihan" aria-labelledby="pelatihanTitle">' +
        '<div class="container">' +
          '<header class="section-header gsap-reveal">' +
            '<p class="eyebrow">' + esc(tr.eyebrow) + '</p>' +
            '<h2 class="section-title" id="pelatihanTitle">' + accentText(tr.judul) + '</h2>' +
            '<p class="section-subtitle">' + esc(tr.subjudul) + '</p>' +
          '</header>' +
          '<div class="filter-bar" role="group" aria-label="Filter tahun pelatihan">' +
            '<button type="button" class="filter-btn" data-year-filter="semua" aria-pressed="' + (activeYear === 'semua' ? 'true' : 'false') + '">Semua<span class="filter-count">' + (tr.daftar || []).length + '</span></button>' +
            trainingYears.map(function (yr) {
              var count = (tr.daftar || []).filter(function (it) { return it.tahun === yr; }).length;
              return '<button type="button" class="filter-btn" data-year-filter="' + yr + '" aria-pressed="' + (String(activeYear) === String(yr) ? 'true' : 'false') + '">' +
                yr + '<span class="filter-count">' + count + '</span></button>';
            }).join('') +
          '</div>' +
          '<ul class="certs-grid" id="trainingGrid">' +
            (tr.daftar || []).map(function (c) {
              return renderCertCard(c, ' data-year="' + c.tahun + '"');
            }).join('') +
          '</ul>' +
          '<div class="section-expand" id="trainingExpandWrap">' +
            '<button type="button" class="btn btn-secondary" id="toggleTrainingBtn" aria-expanded="false"></button>' +
          '</div>' +
        '</div>' +
      '</section>';

    var dl = t.diLuar;
    var aboutHtml =
      '<section class="section" id="tentang" aria-labelledby="tentangTitle">' +
        '<div class="container">' +
          '<div class="about-grid">' +
            '<div class="about-media gsap-reveal">' +
              '<figure class="about-photo">' +
                '<img src="' + esc(D.fotoTentang) + '" alt="' + esc(D.fotoTentangAlt) + '" width="800" height="1000" loading="lazy" decoding="async">' +
              '</figure>' +
              '<div class="about-caption">' +
                '<div class="social-row">' + (D.sosial || []).map(function (soc) {
                  var isExt = /^https?:/.test(soc.url);
                  return '<a href="' + esc(soc.url) + '" aria-label="' + esc(soc.nama) + '"' + (isExt ? ' target="_blank" rel="me noopener"' : '') + '>' + icon(soc.ikon) + '</a>';
                }).join('') + '</div>' +
                '<div class="about-who"><strong>' + esc(D.nama) + '</strong><span>' + esc(D.kota) + '</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="gsap-reveal">' +
              '<header class="section-header align-left">' +
                '<p class="eyebrow">' + esc(t.eyebrow) + '</p>' +
                '<h2 class="section-title" id="tentangTitle">' + accentText(t.judul) + '</h2>' +
              '</header>' +
              '<div class="about-copy">' + (t.paragraf || []).map(function (para) {
                return '<p>' + esc(para) + '</p>';
              }).join('') + '</div>' +
              '<ol class="timeline" aria-label="Riwayat pengalaman dan pendidikan">' +
                (t.pengalaman || []).map(function (xp) {
                  return '<li class="timeline-item">' +
                    '<span class="timeline-role">' + esc(xp.peran) + '</span>' +
                    '<span class="timeline-org">' + esc(xp.tempat) + '</span>' +
                    '<span class="timeline-period">' + esc(xp.periode) + '</span>' +
                  '</li>';
                }).join('') +
              '</ol>' +
            '</div>' +
          '</div>' +
          (dl ? (
            '<article class="beyond-card gsap-reveal">' +
              '<button type="button" class="beyond-thumb" data-lightbox="' + esc(dl.gambar) + '" data-title="' + esc(dl.judul) + '" aria-label="Perbesar pencapaian ' + esc(dl.judul) + '">' +
                '<img src="' + esc(dl.gambar) + '" alt="' + esc(dl.judul) + '" loading="lazy" decoding="async">' +
              '</button>' +
              '<div class="beyond-copy">' +
                '<p class="eyebrow">Di luar pekerjaan</p>' +
                '<h3>' + esc(dl.judul) + '</h3>' +
                '<p class="beyond-meta">' + esc(dl.meta) + '</p>' +
                '<p>' + esc(dl.ket) + '</p>' +
                '<div class="beyond-stats">' + (dl.statistik || []).map(function (st) {
                  return '<div class="beyond-stat"><strong>' + esc(st.b) + '</strong><span>' + esc(st.t) + '</span></div>';
                }).join('') + '</div>' +
              '</div>' +
            '</article>'
          ) : '') +
        '</div>' +
      '</section>';

    var approachHtml =
      '<section class="section" id="cara" aria-labelledby="caraTitle">' +
        '<div class="container">' +
          '<header class="section-header gsap-reveal">' +
            '<p class="eyebrow">' + esc(cr.eyebrow) + '</p>' +
            '<h2 class="section-title" id="caraTitle">' + accentText(cr.judul) + '</h2>' +
          '</header>' +
          '<ol class="approach-list">' +
            (cr.daftar || []).map(function (step, idx) {
              return '<li class="approach-row gsap-batch-item">' +
                '<span class="approach-num" aria-hidden="true">0' + (idx + 1) + '</span>' +
                '<span class="approach-icon">' + icon(step.ikon) + '</span>' +
                '<div class="approach-content">' +
                  '<h3>' + esc(step.judul) + '</h3>' +
                  '<p class="approach-sub">' + esc(step.sub) + '</p>' +
                  '<p class="approach-desc">' + esc(step.ket) + '</p>' +
                '</div>' +
              '</li>';
            }).join('') +
          '</ol>' +
        '</div>' +
      '</section>';

    mainEl.innerHTML = heroHtml + manifestoHtml + projectsHtml + certsHtml + trainingHtml + aboutHtml + approachHtml;
    applyCertFilter();
    applyTrainingFilter();
  }

  function applyCertFilter() {
    var cards = $$('#certGrid .cert-card');
    cards.forEach(function (card) {
      var match = activeFilter === 'semua' || card.getAttribute('data-cat') === activeFilter;
      card.hidden = !match;
    });
    $$('[data-cert-filter]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-cert-filter') === activeFilter ? 'true' : 'false');
    });
  }

  function applyTrainingFilter() {
    var cards = $$('#trainingGrid .cert-card');
    var matched = cards.filter(function (card) {
      return activeYear === 'semua' || card.getAttribute('data-year') === String(activeYear);
    });
    var showAll = trainingExpanded || activeYear !== 'semua';
    var visibleCount = 0;

    cards.forEach(function (card) {
      var isMatch = activeYear === 'semua' || card.getAttribute('data-year') === String(activeYear);
      if (!isMatch) {
        card.hidden = true;
      } else if (showAll || visibleCount < TRAINING_INITIAL_LIMIT) {
        card.hidden = false;
        visibleCount++;
      } else {
        card.hidden = true;
      }
    });

    $$('[data-year-filter]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-year-filter') === String(activeYear) ? 'true' : 'false');
    });

    var wrap = $('#trainingExpandWrap');
    var toggle = $('#toggleTrainingBtn');
    if (wrap && toggle) {
      if (activeYear !== 'semua' || matched.length <= TRAINING_INITIAL_LIMIT) {
        wrap.hidden = true;
      } else {
        wrap.hidden = false;
        toggle.setAttribute('aria-expanded', trainingExpanded ? 'true' : 'false');
        toggle.textContent = trainingExpanded
          ? 'Tampilkan lebih ringkas'
          : 'Tampilkan semua ' + matched.length + ' pelatihan';
      }
    }
  }

  /* ------------------------------------------------------------------------
     Case Study View
     ------------------------------------------------------------------------ */
  function renderCaseStudy(project) {
    var list = (D.karya && D.karya.daftar) || [];
    var idx = list.indexOf(project);
    var nextProject = list[(idx + 1) % list.length];
    document.title = plainText(project.judul) + ' — ' + D.nama;

    mainEl.innerHTML =
      '<section class="case-hero">' +
        '<div class="container">' +
          '<a class="back-link hero-anim" href="#karya">' + icon('arrowLeft') + '<span>Kembali ke Karya</span></a>' +
          '<h1 class="case-title hero-anim">' + accentText(project.judul) + '</h1>' +
          '<p class="case-summary hero-anim">' + esc(project.ringkas) + '</p>' +
          '<ul class="case-meta-pills hero-anim">' + (project.tag || []).map(function (tg) {
            return '<li class="tag">' + esc(tg) + '</li>';
          }).join('') + '</ul>' +
          '<div class="case-actions hero-anim">' +
            (project.tautan ? '<a class="btn btn-primary" href="' + esc(project.tautan) + '" target="_blank" rel="noopener">Buka Web Live ' + icon('external') + '</a>' : '') +
            '<a class="btn btn-secondary" href="#beranda">Beranda</a>' +
          '</div>' +
          '<div class="case-showcase hero-visual-anim">' +
            '<figure class="case-phone">' +
              '<img src="' + esc(project.pratinjau) + '" alt="Tampilan penuh ' + esc(project.label) + '" loading="eager" decoding="async">' +
            '</figure>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="container">' +
        '<div class="case-body">' +
          '<aside class="case-aside" aria-label="Ringkasan proyek">' +
            '<div><dt>Kategori</dt><dd>' + esc(project.kategori) + '</dd></div>' +
            '<div><dt>Peran</dt><dd>' + esc(project.peran) + '</dd></div>' +
            '<div><dt>Tahun</dt><dd>' + esc(project.tahun) + '</dd></div>' +
          '</aside>' +
          '<article class="case-article">' +
            '<section class="case-block gsap-reveal"><h2>Latar Belakang &amp; Masalah</h2><p>' + esc(project.tantangan) + '</p></section>' +
            '<section class="case-block gsap-reveal"><h2>Solusi &amp; Fitur Utama</h2><p>' + esc(project.dilakukan) + '</p></section>' +
            '<section class="case-block gsap-reveal"><h2>Hasil</h2><p>' + esc(project.hasil) + '</p>' +
              '<ul class="case-stats">' + (project.statistik || []).map(function (st) {
                return '<li class="case-stat"><strong>' + esc(st.b) + '</strong><span>' + esc(st.t) + '</span></li>';
              }).join('') + '</ul>' +
            '</section>' +
            '<section class="case-block gsap-reveal"><h2>Lingkup Pengerjaan</h2>' +
              '<ul class="scope-list">' + (project.bagian || []).map(function (bg) {
                return '<li><span>' + esc(bg.t) + '</span><span class="scope-badge">' + esc(bg.p) + '</span></li>';
              }).join('') + '</ul>' +
            '</section>' +
            '<section class="case-block gsap-reveal"><h2>Pelajaran Utama</h2><blockquote class="lesson-quote">' + esc(project.pelajaran) + '</blockquote></section>' +
          '</article>' +
        '</div>' +
        (nextProject && nextProject !== project ? (
          '<a class="next-project gsap-reveal" href="#' + esc(nextProject.id) + '">' +
            '<div><small>Karya Berikutnya</small><strong>' + esc(plainText(nextProject.judul)) + '</strong></div>' +
            icon('arrowRight') +
          '</a>'
        ) : '') +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     GSAP + ScrollTrigger Motion (per gsap-skills best practices)
     ------------------------------------------------------------------------ */
  function refreshScrollTrigger() {
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  function initAnimations() {
    if (gsapCtx) {
      gsapCtx.revert();
      gsapCtx = null;
    }
    if (REDUCED_MOTION || !window.gsap || !window.ScrollTrigger) return;

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    gsapCtx = gsap.context(function () {
      // Hero above-the-fold entrance
      var heroItems = $$('.hero-anim');
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }

      var heroVisuals = $$('.hero-visual-anim');
      if (heroVisuals.length) {
        gsap.from(heroVisuals, {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }

      // Section reveals (transform + opacity only)
      $$('.gsap-reveal').forEach(function (el) {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.48,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true
          }
        });
      });

      // Batched reveals for grids & rows
      var batchItems = $$('.gsap-batch-item');
      if (batchItems.length) {
        gsap.set(batchItems, { y: 18, opacity: 0 });
        ScrollTrigger.batch(batchItems, {
          start: 'top 92%',
          once: true,
          onEnter: function (batch) {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity'
            });
          }
        });
      }

      // Stat counter animation
      $$('[data-count]').forEach(function (el) {
        var raw = el.getAttribute('data-count') || '';
        var m = raw.match(/^(\d+)([\s\S]*)$/);
        if (!m) return;
        var target = parseInt(m[1], 10);
        var suffix = m[2];
        var counter = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: function () {
            gsap.to(counter, {
              val: target,
              duration: 0.65,
              ease: 'power2.out',
              onUpdate: function () {
                el.textContent = Math.round(counter.val) + suffix;
              }
            });
          }
        });
      });

      // Subtle desktop pointer parallax on hero portrait using gsap.quickTo
      var heroSection = $('.hero');
      var portrait = $('#heroPortrait');
      var floatCard = $('#heroFloat');
      if (HAS_FINE_POINTER && heroSection && portrait) {
        var px = gsap.quickTo(portrait, 'x', { duration: 0.6, ease: 'power3.out' });
        var py = gsap.quickTo(portrait, 'y', { duration: 0.6, ease: 'power3.out' });
        var fx = floatCard ? gsap.quickTo(floatCard, 'x', { duration: 0.6, ease: 'power3.out' }) : null;
        var fy = floatCard ? gsap.quickTo(floatCard, 'y', { duration: 0.6, ease: 'power3.out' }) : null;

        heroSection.addEventListener('pointermove', function (e) {
          var rect = heroSection.getBoundingClientRect();
          var nx = (e.clientX - rect.left) / rect.width - 0.5;
          var ny = (e.clientY - rect.top) / rect.height - 0.5;
          px(nx * -12);
          py(ny * -10);
          if (fx && fy) {
            fx(nx * 16);
            fy(ny * 12);
          }
        });

        heroSection.addEventListener('pointerleave', function () {
          px(0); py(0);
          if (fx && fy) { fx(0); fy(0); }
        });
      }
    }, mainEl);
  }

  /* ------------------------------------------------------------------------
     Scroll UI: Progress Bar, Sticky Header, Scroll-Spy Nav & Dock
     ------------------------------------------------------------------------ */
  var dockRaf = 0;

  function moveDockIndicator(li) {
    var pill = $('.dock-pill');
    var ind = $('.dock-indicator');
    var list = $('.dock-list');
    if (!pill || !ind || !list) return;
    if (!li) {
      ind.style.opacity = '0';
      return;
    }
    ind.style.opacity = '1';
    ind.style.left = (list.offsetLeft + li.offsetLeft) + 'px';
    ind.style.width = li.offsetWidth + 'px';
  }

  function initScrollAndDock() {
    var lastY = window.scrollY;
    var ticking = false;
    var sectionIds = ['beranda', 'karya', 'sertifikat', 'tentang', 'kontak'];
    var activeId = 'beranda';

    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      var activeLi = null;
      $$('.dock-list li[data-dock]').forEach(function (li) {
        var isMatch = li.getAttribute('data-dock') === id;
        $('a', li).setAttribute('aria-current', isMatch ? 'true' : 'false');
        if (isMatch) activeLi = li;
      });
      $$('.site-nav a[href^="#"]').forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + id && !a.classList.contains('nav-cta'));
      });
      moveDockIndicator(activeLi);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      dockRaf = requestAnimationFrame(function () {
        ticking = false;
        var y = window.scrollY;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressEl) {
          var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
          progressEl.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        }
        if (headerEl) {
          var scrolled = y > 60;
          headerEl.classList.toggle('is-scrolled', scrolled);
          var hide = y > 260 && y > lastY + 8 && !headerEl.contains(document.activeElement);
          if (hide) headerEl.classList.add('is-hidden');
          else if (y < lastY - 6 || y <= 260) headerEl.classList.remove('is-hidden');
          lastY = y;
        }
        if (currentRoute === 'home') {
          var line = window.innerHeight * 0.4;
          var picked = 'beranda';
          var closest = -Infinity;
          sectionIds.forEach(function (id) {
            var sec = document.getElementById(id);
            if (!sec) return;
            var top = sec.getBoundingClientRect().top;
            if (top <= line && top > closest) {
              closest = top;
              picked = id;
            }
          });
          setActive(picked);
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      var activeLi = $('.dock-list li[data-dock="' + activeId + '"]');
      moveDockIndicator(activeLi);
    }, { passive: true });

    $$('.dock-list li[data-dock]').forEach(function (li) {
      var a = $('a', li);
      a.addEventListener('mouseenter', function () { moveDockIndicator(li); });
      a.addEventListener('focus', function () { moveDockIndicator(li); });
    });
    var dockList = $('.dock-list');
    if (dockList) {
      dockList.addEventListener('mouseleave', function () {
        moveDockIndicator($('.dock-list li[data-dock="' + activeId + '"]'));
      });
    }

    // Set initial indicator cleanly after layout settles
    setTimeout(function () {
      var initLi = $('.dock-list li[data-dock="' + activeId + '"]');
      if (initLi) $('a', initLi).setAttribute('aria-current', 'true');
      moveDockIndicator(initLi);
      onScroll();
    }, 60);
  }

  /* ------------------------------------------------------------------------
     Global Delegated Event Listeners
     ------------------------------------------------------------------------ */
  function initEvents() {
    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!target || !target.closest) return;

      // Lightbox trigger
      var lbBtn = target.closest('[data-lightbox]');
      if (lbBtn) {
        openLightbox(lbBtn.getAttribute('data-lightbox'), lbBtn.getAttribute('data-title'));
        return;
      }

      // Copy email button
      var copyBtn = target.closest('[data-copy-email]');
      if (copyBtn) {
        var email = copyBtn.getAttribute('data-copy-email');
        copyText(email).then(function (ok) {
          showToast(ok ? 'Alamat email disalin: ' + email : 'Salin manual: ' + email);
        });
        return;
      }

      // Mailto link also copies quietly
      var mailLink = target.closest('a[href^="mailto:"]');
      if (mailLink) {
        var addr = mailLink.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
        copyText(addr);
        showToast('Membuka aplikasi email (' + addr + ' ikut disalin).');
        return;
      }

      // Certificate category filter
      var certFilterBtn = target.closest('[data-cert-filter]');
      if (certFilterBtn) {
        activeFilter = certFilterBtn.getAttribute('data-cert-filter');
        applyCertFilter();
        refreshScrollTrigger();
        return;
      }

      // Training year filter
      var yearFilterBtn = target.closest('[data-year-filter]');
      if (yearFilterBtn) {
        activeYear = yearFilterBtn.getAttribute('data-year-filter');
        applyTrainingFilter();
        refreshScrollTrigger();
        return;
      }

      // Expand / collapse BCA training
      if (target.closest('#toggleTrainingBtn')) {
        trainingExpanded = !trainingExpanded;
        applyTrainingFilter();
        refreshScrollTrigger();
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Hash Router (No Page Reloads!)
     ------------------------------------------------------------------------ */
  function findProject(slug) {
    var list = (D.karya && D.karya.daftar) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === slug) return list[i];
    }
    return null;
  }

  function route(isInitial) {
    var rawHash = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
    var project = findProject(rawHash);

    if (project) {
      if (currentRoute !== project.id) {
        currentRoute = project.id;
        renderCaseStudy(project);
        initAnimations();
        window.scrollTo({ top: 0, behavior: 'auto' });
        refreshScrollTrigger();
      }
      return;
    }

    var wasCaseStudy = currentRoute !== 'home';
    if (currentRoute !== 'home') {
      currentRoute = 'home';
      renderHome();
      initAnimations();
    }

    if (rawHash) {
      var targetEl = document.getElementById(rawHash);
      if (targetEl) {
        var delay = wasCaseStudy && !isInitial ? 60 : 0;
        setTimeout(function () {
          targetEl.scrollIntoView({ behavior: isInitial ? 'auto' : 'smooth' });
        }, delay);
      }
    } else if (wasCaseStudy && !isInitial) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  renderFooter();
  initThemeToggle();
  initEvents();
  route(true);
  initScrollAndDock();

  window.addEventListener('hashchange', function () {
    route(false);
  });

  // Refresh ScrollTrigger once webfonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshScrollTrigger);
  }
})();
