/* =========================================================
   마이트립닷컴 - main.js
   - 모바일 네비게이션 토글
   - 부드러운 스크롤
   - FAQ details (브라우저 기본) + 스크롤 보정
   - 쿠폰 코드 복사 + 어필리에이트 새 탭 이동
   - 토스트 메시지
   - 푸터 연도 자동 갱신
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    });

    // Close mobile nav when clicking a link
    primaryNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (primaryNav.classList.contains('is-open')) {
          primaryNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', '메뉴 열기');
        }
      });
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var offset = 72; // sticky header height
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
      history.replaceState(null, '', href);
    });
  });

  /* ---------- Toast helper ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 1800);
  }

  /* ---------- Copy to clipboard helper ---------- */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        return navigator.clipboard.writeText(text).then(
          function () { return true; },
          function () { return fallbackCopy(text); }
        );
      } catch (err) {
        return Promise.resolve(fallbackCopy(text));
      }
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  /* ---------- Coupon copy + affiliate open ---------- */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.coupon-card');
      var code = (card && card.getAttribute('data-code')) || '';
      var originalText = btn.textContent;

      // The anchor opens the destination through the browser's native navigation.
      // Keep its default action so navigation also works without JavaScript.

      if (code) {
        Promise.resolve(copyTextToClipboard(code)).then(function (copied) {
          if (!copied) {
            showToast('코드를 복사하지 못했습니다. 표시된 코드를 직접 복사해 주세요.');
            return;
          }
          btn.classList.add('is-copied');
          btn.textContent = '복사됨!';
          showToast('할인코드 ' + code + ' 가 복사되었습니다.');
          setTimeout(function () {
            btn.classList.remove('is-copied');
            btn.textContent = originalText;
          }, 1800);
        });
      } else {
        showToast('마이트립닷컴으로 이동합니다.');
      }
    });
  });

})();
