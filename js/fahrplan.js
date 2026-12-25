/**
 * Fasnet 2027 Salmendingen – Narrenfahrplan Logic
 * Handles dynamic countdown, category filtering, and .ics calendar exports
 */

(function () {
  'use strict';

  var events = [
    {
      id: 'kampagnenstart',
      title: 'Fasnetsbeginn',
      category: 'tradition',
      badge: 'Tradition',
      badgeClass: 'badge-tradition',
      featured: false,
      weekday: 'Mittwoch',
      day: '11',
      month: 'Nov 2026',
      startDate: new Date('2026-11-11T11:11:00+01:00'),
      endDate: new Date('2026-11-11T18:00:00+01:00'),
      time: '11:11 Uhr',
      location: 'Dorfplatz / Vereinsheim Salmendingen',
      desc: 'Offizieller Fasnetsbeginn am 11.11. um 11:11 Uhr mit dem Elferrat Salmendingen.',
      subPoints: ['Fasnetsbeginn um 11:11 Uhr', 'Treff des Elferrats']
    },
    {
      id: 'narrenbaumstellen',
      title: 'Narrenbaumstellen, Narrenversammlung & Sportheimfasnet',
      countdownTitle: 'Narrenbaumstellen & Sportheimfasnet',
      category: 'tradition',
      badge: 'Tradition',
      badgeClass: 'badge-tradition',
      featured: true,
      weekday: 'Samstag',
      day: '09',
      month: 'Jan 2027',
      startDate: new Date('2027-01-09T18:00:00+01:00'),
      endDate: new Date('2027-01-10T03:00:00+01:00'),
      time: '18:00 Uhr',
      location: 'Dorfplatz & Sportheim Salmendingen',
      desc: 'Aufstellen des Salmendinger Narrenbaums am Dorfplatz, danach Narrenversammlung im Sportheim mit anschließender Sportheimfasnet.',
      subPoints: [
        '18:00 Uhr Narrenbaumstellen am Dorfplatz',
        'Danach Narrenversammlung im Sportheim',
        'Anschließend Sportheimfasnet',
        'Motto: ??? (wird noch bekanntgegeben)'
      ]
    },
    {
      id: 'rathaussturm',
      title: 'Schmotziger Doschdich – Rathaussturm',
      category: 'hauptfasnet',
      badge: 'Highlight',
      badgeClass: 'badge-highlight',
      featured: true,
      weekday: 'Donnerstag',
      day: '04',
      month: 'Feb 2027',
      startDate: new Date('2027-02-04T15:00:00+01:00'),
      endDate: new Date('2027-02-04T23:59:00+01:00'),
      time: '15:00 Uhr',
      location: 'Rathaus Salmendingen',
      desc: 'Sturm auf das Rathaus, Entmachtung des Ortsvorstehers und Schlüsselübergabe an die Narren.',
      subPoints: ['15:00 Uhr Rathaussturm', 'Motto: ??? (wird noch bekanntgegeben)']
    },
    {
      id: 'clubfasnet',
      title: 'Clubfasnet',
      category: 'party',
      badge: 'Party',
      badgeClass: 'badge-party',
      featured: false,
      weekday: 'Freitag',
      day: '05',
      month: 'Feb 2027',
      startDate: new Date('2027-02-05T20:00:00+01:00'),
      endDate: new Date('2027-02-06T04:00:00+01:00'),
      time: '20:00 Uhr',
      location: 'Jugendclub Salmendingen',
      desc: 'Ausgelassene Stimmung bei der Clubfasnet!',
      subPoints: ['20:00 Uhr Clubfasnet', 'Motto: ??? (wird noch bekanntgegeben)']
    },
    {
      id: 'erbseneintopf',
      title: 'Erbseneintopf-Verkauf',
      category: 'kulinarisch',
      badge: 'Kulinarisch',
      badgeClass: 'badge-free',
      featured: false,
      weekday: 'Samstag',
      day: '06',
      month: 'Feb 2027',
      startDate: new Date('2027-02-06T11:00:00+01:00'),
      endDate: new Date('2027-02-06T14:00:00+01:00'),
      time: '11:00 Uhr',
      location: 'Vor dem DRK-Haus (Feuerwehr)',
      desc: 'Traditioneller Erbseneintopf-Verkauf für das leibliche Wohl. Solange der Vorrat reicht!',
      subPoints: ['11:00 Uhr Verkauf vor dem DRK-Haus (Feuerwehr)']
    },
    {
      id: 'kinderfasnet',
      title: 'Kinderfasnet',
      category: 'kinder',
      badge: 'Eintritt frei',
      badgeClass: 'badge-free',
      featured: false,
      weekday: 'Sonntag',
      day: '07',
      month: 'Feb 2027',
      startDate: new Date('2027-02-07T14:15:00+01:00'),
      endDate: new Date('2027-02-07T17:30:00+01:00'),
      time: '14:15 Uhr',
      location: 'Melchinger Halle',
      desc: 'Kinderfasnet in der Melchinger Halle mit buntem Programm vom Kindergarten und den Pfadis.',
      subPoints: ['14:15 Uhr in der Melchinger Halle', 'Buntes Programm vom Kindergarten und den Pfadis', 'Eintritt: frei']
    },
    {
      id: 'fackelumzug',
      title: 'Fackelumzug & Fasnet rund um\'s Rathaus',
      category: 'hauptfasnet',
      badge: 'Highlight',
      badgeClass: 'badge-highlight',
      featured: true,
      weekday: 'Sonntag',
      day: '07',
      month: 'Feb 2027',
      startDate: new Date('2027-02-07T18:00:00+01:00'),
      endDate: new Date('2027-02-08T02:00:00+01:00'),
      time: '18:00 Uhr',
      location: 'Treffpunkt: FW Haus • Rund um\'s Rathaus',
      desc: 'Fackelumzug ab Feuerwehrhaus mit anschließender Fasnet rund um\'s Rathaus, Programm des Elferrats sowie Musik von Luka & Blechschaden.',
      subPoints: [
        '18:00 Uhr Fackelumzug, Treffpunkt: FW Haus',
        'Danach Fasnet rund um\'s Rathaus',
        'Feuerwehr, Jugendclub, Motorradfreunde, Lukaräumle',
        'Programm Elferrat',
        'Musik: Luka & Blechschaden'
      ]
    },
    {
      id: 'rosenmontag',
      title: 'Großer Rosenmontag in Salmendingen',
      category: 'hauptfasnet',
      badge: 'Großer Umzug',
      badgeClass: 'badge-highlight',
      featured: true,
      weekday: 'Rosenmontag',
      day: '08',
      month: 'Feb 2027',
      startDate: new Date('2027-02-08T08:30:00+01:00'),
      endDate: new Date('2027-02-09T03:00:00+01:00'),
      time: 'Ab 08:30 Uhr',
      location: 'Ortsmitte & Feuerwehrhaus Salmendingen',
      desc: 'Der absolute Höhepunkt der Salmendinger Fasnet mit Riesenbrezeln, Habersammeln, Gulaschsuppe, dem großen Festumzug und Straßenfasnet!',
      subPoints: [
        '08:30 Uhr Verkauf Riesenbrezeln (Sportverein)',
        '09:00 Uhr Habersammeln des Elferrats',
        '11:00 Uhr Gulaschsuppe im Feuerwehrhaus',
        '14:00 Uhr Großer Rosenmontagsumzug mit Prämierung von Wagen & Maskengruppen',
        '19:00 Uhr Straßenfasnet rund um\'s Rathaus (Feuerwehr, Jugendclub, Motorradfreunde, Lukaräumle)'
      ]
    },
    {
      id: 'jahrmarkt',
      title: 'Fasnetsdienstag: Großer Jahrmarkt',
      category: 'tradition',
      badge: 'Tradition',
      badgeClass: 'badge-tradition',
      featured: false,
      weekday: 'Dienstag',
      day: '09',
      month: 'Feb 2027',
      startDate: new Date('2027-02-09T14:00:00+01:00'),
      endDate: new Date('2027-02-09T20:00:00+01:00'),
      time: '14:00 Uhr',
      location: 'Dorfplatz Salmendingen',
      desc: 'Großer Jahrmarkt mit vielen Ständen und Attraktionen! Jeder darf mitmachen!',
      subPoints: ['14:00 Uhr Großer Jahrmarkt', 'Mit vielen Ständen und Attraktionen!!', 'Jeder darf mitmachen!']
    }
  ];

  // Render single event card HTML
  function renderEventCardHtml(ev) {
    var cardClass = 'event-card' + (ev.featured ? ' featured' : '') + (ev.category === 'hauptfasnet' ? ' highlight' : '');
    var subListHtml = ev.subPoints && ev.subPoints.length > 0
      ? '<ul class="event-sub-points">' + ev.subPoints.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>'
      : '';

    var badgeTagHtml = '<span class="badge-tag ' + ev.badgeClass + '">' + ev.badge + '</span>';

    return (
      '<article class="' + cardClass + '" data-id="' + ev.id + '">' +
        '<div class="event-date-box">' +
          '<span class="event-weekday">' + ev.weekday + '</span>' +
          '<span class="event-day">' + ev.day + '</span>' +
          '<span class="event-month">' + ev.month + '</span>' +
        '</div>' +
        '<div class="event-details">' +
          '<div class="event-meta-row">' +
            '<span class="event-time">⏰ ' + ev.time + '</span>' +
            '<span class="event-location">📍 ' + ev.location + '</span>' +
            badgeTagHtml +
          '</div>' +
          '<h3 class="event-title">' + ev.title + '</h3>' +
          '<p class="event-desc">' + ev.desc + '</p>' +
          subListHtml +
        '</div>' +
        '<div class="event-actions">' +
          '<button class="btn-cal-add" onclick="window.fasnetCalendar.exportSingle(\'' + ev.id + '\')" title="' + ev.title + ' in Kalender eintragen">' +
            '📅 In Kalender' +
          '</button>' +
        '</div>' +
      '</article>'
    );
  }

  // Render Event Cards
  function renderEvents(filterCategory) {
    var container = document.getElementById('events-container');
    if (!container) return;

    var filtered = events;
    if (filterCategory && filterCategory !== 'all') {
      filtered = events.filter(function (e) {
        if (filterCategory === 'umzug') {
          return e.id === 'fackelumzug' || e.id === 'rosenmontag';
        }
        if (filterCategory === 'party') {
          return e.category === 'party' || e.id === 'narrenbaumstellen';
        }
        return e.category === filterCategory;
      });
    }

    container.innerHTML = filtered.map(renderEventCardHtml).join('');
  }

  // Live Countdown logic
  function setupCountdown() {
    var daysEl = document.getElementById('countdown-days');
    var hoursEl = document.getElementById('countdown-hours');
    var minsEl = document.getElementById('countdown-mins');
    var secsEl = document.getElementById('countdown-secs');
    var eventNameEl = document.getElementById('countdown-event-name');

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    // Find next upcoming event
    var now = new Date();
    var nextEvent = events.find(function (e) {
      return e.startDate > now;
    });

    if (!nextEvent) {
      // If all passed, target next season
      nextEvent = events[0];
    }

    if (eventNameEl) {
      var monthNum = nextEvent.startDate.getMonth() + 1;
      var monthStr = monthNum < 10 ? '0' + monthNum : monthNum;
      eventNameEl.textContent = (nextEvent.countdownTitle || nextEvent.title) + ' (' + nextEvent.day + '.' + monthStr + '.)';
    }

    function update() {
      var current = new Date();
      var diff = nextEvent.startDate - current;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        return;
      }

      var d = Math.floor(diff / (1000 * 60 * 60 * 24));
      var h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      var s = Math.floor((diff % (1000 * 60)) / 1000);

      daysEl.textContent = d < 10 ? '0' + d : d;
      hoursEl.textContent = h < 10 ? '0' + h : h;
      minsEl.textContent = m < 10 ? '0' + m : m;
      secsEl.textContent = s < 10 ? '0' + s : s;
    }

    update();
    setInterval(update, 1000);
  }

  // Filter Buttons
  function setupFilters() {
    var buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.getAttribute('data-filter');
        renderEvents(cat);
      });
    });
  }

  // iCalendar (.ics) Generator
  function formatICSDate(date) {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }

  function generateICSContent(eventList) {
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Elferrat Salmendingen//Fasnet 2027//DE',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Fasnet 2027 Salmendingen',
      'X-WR-TIMEZONE:Europe/Berlin'
    ];

    eventList.forEach(function (ev) {
      lines.push('BEGIN:VEVENT');
      lines.push('UID:' + ev.id + '-2027@fasnet-salmendingen.de');
      lines.push('DTSTAMP:' + formatICSDate(new Date()));
      lines.push('DTSTART:' + formatICSDate(ev.startDate));
      lines.push('DTEND:' + formatICSDate(ev.endDate));
      lines.push('SUMMARY:' + ev.title + ' – Fasnet Salmendingen');
      lines.push('DESCRIPTION:' + ev.desc.replace(/,/g, '\\,'));
      lines.push('LOCATION:' + ev.location.replace(/,/g, '\\,'));
      lines.push('STATUS:CONFIRMED');
      lines.push('END:VEVENT');
    });

    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  function downloadFile(filename, content) {
    var blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    var link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Calendar Export API
  window.fasnetCalendar = {
    exportSingle: function (eventId) {
      var ev = events.find(function (e) { return e.id === eventId; });
      if (!ev) return;
      if (typeof gtag === 'function') {
        gtag('event', 'calendar_export', {
          event_category: 'Fahrplan',
          event_label: ev.title
        });
      }
      var ics = generateICSContent([ev]);
      downloadFile(ev.id + '_salmendingen_2027.ics', ics);
    },
    exportAll: function () {
      if (typeof gtag === 'function') {
        gtag('event', 'calendar_export_all', {
          event_category: 'Fahrplan',
          event_label: 'Alle Termine 2027'
        });
      }
      var ics = generateICSContent(events);
      downloadFile('Fasnet_2027_Salmendingen_Alle_Termine.ics', ics);
    }
  };

  // Mobile Menu Toggle
  function setupMobileMenu() {
    var toggle = document.querySelector('.mobile-nav-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (toggle && navLinks) {
      toggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
      });
    }
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', function () {
    renderEvents('all');
    setupCountdown();
    setupFilters();
    setupMobileMenu();

    var exportAllBtn = document.getElementById('export-all-ics-btn');
    if (exportAllBtn) {
      exportAllBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.fasnetCalendar.exportAll();
      });
    }
  });
})();
