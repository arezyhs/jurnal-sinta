(function () {
  "use strict";

  var state = { query: "", rank: "all" };

  var els = {
    tbody: document.getElementById("tbody"),
    q: document.getElementById("q"),
    empty: document.getElementById("empty"),
    count: document.getElementById("result-count"),
    chips: Array.prototype.slice.call(document.querySelectorAll(".chip")),
    stats: document.querySelectorAll("[data-stat]")
  };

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
      return '<span class="tag tag-scopus"' + title + ">Scopus" + (s.quartile ? " " + esc(s.quartile) : "") + "</span>";
    }
    if (s.status === "discontinued") {
      return '<span class="tag tag-scopus-old"' + title + ">Scopus (discontinued)</span>";
    }
    if (s.status === "no") {
      return '<span class="tag tag-no-scopus"' + title + ">Tidak terindeks Scopus</span>";
    }
    return '<span class="tag tag-unknown"' + title + ">Scopus belum terverifikasi</span>";
  }

  function apcTag(j) {
    var a = j.apc || {};
    var title = a.note ? ' title="' + esc(a.note) + '"' : "";
    if (a.status === "free") {
      return '<span class="tag tag-free"' + title + ">APC: Gratis</span>";
    }
    if (a.status === "paid" && a.amount) {
      return '<span class="tag tag-paid"' + title + ">APC: " + esc(a.amount) + "</span>";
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
      out.push('<a href="' + esc(j.scopus.source) + '" target="_blank" rel="noopener noreferrer">Bukti SCImago ' + extIcon() + "</a>");
    }
    return out.join("") || '<span class="none">—</span>';
  }

  function row(j, index) {
    return (
      "<tr>" +
        '<td class="col-no">' + (index + 1) + "</td>" +
        '<td class="cell-name">' +
          '<span class="journal-name">' + esc(j.name) + "</span>" +
          '<span class="publisher">' + esc(j.publisher) + "</span>" +
          '<span class="meta">' + frequencyTag(j) + apcTag(j) + scopusTag(j) + issueNoteTag(j) + "</span>" +
        "</td>" +
        '<td class="cell-issn" data-label="P-ISSN / E-ISSN"><span class="issn">' + issnCell(j) + "</span></td>" +
        '<td class="cell-scope" data-label="Fokus &amp; Ruang Lingkup"><span class="scope">' + esc(j.scope) + "</span></td>" +
        '<td class="cell-rank" data-label="Akreditasi"><span class="rank" data-rank="' + j.rank + '">SINTA ' + j.rank + "</span></td>" +
        '<td class="cell-links" data-label="Tautan Resmi"><span class="links">' + linksCell(j) + "</span></td>" +
      "</tr>"
    );
  }

  function matches(j) {
    if (state.rank !== "all" && String(j.rank) !== state.rank) return false;
    if (!state.query) return true;
    var hay = [j.name, j.publisher, j.pissn, j.eissn, j.scope, "sinta " + j.rank]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.indexOf(state.query) !== -1;
  }

  function render() {
    var list = window.JOURNALS.filter(matches);

    els.tbody.innerHTML = list.map(row).join("");
    els.empty.hidden = list.length !== 0;

    els.count.textContent =
      list.length + " dari " + window.JOURNALS.length + " jurnal ditampilkan";

    els.chips.forEach(function (chip) {
      var active = chip.getAttribute("data-rank") === state.rank;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function fillStats() {
    var total = window.JOURNALS.length;
    var counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    window.JOURNALS.forEach(function (j) {
      if (counts[j.rank] != null) counts[j.rank] += 1;
    });
    els.stats.forEach(function (el) {
      var key = el.getAttribute("data-stat");
      el.textContent = key === "total" ? total : counts[key];
    });
  }

  function renderUpdated() {
    var meta = window.JOURNALS_META;
    var el = document.getElementById("updated");
    if (!meta || !meta.updatedAt || !el) return;
    var d = new Date(meta.updatedAt);
    if (isNaN(d.getTime())) return;

    var tz = meta.timezone || "Asia/Jakarta";
    var label = meta.timezoneLabel || "WIB";
    var datePart = new Intl.DateTimeFormat("id-ID", {
      timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric"
    }).format(d);
    var timePart = new Intl.DateTimeFormat("id-ID", {
      timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false
    }).format(d).replace(":", ".");

    el.textContent = datePart + ", " + timePart + " " + label;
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

  renderUpdated();
  fillStats();
  render();
})();
