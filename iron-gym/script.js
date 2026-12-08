(function () {
  "use strict";
  /* Navbar shrink + back-to-top */
  var nav = document.getElementById('navbar');
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('shrink', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* Hamburger */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { links.classList.remove('open'); burger.classList.remove('open'); }
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .05, rootMargin: '250px 0px' });
  revealEls.forEach(function (el) { io.observe(el); });
  /* Safety net: never leave content hidden if the observer misses it */
  function revealInView() {
    revealEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 250 && r.bottom > -250) el.classList.add('in');
    });
  }
  window.addEventListener('scroll', revealInView, { passive: true });
  revealInView();
  setTimeout(function () { revealEls.forEach(function (el) { el.classList.add('in'); }); }, 4000);

  /* Count-up stats */
  var counted = false;
  var statsIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting || counted) return;
      counted = true;
      document.querySelectorAll('.count').forEach(function (el) {
        var target = +el.dataset.target, start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1600, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    });
  }, { threshold: .4 });
  var statsEl = document.querySelector('.stats');
  if (statsEl) statsIO.observe(statsEl);

  /* Pricing toggle */
  var annual = false;
  var btnM = document.getElementById('billMonthly'), btnA = document.getElementById('billAnnual');
  function setBilling(isAnnual) {
    annual = isAnnual;
    btnM.classList.toggle('active', !annual);
    btnA.classList.toggle('active', annual);
    document.querySelectorAll('.price-val').forEach(function (el) {
      el.textContent = (+(annual ? el.dataset.annual : el.dataset.monthly)).toLocaleString('en-US');
    });
    document.querySelectorAll('.price-per').forEach(function (el) {
      el.textContent = annual ? 'per year — one payment' : 'per month';
    });
  }
  btnM.addEventListener('click', function () { setBilling(false); });
  btnA.addEventListener('click', function () { setBilling(true); });

  /* Plan buttons -> preselect + scroll */
  document.querySelectorAll('.plan-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('fPlan').value = btn.dataset.plan;
      document.getElementById('join').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* Schedule */
  var SCHEDULE = {
    'Monday': [
      { t: '7:00 AM', n: 'Morning Yoga', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '9:00 AM', n: 'CrossFit', c: 'Coach Mohamed Ali', l: 'Intermediate', lc: 'mid' },
      { t: '12:00 PM', n: 'Muscle Building — Back & Shoulders', c: 'Coach Ahmed Samy', l: 'Intermediate', lc: 'mid' },
      { t: '5:00 PM', n: 'Boxing', c: 'Coach Mohamed Ali', l: 'Intermediate', lc: 'mid' },
      { t: '7:00 PM', n: 'Fat-Burn Cardio', c: 'Coach Salma', l: 'Intermediate', lc: 'mid' }
    ],
    'Tuesday': [
      { t: '7:00 AM', n: 'Morning Cardio', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '10:00 AM', n: 'Weightlifting', c: 'Coach Ahmed Samy', l: 'Advanced', lc: 'adv' },
      { t: '4:00 PM', n: 'Zumba', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '6:00 PM', n: 'CrossFit', c: 'Coach Mohamed Ali', l: 'Advanced', lc: 'adv' },
      { t: '8:00 PM', n: 'Evening Yoga', c: 'Coach Salma', l: 'Beginner', lc: 'beg' }
    ],
    'Wednesday': [
      { t: '7:00 AM', n: 'CrossFit', c: 'Coach Mohamed Ali', l: 'Intermediate', lc: 'mid' },
      { t: '9:00 AM', n: 'Morning Yoga', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '12:00 PM', n: 'Muscle Building — Legs', c: 'Coach Ahmed Samy', l: 'Advanced', lc: 'adv' },
      { t: '5:00 PM', n: 'Fat-Burn Cardio', c: 'Coach Salma', l: 'Intermediate', lc: 'mid' },
      { t: '7:00 PM', n: 'Boxing', c: 'Coach Mohamed Ali', l: 'Intermediate', lc: 'mid' }
    ],
    'Thursday': [
      { t: '7:00 AM', n: 'Morning Cardio', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '10:00 AM', n: 'Muscle Building — Full Body', c: 'Coach Ahmed Samy', l: 'Intermediate', lc: 'mid' },
      { t: '4:00 PM', n: 'Zumba', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '6:00 PM', n: 'CrossFit', c: 'Coach Mohamed Ali', l: 'Advanced', lc: 'adv' },
      { t: '8:00 PM', n: 'Weightlifting', c: 'Coach Ahmed Samy', l: 'Advanced', lc: 'adv' }
    ],
    'Friday': [
      { t: '9:00 AM', n: 'Morning Yoga', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '11:00 AM', n: 'Light CrossFit', c: 'Coach Mohamed Ali', l: 'Beginner', lc: 'beg' },
      { t: '3:00 PM', n: 'Fat-Burn Cardio', c: 'Coach Salma', l: 'Intermediate', lc: 'mid' },
      { t: '5:00 PM', n: 'Muscle Building — Arms & Abs', c: 'Coach Ahmed Samy', l: 'Intermediate', lc: 'mid' }
    ],
    'Saturday': [
      { t: '7:00 AM', n: 'CrossFit', c: 'Coach Mohamed Ali', l: 'Intermediate', lc: 'mid' },
      { t: '9:00 AM', n: 'Morning Yoga', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '12:00 PM', n: 'Weightlifting', c: 'Coach Ahmed Samy', l: 'Advanced', lc: 'adv' },
      { t: '5:00 PM', n: 'Fat-Burn Cardio', c: 'Coach Salma', l: 'Intermediate', lc: 'mid' },
      { t: '7:00 PM', n: 'Boxing', c: 'Coach Mohamed Ali', l: 'Intermediate', lc: 'mid' }
    ],
    'Sunday': [
      { t: '7:00 AM', n: 'Morning Cardio', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '10:00 AM', n: 'Muscle Building — Chest & Arms', c: 'Coach Ahmed Samy', l: 'Intermediate', lc: 'mid' },
      { t: '4:00 PM', n: 'Zumba', c: 'Coach Salma', l: 'Beginner', lc: 'beg' },
      { t: '6:00 PM', n: 'CrossFit', c: 'Coach Mohamed Ali', l: 'Advanced', lc: 'adv' },
      { t: '8:00 PM', n: 'Weightlifting', c: 'Coach Ahmed Samy', l: 'Advanced', lc: 'adv' }
    ]
  };
  var days = Object.keys(SCHEDULE);
  var tabsWrap = document.getElementById('dayTabs');
  var listWrap = document.getElementById('classList');
  function renderDay(day) {
    var rows = SCHEDULE[day] || [];
    listWrap.innerHTML = rows.length ? rows.map(function (r) {
      return '<div class="class-row"><span class="time">' + r.t + '</span>' +
        '<div><h4>' + r.n + '</h4><span class="coach">with ' + r.c + '</span></div>' +
        '<span class="level ' + r.lc + '">' + r.l + '</span></div>';
    }).join('') : '<p class="empty-note">No classes on this day.</p>';
  }
  days.forEach(function (day, i) {
    var b = document.createElement('button');
    b.className = 'day-tab' + (i === 0 ? ' active' : '');
    b.textContent = day;
    b.setAttribute('role', 'tab');
    b.addEventListener('click', function () {
      tabsWrap.querySelectorAll('.day-tab').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      renderDay(day);
    });
    tabsWrap.appendChild(b);
  });
  renderDay(days[0]);

  /* BMI */
  document.getElementById('bmiBtn').addEventListener('click', function () {
    var w = parseFloat(document.getElementById('bmiWeight').value);
    var h = parseFloat(document.getElementById('bmiHeight').value);
    var num = document.getElementById('bmiNum'), cat = document.getElementById('bmiCat'),
      tip = document.getElementById('bmiTip'), marker = document.getElementById('bmiMarker');
    if (!w || !h || w < 25 || w > 300 || h < 100 || h > 250) {
      num.textContent = '—'; num.style.color = 'var(--red)';
      cat.textContent = 'Enter valid numbers'; cat.style.color = 'var(--red)';
      tip.textContent = 'Weight between 25 and 300 kg, height between 100 and 250 cm.';
      marker.style.display = 'none'; return;
    }
    var bmi = w / Math.pow(h / 100, 2);
    var label, color, advice;
    if (bmi < 18.5) { label = 'Underweight'; color = '#5b9cf5'; advice = 'Your weight is below the healthy range. Focus on building muscle with a calculated calorie surplus — the Pro plan with a personal training program will suit you.'; }
    else if (bmi < 25) { label = 'Healthy'; color = 'var(--green)'; advice = 'Your weight is in the healthy range. Keep it there with regular training, and build your fitness and strength with our group classes.'; }
    else if (bmi < 30) { label = 'Overweight'; color = 'var(--yellow)'; advice = 'You are close to the healthy range. A mix of cardio and strength training with a nutrition plan will get you to your goal fast — ask about the free InBody scan.'; }
    else { label = 'Obese'; color = 'var(--red)'; advice = 'The right start is the most important step. Our team will build you a safe, gradual program with a nutrition plan and monthly InBody follow-up so you can see your progress step by step.'; }
    num.textContent = bmi.toFixed(1); num.style.color = color;
    cat.textContent = label; cat.style.color = color;
    tip.textContent = advice;
    var pct = Math.max(2, Math.min(98, (bmi - 12) / (42 - 12) * 100));
    marker.style.display = 'block'; marker.style.left = pct + '%';
  });

  /* Join form -> WhatsApp */
  document.getElementById('joinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('fName').value.trim();
    var phone = document.getElementById('fPhone').value.trim();
    var plan = document.getElementById('fPlan').value;
    var goal = document.getElementById('fGoal').value;
    var period = annual ? 'Annual' : 'Monthly';
    var msg = 'Hello Iron Gym, I would like to join.\n' +
      'Name: ' + name + '\n' +
      'Mobile: ' + phone + '\n' +
      'Plan: ' + plan + ' (' + period + ')\n' +
      'My goal: ' + goal;
    window.open('https://wa.me/201149222353?text=' + encodeURIComponent(msg), '_blank');
  });
})();
