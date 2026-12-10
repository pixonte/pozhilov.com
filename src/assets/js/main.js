'use strict';

// HELPER FUNCTIONS

function scrollTo(elem) {
  $('html, body').animate({
    scrollTop: $(elem).offset().top
  }, 500);
}

// Time-of-day background for the hero
function setDayTimes() {
  let hours = new Date().getHours(),
      bodyClass = '';

  if (hours > 20 || hours < 4) {
    bodyClass = 'night';
  } else if (hours > 16) {
    bodyClass = 'evening';
  } else if (hours > 11) {
    bodyClass = 'noon';
  } else if (hours > 3 ) {
    bodyClass = 'morning';
  }

  $('body').addClass(bodyClass);
}

// Yandex Metrika goals: any link with data-goal="<goal id>" (click_email, click_calendar).
// Goals are created in the Metrika UI as "JavaScript event" with the same ids.
var METRIKA_ID = 46987566;
document.addEventListener('click', function (e) {
  var link = e.target.closest ? e.target.closest('[data-goal]') : null;
  if (!link || typeof window.ym !== 'function') return;
  var params = link.getAttribute('data-goal-place') ? { place: link.getAttribute('data-goal-place') } : undefined;
  window.ym(METRIKA_ID, 'reachGoal', link.getAttribute('data-goal'), params);
});

// Site INIT
window.init = function() {
  $('body').addClass('loaded');
  setDayTimes();
  $('#js-year').text(new Date().getFullYear());

  // Hero dimensions
  $('.main').css('paddingTop', window.innerHeight);
  $(window).resize(() => { $('.main').css('paddingTop', window.innerHeight); });

  // WHILE SCROLLING....
  const $main = $('.main');
  const $nav = $('#nav');
  const $heroContent = $('#hero-content');
  const $heroCaption = $('#hero-caption');
  const $heroIntro = $('#hero-intro');
  const heroHeight = $('#hero').height();

  let oldScrollPos = 0;
  let scrollDelta = 0;

  $(window).scroll((data) => {

    let scrollPos = $(window).scrollTop();
    scrollDelta = scrollPos - oldScrollPos;
    oldScrollPos = scrollPos;

    // navigation bar
    if (scrollPos > heroHeight*.6) {
      $nav.addClass('nav_alt');
    } else {
      $nav.removeClass('nav_alt');
    }
    if (scrollDelta < -30 && scrollPos > heroHeight+100) {
      $('#nav').addClass('nav_delta');
    } else if (scrollDelta > 3) {
      $('#nav').removeClass('nav_delta');
    }

    if (scrollPos > heroHeight+100) return;

    // hero effects
    let offset = (heroHeight - window.scrollY) / heroHeight;
    $heroContent.css('transform', 'scale(' + (1-(1-offset)/3) + ')' + ' translate(' + (1-offset) * 30 + 'px, -' + (1-offset) * 170 + 'px)');
    $heroCaption.css('filter', 'blur(' + ((1-offset)*18) + 'px)');
    $heroContent.css('opacity', .1 + offset * offset * offset);
    $heroIntro.css('filter', 'blur(' + ((1-offset)*18) + 'px)');
    $heroIntro.css('transform', 'translate(0, -' + (1-offset) * 70 + 'px)');
  });

  // Navigation animation
  $('.js_nav_link').click((e) => {
    e.preventDefault();
    scrollTo($(e.target).attr('href'));
  });

  // Form handler
  /*
  $("#contact-form").submit((e) => {
    e.preventDefault();
    let $form = $("#contact-form");
    $.post($form.attr("action"), $form.serialize()).then(() =>
      alert("Thank you for contacting me! I'll get back to you with a responce within 24 hours."));
  });
  */

  // Stickybits
  //$('.sticky').stickybits({ useStickyClasses: true });

  // Load webfonts
  WebFont.load({
    google: {
      families: ['Montserrat:n3,n5&display=swap', 'Open Sans:n3,n4,n6&display=swap']
    }
  });

}
