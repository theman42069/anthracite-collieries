/* What's New: fills the list on updates.html, and on the map shows the latest update once per visitor.
   Entries live in data/updates.json, newest first. */
(function () {
  'use strict';

  var KEY = 'collieries:lastUpdateSeen';
  var list = document.getElementById('updates-list');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  // Always Pennsylvania time, wherever the reader is.
  function when(iso) {
    var t = el('time', 'update-date', new Date(iso).toLocaleString('en-US', {
      timeZone: 'America/New_York', year: 'numeric', month: 'long', day: 'numeric',
      hour: 'numeric', minute: '2-digit', timeZoneName: 'short'
    }));
    t.dateTime = iso;
    return t;
  }

  function items(update) {
    var ul = el('ul', 'update-items');
    update.items.forEach(function (it) {
      var li = el('li', '', it.link ? it.text + ' ' : it.text);
      if (it.link) {
        var a = el('a', '', 'See it');
        a.href = it.link;
        a.setAttribute('aria-label', 'See it: ' + it.text);
        li.appendChild(a);
      }
      ul.appendChild(li);
    });
    return ul;
  }

  // Returns null when the browser blocks storage, so the notice can't come back on every visit.
  function seen() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return null; } }
  function markSeen(date) { try { localStorage.setItem(KEY, date); } catch (e) { /* storage blocked */ } }

  function showNotice(update) {
    var before = document.activeElement;
    var box = el('div', 'layout-chooser');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'update-title');
    var card = el('div', 'lc-card update-card');
    var h = el('h2', '', update.title);
    h.id = 'update-title';
    var all = el('a', 'button', 'All updates');
    all.href = 'updates.html';
    var ok = el('button', 'button primary', 'Close');
    ok.type = 'button';
    var actions = el('div', 'update-actions');
    actions.append(all, ok);
    card.append(el('p', 'update-kicker', "What's new"), h, when(update.date), items(update), actions);
    box.appendChild(card);
    document.body.appendChild(box);
    ok.focus();

    function close() {
      box.remove();
      document.removeEventListener('keydown', onKey, true);
      if (before && before.focus) before.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = card.querySelectorAll('a, button');
      var edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
    }
    document.addEventListener('keydown', onKey, true);
    ok.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.update-items a')) close(); });
  }

  // Someone brand new is being asked "phone or computer?" and has nothing to catch up on.
  var store = window.CollierySettings;
  var firstVisit = !!store && store.load().layout === 'unset';
  var deepLink = location.hash.length > 1;

  fetch('data/updates.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('updates ' + r.status); return r.json(); })
    .then(function (d) {
      var newest = d.updates[0];
      if (!newest) return;
      if (list) {
        list.textContent = '';
        d.updates.forEach(function (u) {
          var s = el('section', 'update');
          s.append(el('h2', '', u.title), when(u.date), items(u));
          list.appendChild(s);
        });
        markSeen(newest.date);
        return;
      }
      var last = seen();
      if (last === null || last === newest.date) return;
      if (firstVisit) { markSeen(newest.date); return; }
      if (deepLink) return;   // they came for one colliery; tell them next time
      markSeen(newest.date);
      showNotice(newest);
    })
    .catch(function () {
      if (list) list.textContent = 'The updates could not be loaded. Please try again later.';
    });
})();
