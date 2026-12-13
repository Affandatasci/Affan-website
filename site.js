/* affankhan.net — one small script for every page. No libraries. */
(function () {
  'use strict';

  function track(name, extra) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', 'cta_click', Object.assign({ button: name }, extra || {})); } catch (e) {}
  }

  /* ---------- Year in the footer ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- Header: border on scroll, mobile menu ---------- */
  var header = document.getElementById('siteHeader');
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* ---------- Highlight the nav link of the section on screen ---------- */
  var links = nav ? nav.querySelectorAll('.nav__list a[href^="#"]') : [];
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var a = byId[en.target.id];
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Demo videos: one window, three videos ---------- */
  var VIDEOS = {
    voice:    { src: 'demo-voice.mp4',    poster: 'demo-voice.jpg',    title: 'Phone receptionist demo',  portrait: true,  event: 'voice_demo' },
    whatsapp: { src: 'demo-whatsapp.mp4', poster: 'demo-whatsapp.jpg', title: 'WhatsApp assistant demo',  portrait: false, event: 'whatsapp_demo' },
    shopify:  { src: 'demo-shopify.mp4',  poster: 'demo-shopify.jpg',  title: 'Shopify order lookup demo', portrait: false, event: 'start_project' }
  };
  var dialog = document.getElementById('videoDialog');
  var dVideo = document.getElementById('dialogVideo');
  var dTitle = document.getElementById('videoTitle');
  var dClose = document.getElementById('videoClose');
  var lastOpener = null;

  function wireStatus(video, box) {
    if (!video || !box || video.__wired) return;
    video.__wired = true;
    var msg = box.querySelector('.video-msg');
    function say(text) { if (msg) msg.textContent = text; }
    video.addEventListener('waiting', function () { if (!video.paused) { box.classList.add('is-loading'); say('Loading video...'); } });
    video.addEventListener('playing', function () { box.classList.remove('is-loading', 'is-error'); say(''); });
    video.addEventListener('error', function () {
      box.classList.remove('is-loading');
      box.classList.add('is-error');
      say('This video could not load. Please refresh the page.');
    });
  }

  function openVideo(key, opener) {
    var v = VIDEOS[key];
    if (!v || !dialog || !dVideo) return;
    lastOpener = opener || null;
    var frame = dialog.querySelector('.video-dialog__frame');
    wireStatus(dVideo, frame);
    frame.classList.remove('is-error', 'is-loading');
    dialog.classList.toggle('video-dialog--portrait', !!v.portrait);
    if (dTitle) dTitle.textContent = v.title;
    if (dVideo.getAttribute('src') !== v.src) {
      dVideo.setAttribute('poster', v.poster);
      dVideo.setAttribute('src', v.src);
    }
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    var p = dVideo.play();
    if (p && p.catch) p.catch(function () {});
    track(v.event);
  }

  function closeVideo() {
    if (!dialog) return;
    if (dVideo) dVideo.pause();
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  if (dialog) {
    dialog.addEventListener('close', function () {
      if (dVideo) dVideo.pause();
      if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus();
    });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeVideo(); });
    if (dClose) dClose.addEventListener('click', closeVideo);
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest ? e.target.closest('[data-video]') : null;
    if (opener) { e.preventDefault(); openVideo(opener.getAttribute('data-video'), opener); return; }
    var t = e.target.closest ? e.target.closest('[data-track]') : null;
    if (t) track(t.getAttribute('data-track'));
  });

  /* Start fetching a demo video when the visitor points at its button (the files are small) */
  document.querySelectorAll('[data-video]').forEach(function (el) {
    function warm() {
      var v = VIDEOS[el.getAttribute('data-video')];
      if (!v || el.__warm) return;
      el.__warm = true;
      var link = document.createElement('link');
      link.rel = 'prefetch'; link.href = v.src; link.as = 'video';
      document.head.appendChild(link);
    }
    el.addEventListener('pointerenter', warm, { passive: true });
    el.addEventListener('focus', warm, { passive: true });
    el.addEventListener('touchstart', warm, { passive: true });
  });

  /* ---------- Channel tabs (Phone / WhatsApp / Email / Shopify) ---------- */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    function selectTab(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      track('channel_' + (tab.getAttribute('data-channel') || 'tab'));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(t, false); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); selectTab(n, true); }
      });
    });
  }

  /* ---------- Intro video in About ---------- */
  var intro = document.getElementById('introVideo');
  if (intro) {
    var iv = intro.querySelector('video');
    var ib = intro.querySelector('.intro-video__play');
    wireStatus(iv, intro);
    if (iv && ib) {
      ib.addEventListener('click', function () {
        intro.classList.add('is-playing');
        iv.controls = true;
        iv.preload = 'auto';
        var p = iv.play();
        if (p && p.catch) p.catch(function () {});
        iv.focus();
        track('intro_video');
      });
    }
  }

  /* ---------- Case study pages: hide a screenshot if its file is missing ---------- */
  document.querySelectorAll('.cs-figure img').forEach(function (img) {
    function hide() { var f = img.closest('.cs-figure'); if (f) f.classList.add('is-missing'); }
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener('error', hide);
  });
})();
