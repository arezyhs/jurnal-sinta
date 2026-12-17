(function () {
  "use strict";

  var DATA_KEY = "jsi-2026-12-13-amber";

  function decodeData(encoded) {
    if (!encoded) throw new Error("Data kosong");
    var raw = atob(encoded);
    var bytes = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i += 1) {
      bytes[i] = raw.charCodeAt(i) ^ DATA_KEY.charCodeAt(i % DATA_KEY.length);
    }
    var text;
    if (window.TextDecoder) {
      text = new TextDecoder("utf-8").decode(bytes);
    } else {
      var s = "";
      for (var k = 0; k < bytes.length; k += 1) s += String.fromCharCode(bytes[k]);
      text = decodeURIComponent(escape(s));
    }
    return JSON.parse(text);
  }

  var journals = [];
  var journalMeta = null;
  var dataError = false;
  try {
    var decoded = decodeData(window.__JD || "");
    journals = Array.isArray(decoded.j) ? decoded.j : [];
    journalMeta = decoded.m || null;
    try {
      delete window.__JD;
    } catch (e) {
      window.__JD = null;
    }
  } catch (err) {
    dataError = true;
  }

  var state = { query: "", rank: "all", scopus: "all", apc: "all", freq: "all", month: "all", sort: "name" };

  var els = {
    tbody: document.getElementById("tbody"),
    q: document.getElementById("q"),
    empty: document.getElementById("empty"),
    count: document.getElementById("result-count"),
    chips: Array.prototype.slice.call(document.querySelectorAll(".chip[data-rank]")),
    scopus: document.getElementById("f-scopus"),
    apc: document.getElementById("f-apc"),
    freq: document.getElementById("f-freq"),
    month: document.getElementById("f-month"),
    sort: document.getElementById("f-sort"),
    reset: document.getElementById("reset"),
    stats: document.querySelectorAll("[data-stat]")
  };

  function loadStateFromUrl() {
    try {
      var p = new URLSearchParams(window.location.search);
      if (p.get("q")) state.query = p.get("q").trim().toLowerCase();
      if (p.get("rank") && /^(all|1|2|3|4)$/.test(p.get("rank"))) state.rank = p.get("rank");
      if (p.get("scopus") && /^(all|yes|discontinued|no|unknown)$/.test(p.get("scopus"))) state.scopus = p.get("scopus");
      if (p.get("apc") && /^(all|free|paid|unknown)$/.test(p.get("apc"))) state.apc = p.get("apc");
      if (p.get("freq") && /^(all|4plus|3|2|1|unknown)$/.test(p.get("freq"))) state.freq = p.get("freq");
      if (p.get("month")) state.month = p.get("month");
      if (p.get("sort") && /^(name|rank|apc-asc|freq-desc)$/.test(p.get("sort"))) state.sort = p.get("sort");
      if (state.query && els.q) els.q.value = p.get("q").trim();
    } catch (e) {}
  }

  function syncUrl() {
    try {
      var p = new URLSearchParams();
      if (state.query) p.set("q", els.q ? els.q.value.trim() : state.query);
      if (state.rank !== "all") p.set("rank", state.rank);
      if (state.scopus !== "all") p.set("scopus", state.scopus);
      if (state.apc !== "all") p.set("apc", state.apc);
      if (state.freq !== "all") p.set("freq", state.freq);
      if (state.month !== "all") p.set("month", state.month);
      if (state.sort !== "name") p.set("sort", state.sort);
      var qs = p.toString();
      var next = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
      window.history.replaceState(null, "", next);
    } catch (e) {}
  }

  loadStateFromUrl();

  var THEME_KEY = "jurnal-sinta-theme";
  var themeBtn = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncTheme(theme) {
    var dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#1b1915" : "#fbf8f0");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.setAttribute("aria-label", dark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
      themeBtn.title = dark ? "Mode terang" : "Mode gelap";
    }
  }

  syncTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      syncTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  }

  if (window.matchMedia) {
    var scheme = window.matchMedia("(prefers-color-scheme: dark)");
    var onSchemeChange = function (e) {
      var saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (err) {}
      if (saved !== "dark" && saved !== "light") syncTheme(e.matches ? "dark" : "light");
    };
    if (scheme.addEventListener) scheme.addEventListener("change", onSchemeChange);
    else if (scheme.addListener) scheme.addListener(onSchemeChange);
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function extIcon() {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"></path><path d="M20 4 10 14"></path><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path></svg>';
  }

  function frequencyTag(j) {
    var f = j.frequency || {};
    if (!f.count) {
      return '<span class="tag tag-unknown" title="Belum terverifikasi dari sumber resmi">Frekuensi belum terverifikasi</span>';
    }
    var label;
    if (f.months && f.months.length) {
      label = f.count + "x: " + f.months.join(", ");
    } else {
      label = f.count + "x per tahun (bulan belum terverifikasi)";
    }
    return '<span class="tag tag-freq">' + esc(label) + "</span>";
  }

  function issueNoteTag(j) {
    if (!j.issueNote) {
      return "";
    }
    return '<span class="tag tag-unknown">' + esc(j.issueNote) + "</span>";
  }

  function scopusTag(j) {
    var s = j.scopus || {};
    var title = s.note ? ' title="' + esc(s.note) + '"' : "";
    if (s.status === "yes") {
      return '<span class="tag tag-scopus"' + title + ">" + (s.quartile ? esc(s.quartile) : "Aktif") + "</span>";
    }
    if (s.status === "discontinued") {
      return '<span class="tag tag-scopus-old"' + title + ">Dihentikan</span>";
    }
    if (s.status === "no") {
      return '<span class="tag tag-no-scopus"' + (title || ' title="Tidak terindeks Scopus"') + ">Tidak</span>";
    }
    return '<span class="tag tag-unknown"' + title + ">Belum</span>";
  }

  function apcTag(j) {
    var a = j.apc || {};
    var title = a.note ? ' title="' + esc(a.note) + '"' : "";
    if (a.status === "free") {
      return '<span class="tag tag-free"' + title + ">APC: Gratis</span>";
    }
    if (a.status === "paid") {
      return '<span class="tag tag-paid"' + title + ">APC: " + (a.amount ? esc(a.amount) : "Berbayar") + "</span>";
    }
    return '<span class="tag tag-unknown"' + title + ">APC belum terverifikasi</span>";
  }

  function issnCell(j) {
    if (!j.pissn && !j.eissn) {
      return '<span class="none">Belum terverifikasi</span>';
    }
    var p = j.pissn
      ? '<span>P-ISSN <b>' + esc(j.pissn) + "</b></span>"
      : '<span class="none">P-ISSN —</span>';
    var e = j.eissn
      ? '<span>E-ISSN <b>' + esc(j.eissn) + "</b></span>"
      : '<span class="none">E-ISSN —</span>';
    return p + e;
  }

  function linksCell(j) {
    var out = [];
    var l = j.links || {};
    if (l.official) {
      out.push('<a href="' + esc(l.official) + '" target="_blank" rel="noopener noreferrer">Situs jurnal ' + extIcon() + "</a>");
    }
    if (l.sinta) {
      out.push('<a href="' + esc(l.sinta) + '" target="_blank" rel="noopener noreferrer">Profil SINTA ' + extIcon() + "</a>");
    }
    if (l.doaj) {
      out.push('<a href="' + esc(l.doaj) + '" target="_blank" rel="noopener noreferrer">DOAJ ' + extIcon() + "</a>");
    }
    if (j.scopus && j.scopus.source && (j.scopus.status === "yes" || j.scopus.status === "discontinued")) {
      var src = String(j.scopus.source);
      var isScimago = /scimagojr\.com/i.test(src);
      if (src.replace(/\/+$/, "") !== String(l.official || "").replace(/\/+$/, "")) {
        out.push(
          '<a href="' + esc(src) + '" target="_blank" rel="noopener noreferrer">' +
            (isScimago ? "Bukti SCImago " : "Bukti Scopus ") + extIcon() + "</a>"
        );
      }
    }
    return out.join("") || '<span class="none">—</span>';
  }

  function rankCell(j) {
    var acc = j.accreditation || {};
    var title = "";
    if (acc.decree) {
      title = ' title="SK No. ' + esc(acc.decree) + (acc.validUntil ? " · berlaku s.d. " + esc(acc.validUntil) : " · masa berlaku belum terverifikasi") + '"';
    }
    return '<span class="rank" data-rank="' + j.rank + '"' + title + ">SINTA " + j.rank + "</span>";
  }

  function row(j, index) {
    return (
      "<tr>" +
        '<td class="col-no">' + (index + 1) + "</td>" +
        '<td class="cell-name">' +
          '<span class="journal-name">' + esc(j.name) + "</span>" +
          '<span class="publisher">' + esc(j.publisher) + "</span>" +
          '<span class="meta">' + frequencyTag(j) + apcTag(j) + issueNoteTag(j) + "</span>" +
        "</td>" +
        '<td class="cell-issn" data-label="P-ISSN / E-ISSN"><span class="issn">' + issnCell(j) + "</span></td>" +
        '<td class="cell-scope" data-label="Fokus &amp; Ruang Lingkup"><span class="scope">' + esc(j.scope) + "</span></td>" +
        '<td class="cell-rank" data-label="SINTA">' + rankCell(j) + "</td>" +
        '<td class="cell-scopus" data-label="Scopus">' + scopusTag(j) + "</td>" +
        '<td class="cell-links" data-label="Tautan Resmi"><span class="links">' + linksCell(j) + "</span></td>" +
      "</tr>"
    );
  }

  function statusOf(j, key) {
    var v = j[key] || {};
    return v.status || "unknown";
  }

  function matchesFreq(j) {
    if (state.freq === "all") return true;
    var f = j.frequency || {};
    var c = f.count;
    if (state.freq === "unknown") return !f.verified || !c;
    if (!c) return false;
    if (state.freq === "4plus") return c >= 4;
    return String(c) === state.freq;
  }

  function apcSortValue(j) {
    var a = j.apc || {};
    if (a.status === "free") return 0;
    if (a.status === "paid") {
      if (!a.amount) return 1e11;
      var first = String(a.amount).split(/[\/+]/)[0].trim();
      var num = Number(first.replace(/\./g, "").replace(/,/g, ".").replace(/[^\d.]/g, ""));
      if (!num || isNaN(num)) return 1e11;
      if (/^EUR/i.test(first)) return num * 17000;
      return /^USD/i.test(first) ? num * 16000 : num;
    }
    return 1e12;
  }

  function sortList(list) {
    if (state.sort === "name") return list;
    return list.slice().sort(function (a, b) {
      if (state.sort === "rank") {
        return (a.rank - b.rank) || a.name.localeCompare(b.name, "id");
      }
      if (state.sort === "apc-asc") {
        return (apcSortValue(a) - apcSortValue(b)) || (a.rank - b.rank) || a.name.localeCompare(b.name, "id");
      }
      if (state.sort === "freq-desc") {
        var fa = (a.frequency && a.frequency.count) || 0;
        var fb = (b.frequency && b.frequency.count) || 0;
        return (fb - fa) || (a.rank - b.rank) || a.name.localeCompare(b.name, "id");
      }
      return 0;
    });
  }

  function matchesMonth(j) {
    if (state.month === "all") return true;
    var months = (j.frequency && j.frequency.months) || [];
    return months.indexOf(state.month) !== -1;
  }

  function matches(j) {
    if (state.rank !== "all" && String(j.rank) !== state.rank) return false;
    if (state.scopus !== "all" && statusOf(j, "scopus") !== state.scopus) return false;
    if (state.apc !== "all" && statusOf(j, "apc") !== state.apc) return false;
    if (!matchesFreq(j)) return false;
    if (!matchesMonth(j)) return false;
    if (!state.query) return true;
    var f = j.frequency || {};
    var a = j.apc || {};
    var s = j.scopus || {};
    var acc = j.accreditation || {};
    var hay = [
      j.name,
      j.publisher,
      j.pissn,
      j.eissn,
      j.pissn ? j.pissn.replace(/-/g, "") : "",
      j.eissn ? j.eissn.replace(/-/g, "") : "",
      j.scope,
      j.issueNote,
      "sinta " + j.rank,
      "s" + j.rank,
      acc.decree,
      s.status === "yes" ? "scopus " + (s.quartile || "") : "",
      a.status === "free" ? "gratis free" : "",
      a.amount,
      a.note,
      f.count ? f.count + "x" : "",
      (f.months || []).join(" ")
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    var tokens = state.query.split(/\s+/).filter(Boolean);
    for (var i = 0; i < tokens.length; i += 1) {
      if (hay.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function anyFilter() {
    return (
      state.rank !== "all" ||
      state.scopus !== "all" ||
      state.apc !== "all" ||
      state.freq !== "all" ||
      state.month !== "all" ||
      state.sort !== "name" ||
      state.query !== ""
    );
  }

  function render() {
    if (dataError || !journals.length) {
      els.tbody.innerHTML = "";
      els.empty.hidden = false;
      els.empty.textContent = "Data jurnal tidak dapat dimuat. Muat ulang halaman atau hubungi pemilik situs.";
      els.count.textContent = "0 jurnal ditampilkan";
      return;
    }

    var list = sortList(journals.filter(matches));

    els.tbody.innerHTML = list.map(row).join("");
    els.empty.hidden = list.length !== 0;

    els.count.textContent =
      list.length + " dari " + journals.length + " jurnal ditampilkan";

    els.chips.forEach(function (chip) {
      var active = chip.getAttribute("data-rank") === state.rank;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });

    els.scopus.value = state.scopus;
    els.apc.value = state.apc;
    if (els.freq) els.freq.value = state.freq;
    if (els.month) els.month.value = state.month;
    if (els.sort) els.sort.value = state.sort;
    els.reset.hidden = !anyFilter();
    syncUrl();
  }

  function fillStats() {
    var total = journals.length;
    var counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    journals.forEach(function (j) {
      if (counts[j.rank] != null) counts[j.rank] += 1;
    });
    els.stats.forEach(function (el) {
      var key = el.getAttribute("data-stat");
      el.textContent = key === "total" ? total : counts[key];
    });
  }

  function renderUpdated() {
    var meta = journalMeta;
    var el = document.getElementById("updated");
    if (!meta || !meta.updatedAt || !el) return;
    var d = new Date(meta.updatedAt);
    if (isNaN(d.getTime())) return;

    var tz = meta.timezone || "Asia/Jakarta";
    var datePart = new Intl.DateTimeFormat("id-ID", {
      timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric"
    }).format(d);
    el.textContent = datePart;
    el.setAttribute("datetime", meta.updatedAt);
  }

  els.q.addEventListener("input", function (e) {
    state.query = e.target.value.trim().toLowerCase();
    render();
  });

  els.chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      state.rank = chip.getAttribute("data-rank");
      render();
    });
  });

  els.scopus.addEventListener("change", function (e) {
    state.scopus = e.target.value;
    render();
  });

  els.apc.addEventListener("change", function (e) {
    state.apc = e.target.value;
    render();
  });

  if (els.freq) {
    els.freq.addEventListener("change", function (e) {
      state.freq = e.target.value;
      render();
    });
  }

  if (els.month) {
    els.month.addEventListener("change", function (e) {
      state.month = e.target.value;
      render();
    });
  }

  if (els.sort) {
    els.sort.addEventListener("change", function (e) {
      state.sort = e.target.value;
      render();
    });
  }

  els.reset.addEventListener("click", function () {
    state = { query: "", rank: "all", scopus: "all", apc: "all", freq: "all", month: "all", sort: "name" };
    els.q.value = "";
    render();
    els.q.focus();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      els.q.focus();
    } else if (e.key === "Escape" && document.activeElement === els.q && els.q.value) {
      state.query = "";
      els.q.value = "";
      render();
    }
  });

  renderUpdated();
  fillStats();
  render();
})();
