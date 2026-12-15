/*
 * TreeGen Studio 中文翻译引擎 / runtime translator
 * 用法：先加载 zh-CN.js（定义 window.TREEGEN_ZH），再加载本文件，然后调用
 *   window.TreeGenI18n.enable()     开启中文
 *   window.TreeGenI18n.disable()    还原英文
 *   window.TreeGenI18n.toggle()     切换
 * 原理：不碰上游构建产物，只在运行时改写可见文本与 title/placeholder/aria-label，
 * 并用 MutationObserver 跟随面板重绘；词典里没有的文案保持英文。
 */
(function () {
  'use strict';
  if (window.TreeGenI18n) return;

  const dict = window.TREEGEN_ZH || {};
  const rules = Array.isArray(dict.__rules) ? dict.__rules : [];
  // CODE 不跳过：着色器属性面板用 <code> 显示节点键名（如 canopy），需要一起翻译
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, PRE: 1, TITLE: 1 };
  const ATTRS = ['title', 'placeholder', 'aria-label', 'aria-description', 'alt'];

  // 大小写不敏感的兜底索引：DOM 里常被 CSS text-transform 显示成 "Base Colour"，
  // 而源码里是 "Base colour"，这样两种写法都能命中。
  const lower = new Map();
  Object.keys(dict).forEach(function (k) {
    if (k === '__rules') return;
    const lk = k.toLowerCase();
    if (!lower.has(lk)) lower.set(lk, dict[k]);
  });

  const cache = new Map();
  let enabled = false;
  let observer = null;
  let scheduled = false;
  const pendingRoots = new Set();

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function tr(raw) {
    if (typeof raw !== 'string' || raw.length < 2) return raw;
    if (!/[A-Za-z]/.test(raw)) return raw;
    let cached = cache.get(raw);
    if (cached !== undefined) return cached;

    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    // 连续空白归一，才能匹配源码里带对位空格的提示行
    const core = raw.trim().replace(/\s+/g, ' ');
    let out = raw;

    if (has(dict, core) && typeof dict[core] === 'string') {
      out = lead + dict[core] + trail;
    } else if (lower.has(core.toLowerCase())) {
      out = lead + lower.get(core.toLowerCase()) + trail;
    } else {
      for (let i = 0; i < rules.length; i++) {
        const re = rules[i][0];
        const rep = rules[i][1];
        const m = core.match(re);
        if (!m) continue;
        const filled = rep.replace(/\$(\d)/g, function (_, idx) {
          const g = m[Number(idx)];
          if (g == null) return '';
          const inner = tr(g);
          return inner.trim();
        });
        out = lead + filled + trail;
        break;
      }
    }
    cache.set(raw, out);
    return out;
  }

  function skipNode(node) {
    const p = node.parentNode;
    if (!p) return true;
    const tag = p.nodeName;
    if (SKIP_TAGS[tag]) return true;
    if (p.closest && p.closest('[data-tg-ignore]')) return true;
    return false;
  }

  /* ---------- 文本节点 ---------- */
  const textOrigin = new WeakMap();

  function applyText(node) {
    if (skipNode(node)) return;
    if (!textOrigin.has(node)) textOrigin.set(node, node.nodeValue);
    const base = textOrigin.get(node);
    if (typeof base !== 'string') return;
    const next = tr(base);
    if (next !== node.nodeValue) node.nodeValue = next;
  }

  /* ---------- 属性 ---------- */
  const attrOrigin = new WeakMap();

  function applyAttrs(el) {
    let saved = attrOrigin.get(el);
    if (!saved) {
      saved = {};
      attrOrigin.set(el, saved);
    }
    for (let i = 0; i < ATTRS.length; i++) {
      const name = ATTRS[i];
      if (!el.hasAttribute(name)) continue;
      if (!has(saved, name)) saved[name] = el.getAttribute(name);
      const base = saved[name];
      const next = tr(base);
      // 只在真正需要时才写，写同值也会触发 attribute 记录，会自激成死循环
      if (next !== base && el.getAttribute(name) !== next) el.setAttribute(name, next);
    }
    // 可编辑输入框里的值（如图名 "Woodland daylight"、节点标签 "Leaf light"）
    // 也必须走属性，否则标题一直是英文；正在输入的那个框不动，避免抢光标。
    const tag = el.nodeName;
    if ((tag === 'INPUT' || tag === 'TEXTAREA') && el !== document.activeElement) {
      const v = el.value;
      if (typeof v === 'string' && v.length > 1) {
        const nv = tr(v);
        if (nv !== v) el.value = nv;
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      applyText(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) applyAttrs(root);

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === Node.ELEMENT_NODE) return SKIP_TAGS[n.nodeName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n = walker.currentNode;
    while (n) {
      if (n.nodeType === Node.TEXT_NODE) applyText(n);
      else applyAttrs(n);
      n = walker.nextNode();
    }
  }

  function flush() {
    scheduled = false;
    const roots = Array.from(pendingRoots);
    pendingRoots.clear();
    for (let i = 0; i < roots.length; i++) walk(roots[i]);
  }

  function queue(root) {
    if (!enabled || !root) return;
    pendingRoots.add(root);
    if (scheduled) return;
    scheduled = true;
    Promise.resolve().then(flush);
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver(function (records) {
      for (let i = 0; i < records.length; i++) {
        const r = records[i];
        if (r.type === 'characterData') queue(r.target);
        else if (r.type === 'attributes') queue(r.target);
        else if (r.type === 'childList') {
          for (let j = 0; j < r.addedNodes.length; j++) queue(r.addedNodes[j]);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function restore() {
    Object.keys(SKIP_TAGS);
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, null);
    let n = walker.currentNode;
    while (n) {
      const base = textOrigin.get(n);
      if (typeof base === 'string' && n.nodeValue !== base) n.nodeValue = base;
      n = walker.nextNode();
    }
    // 属性还原
    const all = document.querySelectorAll('[title],[placeholder],[aria-label],[aria-description],[alt]');
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      const saved = attrOrigin.get(el);
      if (!saved) continue;
      Object.keys(saved).forEach(function (name) {
        if (el.getAttribute(name) !== saved[name]) el.setAttribute(name, saved[name]);
      });
    }
    if (document.documentElement.getAttribute('data-tg-lang')) document.documentElement.removeAttribute('data-tg-lang');
    if (document.documentElement.getAttribute('lang') === 'zh-CN') document.documentElement.setAttribute('lang', 'en');
  }

  function enable() {
    if (enabled) return;
    enabled = true;
    document.documentElement.setAttribute('data-tg-lang', 'zh-CN');
    document.documentElement.setAttribute('lang', 'zh-CN');
    walk(document.documentElement);
    startObserver();
    window.TreeGenI18n.active = true;
  }

  function disable() {
    enabled = false;
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    restore();
    window.TreeGenI18n.active = false;
  }

  window.TreeGenI18n = {
    active: false,
    enable: enable,
    disable: disable,
    toggle: function () {
      if (enabled) disable();
      else enable();
      return enabled;
    },
    translate: tr,
    entries: Object.keys(dict).filter(function (k) {
      return k !== '__rules';
    }).length,
    rules: rules.length
  };

  if (window.TREEGEN_ZH_AUTO !== false) enable();
})();