// ============================================================================
// FORECAST SCORECARD
//
// THE ONE LINE YOU EDIT: FORECASTS_CSV_URL, just below.
//   - It points to Samuel's published Google Sheet (CSV). Edit the Sheet and the
//     live site updates by itself; Google can take ~5 minutes to refresh.
//   - Never point it at sample data. If the Sheet ever has to be disconnected,
//     set it back to "data/forecasts.csv" (headers only).
//
// Sample data (data/sample-forecasts.csv) is used ONLY when the page is opened
// on your own computer (localhost). It is never used on the published site,
// and the sample file is never pushed to GitHub (see .gitignore).
// To preview the real live state on your computer, add ?live to the address,
// e.g. http://localhost:8000/scorecard.html?live
// ============================================================================

var FORECASTS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5Y_abmC7riuaZLcYzYKg0w8vyIdE4vOumXQ8yl4oJ6Wn_Ko87UUwLkrvOQKyOHNSqtImt_D9gH3CA/pub?gid=3&single=true&output=csv";

var SAMPLE_CSV_URL = "data/sample-forecasts.csv";
var MIN_RESOLVED_FOR_HEADLINE = 10;

// ---------------------------------------------------------------------------
// Nothing below this line needs editing.
// ---------------------------------------------------------------------------

(function () {
  "use strict";

  var host = window.location.hostname;
  var isLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";
  var forceLive = /[?&]live\b/.test(window.location.search);
  var useSample = isLocal && !forceLive;

  // Turns CSV text into rows of cells. Handles quoted cells containing commas.
  function parseCSV(text) {
    var rows = [], row = [], cell = "", inQuotes = false;
    text = text.replace(/^﻿/, "");
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQuotes) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') { inQuotes = false; }
        else { cell += c; }
      } else if (c === '"') { inQuotes = true; }
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else { cell += c; }
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (v) { return v.trim() !== ""; }); });
  }

  // Accepts 2026-11-26 or 26/11/2026 (Google Sheets UK format).
  function parseDate(s) {
    s = (s || "").trim();
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    return null;
  }

  function formatDate(d) {
    return d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "date not set";
  }

  // Accepts 0.7, 70 or 70%.
  function parseProbability(s) {
    var n = parseFloat(String(s).replace("%", ""));
    if (isNaN(n)) return null;
    if (n > 1) n = n / 100;
    return (n >= 0 && n <= 1) ? n : null;
  }

  function parseOutcome(s) {
    s = String(s || "").trim();
    if (s === "1") return 1;
    if (s === "0") return 0;
    return null; // blank = still open
  }

  function toForecasts(rows) {
    if (rows.length === 0) return [];
    var header = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    var col = function (name) { return header.indexOf(name); };
    return rows.slice(1).map(function (r) {
      var get = function (name) { var i = col(name); return i >= 0 ? (r[i] || "").trim() : ""; };
      return {
        id: get("id"),
        question: get("question"),
        probability: parseProbability(get("probability")),
        made: parseDate(get("date_made")),
        resolveBy: parseDate(get("resolve_by")),
        outcome: parseOutcome(get("outcome")),
        briefUrl: get("brief_url")
      };
    }).filter(function (f) { return f.question && f.probability !== null; });
  }

  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function pct(p) { return Math.round(p * 100) + "%"; }

  function safeUrl(u) { return /^https?:\/\//i.test(u) ? u : null; }

  function shortDate(d) {
    return d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "–";
  }

  function cell(label, className, content) {
    var td = el("td", className);
    td.setAttribute("data-label", label);
    if (typeof content === "string") td.textContent = content;
    else if (content) td.appendChild(content);
    return td;
  }

  function briefLink(f) {
    var url = safeUrl(f.briefUrl);
    if (!url) return "–";
    var a = el("a", null, "Read brief");
    a.href = url;
    return a;
  }

  function forecastRow(f, resolved) {
    var tr = el("tr");
    if (f.id) tr.id = "forecast-" + f.id.replace(/[^\w-]/g, "");

    var dateText = shortDate(f.resolveBy);
    if (!resolved && f.resolveBy && f.resolveBy < new Date(new Date().toDateString())) {
      dateText += " (awaiting result)";
    }
    tr.appendChild(cell(resolved ? "Resolved by" : "Resolves by", "date-cell", dateText));
    tr.appendChild(cell("Question", "question", f.question));
    tr.appendChild(cell("Forecast", "num", pct(f.probability)));
    if (resolved) {
      tr.appendChild(cell("Outcome", "outcome", f.outcome === 1 ? "Happened" : "Did not happen"));
      tr.appendChild(cell("Brier", "num", Math.pow(f.probability - f.outcome, 2).toFixed(3)));
    } else {
      tr.appendChild(cell("Made", "date-cell", shortDate(f.made)));
    }
    tr.appendChild(cell("Brief", "date-cell", briefLink(f)));
    return tr;
  }

  function stat(value, label, note) {
    var box = el("div", "stat");
    box.appendChild(el("span", "stat-value", value));
    box.appendChild(el("span", "stat-label", label));
    if (note) box.appendChild(el("span", "stat-note", note));
    return box;
  }

  function renderHeadline(resolved, open) {
    var box = document.getElementById("headline");
    box.innerHTML = "";
    var grid = el("div", "stats");

    if (resolved.length < MIN_RESOLVED_FOR_HEADLINE) {
      grid.appendChild(stat(String(resolved.length), "Resolved", MIN_RESOLVED_FOR_HEADLINE + " needed for headline scores"));
      grid.appendChild(stat(String(open.length), "Open", "Awaiting resolution"));
      box.appendChild(grid);
      box.appendChild(el("p", "notice",
        "Headline scores appear after " + MIN_RESOLVED_FOR_HEADLINE +
        " resolved forecasts (currently " + resolved.length + " resolved)."));
      return;
    }

    var brier = resolved.reduce(function (sum, f) {
      return sum + Math.pow(f.probability - f.outcome, 2);
    }, 0) / resolved.length;

    var called = resolved.filter(function (f) { return f.probability !== 0.5; });
    var hits = called.filter(function (f) {
      return (f.probability > 0.5 && f.outcome === 1) || (f.probability < 0.5 && f.outcome === 0);
    });

    grid.appendChild(stat(brier.toFixed(3), "Brier score", "Lower is better; 0.25 = always 50%"));
    grid.appendChild(stat(called.length ? pct(hits.length / called.length) : "–", "Hit rate", hits.length + " of " + called.length + " forecasts"));
    grid.appendChild(stat(String(resolved.length), "Resolved", open.length + " still open"));
    box.appendChild(grid);
  }

  function fillTable(tableId, emptyId, items, resolved) {
    var table = document.getElementById(tableId);
    var body = table.querySelector("tbody");
    items.forEach(function (f) { body.appendChild(forecastRow(f, resolved)); });
    table.hidden = items.length === 0;
    document.getElementById(emptyId).hidden = items.length > 0;
  }

  // Figures used by the summary block (scorecard page) and the one-line
  // record on the home page. Everything is worked out from the sheet.
  function summarise(forecasts) {
    var resolved = forecasts.filter(function (f) { return f.outcome !== null; });
    var called = resolved.filter(function (f) { return f.probability !== 0.5; });
    var hits = called.filter(function (f) {
      return (f.probability > 0.5 && f.outcome === 1) || (f.probability < 0.5 && f.outcome === 0);
    });
    var made = forecasts.map(function (f) { return f.made; }).filter(Boolean);
    var ends = forecasts.map(function (f) { return f.resolveBy; }).filter(Boolean);
    return {
      total: forecasts.length,
      resolved: resolved.length,
      firstMade: made.length ? new Date(Math.min.apply(null, made)) : null,
      lastResolveBy: ends.length ? new Date(Math.max.apply(null, ends)) : null,
      brier: resolved.length ? resolved.reduce(function (s, f) { return s + Math.pow(f.probability - f.outcome, 2); }, 0) / resolved.length : null,
      hits: hits.length,
      called: called.length,
      showScores: resolved.length >= MIN_RESOLVED_FOR_HEADLINE
    };
  }

  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  function monthYear(d) {
    return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  }

  function renderSummary(s) {
    var set = function (id, text) { var e = document.getElementById(id); if (e) e.textContent = text; };
    set("sum-total", String(s.total));
    set("sum-resolved", s.total ? s.resolved + " of " + s.total : "0");
    set("sum-timeframe", s.total
      ? "First made " + formatDate(s.firstMade) + "; latest resolution date " + formatDate(s.lastResolveBy)
      : "No forecasts logged yet");
    set("sum-accuracy", s.showScores
      ? "Brier score " + s.brier.toFixed(3) + "; hit rate " + (s.called ? pct(s.hits / s.called) : "–") +
        " (" + s.hits + " of " + s.called + ")"
      : "Shown once " + MIN_RESOLVED_FOR_HEADLINE + " forecasts have resolved (currently " + s.resolved + " resolved)");
  }

  function renderHomeLine(s, isSample) {
    var line = document.getElementById("record-line");
    if (!line) return;
    var text;
    if (s.total === 0) {
      text = "No forecasts logged yet. Each one is scored with the Brier score and hit rate once it resolves.";
    } else {
      text = plural(s.total, "forecast") + " logged" +
        (s.firstMade ? " since " + monthYear(s.firstMade) : "") +
        ", scored with the Brier score and hit rate. ";
      text += s.showScores
        ? "Current hit rate: " + (s.called ? pct(s.hits / s.called) : "–") + " across " + plural(s.called, "resolved forecast") + "."
        : s.resolved + " resolved so far; the hit rate is shown from " + MIN_RESOLVED_FOR_HEADLINE + " resolved.";
    }
    if (isSample) text += " (Sample data, local preview only.)";
    line.textContent = text;
  }

  function render(forecasts, isSample) {
    var s = summarise(forecasts);
    renderHomeLine(s, isSample);
    if (!document.getElementById("headline")) return; // not the scorecard page

    var open = forecasts.filter(function (f) { return f.outcome === null; })
      .sort(function (a, b) { return (a.resolveBy || 0) - (b.resolveBy || 0); });
    var resolved = forecasts.filter(function (f) { return f.outcome !== null; })
      .sort(function (a, b) { return (b.resolveBy || 0) - (a.resolveBy || 0); });

    renderSummary(s);
    renderHeadline(resolved, open);
    fillTable("open-table", "open-empty", open, false);
    fillTable("resolved-table", "resolved-empty", resolved, true);
  }

  function showError() {
    var box = document.getElementById("headline");
    if (!box) return; // home page keeps its plain fallback line
    ["sum-total", "sum-resolved", "sum-timeframe", "sum-accuracy"].forEach(function (id) {
      document.getElementById(id).textContent = "Couldn't be loaded just now";
    });
    box.innerHTML = "";
    box.appendChild(el("p", "notice", "The forecast data couldn't be loaded just now. Please try again later."));
    document.getElementById("open-empty").hidden = false;
    document.getElementById("resolved-empty").hidden = false;
  }

  function load(url) {
    return fetch(url, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.text();
    });
  }

  var source = useSample ? SAMPLE_CSV_URL : FORECASTS_CSV_URL;
  load(source)
    .then(function (text) {
      var banner = document.getElementById("sample-banner");
      if (useSample && banner) banner.hidden = false;
      render(toForecasts(parseCSV(text)), useSample);
    })
    .catch(function () {
      // If the sample file is missing locally, fall back to the live source.
      if (useSample) {
        return load(FORECASTS_CSV_URL).then(function (text) {
          render(toForecasts(parseCSV(text)), false);
        });
      }
      throw new Error("load failed");
    })
    .catch(showError);
})();
