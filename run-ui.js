/**
 * RunUI — Lightweight Firm-Wide UI Helper Library
 * Zero-dependency companion to run-ui.css
 */
(function (global) {
  'use strict';

  function ensureToastWrap() {
    let wrap = document.querySelector('.rui-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'rui-toast-wrap';
      document.body.appendChild(wrap);
    }
    return wrap;
  }

  function toast(message, durationMs) {
    const wrap = ensureToastWrap();
    const el = document.createElement('div');
    el.className = 'rui-toast';
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), durationMs || 3000);
  }

  function filterGrid({ inputSelector, filterSelector, cardSelector, attrCategory = 'data-category' }) {
    const input = document.querySelector(inputSelector);
    const buttons = document.querySelectorAll(filterSelector);
    const cards = document.querySelectorAll(cardSelector);
    let activeCategory = 'all';

    function apply() {
      const q = (input ? input.value : '').trim().toLowerCase();
      cards.forEach((card) => {
        const cat = (card.getAttribute(attrCategory) || '').toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchCat = activeCategory === 'all' || cat === activeCategory;
        const matchQuery = !q || text.includes(q);
        card.style.display = matchCat && matchQuery ? '' : 'none';
      });
    }

    if (input) input.addEventListener('input', apply);
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        apply();
      });
    });
  }

  function openModal(selector) {
    const el = document.querySelector(selector);
    if (el) el.classList.add('open');
  }

  function closeModal(selector) {
    const el = document.querySelector(selector);
    if (el) el.classList.remove('open');
  }

  function initTabs(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const tabs = container.querySelectorAll('.rui-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        if (target) {
          container.parentElement.querySelectorAll('[data-tab-panel]').forEach((p) => {
            p.style.display = p.getAttribute('data-tab-panel') === target ? '' : 'none';
          });
        }
      });
    });
  }

  async function copy(text) {
    await navigator.clipboard.writeText(text);
    toast('Copied to clipboard');
  }

  global.RunUI = { toast, filterGrid, openModal, closeModal, initTabs, copy };
})(window);
