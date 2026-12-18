    /* Downtown Branch open/closed badge.
       Weekly hours in Pacific time: day (0 = Sun) -> [open hour, close hour].
       Holiday closures are not known here, so update this list or remove the
       badge if hours change. With no JavaScript the badge stays hidden. */
    (function () {
      var HOURS = { 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19] };
      var badge = document.getElementById('downtown-status');
      if (!badge) return;
      try {
        var parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
        }).formatToParts(new Date());
        var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
        var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
        var now = (parseInt(get('hour'), 10) % 24) + parseInt(get('minute'), 10) / 60;
        var today = HOURS[day];
        if (today && now >= today[0] && now < today[1]) {
          badge.textContent = 'Open now';
          badge.className = 'pill pill--green';
        } else if (today && now < today[0]) {
          badge.textContent = 'Opens 8 AM';
          badge.className = 'pill pill--muted';
        } else {
          badge.textContent = 'Closed now';
          badge.className = 'pill pill--muted';
        }
        badge.hidden = false;
      } catch (e) { /* leave the badge hidden */ }
    })();
