'use strict';

var METRIKA_ID = 46987566;

// Time-of-day background for the hero
function setDayTimes() {
  var hours = new Date().getHours(),
      bodyClass = '';

  if (hours > 20 || hours < 4) {
    bodyClass = 'night';
  } else if (hours > 16) {
    bodyClass = 'evening';
  } else if (hours > 11) {
    bodyClass = 'noon';
  } else if (hours > 3) {
    bodyClass = 'morning';
  }

  // Preview a given background: ?time=morning|noon|evening|night
  var forced = new URLSearchParams(location.search).get('time');
  if (['morning', 'noon', 'evening', 'night'].indexOf(forced) !== -1) bodyClass = forced;

  if (bodyClass) document.body.classList.add(bodyClass);
}

// Yandex Metrika goals: any link with data-goal="<goal id>" (click_email, click_calendar).
// Goals are created in the Metrika UI as "JavaScript event" with the same ids.
document.addEventListener('click', function (e) {
  var link = e.target.closest ? e.target.closest('[data-goal]') : null;
  if (!link || typeof window.ym !== 'function') return;
  var place = link.getAttribute('data-goal-place');
  window.ym(METRIKA_ID, 'reachGoal', link.getAttribute('data-goal'), place ? { place: place } : undefined);
});

function init() {
  setDayTimes();
  document.getElementById('js-year').textContent = new Date().getFullYear();

  var main = document.querySelector('.main');
  var nav = document.getElementById('nav');
  var hero = document.getElementById('hero');
  var heroContent = document.getElementById('hero-content');
  var heroCaption = document.getElementById('hero-caption');
  var heroIntro = document.getElementById('hero-intro');

  // Content starts right below the full-screen hero
  function setMainOffset() { main.style.paddingTop = window.innerHeight + 'px'; }
  setMainOffset();
  window.addEventListener('resize', setMainOffset);

  var heroHeight = hero.offsetHeight;
  var oldScrollPos = 0;

  window.addEventListener('scroll', function () {
    var scrollPos = window.scrollY;
    var scrollDelta = scrollPos - oldScrollPos;
    oldScrollPos = scrollPos;

    // Navigation bar: hide after the hero, show again when scrolling up
    nav.classList.toggle('nav_alt', scrollPos > heroHeight * .6);
    if (scrollDelta < -30 && scrollPos > heroHeight + 100) {
      nav.classList.add('nav_delta');
    } else if (scrollDelta > 3) {
      nav.classList.remove('nav_delta');
    }

    if (scrollPos > heroHeight + 100) return;

    // Hero effects
    var offset = (heroHeight - scrollPos) / heroHeight;
    heroContent.style.transform = 'scale(' + (1 - (1 - offset) / 3) + ') translate(' + (1 - offset) * 30 + 'px, -' + (1 - offset) * 170 + 'px)';
    heroContent.style.opacity = .1 + offset * offset * offset;
    heroCaption.style.filter = 'blur(' + ((1 - offset) * 18) + 'px)';
    heroIntro.style.filter = 'blur(' + ((1 - offset) * 18) + 'px)';
    heroIntro.style.transform = 'translate(0, -' + (1 - offset) * 70 + 'px)';
  }, { passive: true });
}

init();
