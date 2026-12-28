(function () {
  var PHONE = "tel:+14787413821";
  var items = window.ITEMS || [];
  var grid = document.getElementById("items");
  var input = document.getElementById("item-search");
  var clearBtn = document.getElementById("clear-btn");
  var noResults = document.getElementById("no-results");

  // Share button: uses the phone's share sheet, or copies the link on a computer.
  var shareBtn = document.getElementById("share-btn");
  var shareLabel = document.getElementById("share-label");
  shareBtn.addEventListener("click", function () {
    var data = { title: "Moosetracks Antiques", text: "Antiques at Booth 20, Payne Mill Antique Mall", url: location.href };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(location.href).then(function () {
        shareLabel.textContent = "Link copied!";
        setTimeout(function () { shareLabel.textContent = "Share this page"; }, 2500);
      });
    }
  });

  if (!items.length) {
    document.getElementById("search-form").hidden = true;
    var empty = document.getElementById("no-results");
    empty.hidden = false;
    empty.textContent = "New items are on their way. In the meantime, stop by Booth 20 at Payne Mill Antique Mall to see what's in the booth.";
    return;
  }

  function pad(n) { return String(n).padStart(3, "0"); }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var cards = items.map(function (it) {
    var card = el("article", "item");
    var img = el("img");
    img.src = it.photo;
    img.alt = it.name;
    img.loading = "lazy";
    card.appendChild(img);

    var body = el("div", "item-body");
    body.appendChild(el("span", "item-number", "ITEM #" + pad(it.number)));
    var title = el("div", "item-title");
    title.appendChild(el("h3", null, it.name));
    title.appendChild(el("span", "item-price", "$" + it.price.toLocaleString("en-US")));
    body.appendChild(title);
    body.appendChild(el("p", "item-desc", it.description));
    var call = el("a", "btn", "Call Payne Mill about this item");
    call.href = PHONE;
    call.setAttribute("aria-label", "Call Payne Mill about item #" + pad(it.number) + ", " + it.name);
    body.appendChild(call);
    card.appendChild(body);
    grid.appendChild(card);

    return {
      card: card,
      number: it.number,
      text: ("item " + pad(it.number) + " " + it.name + " " + it.description).toLowerCase()
    };
  });

  function filter() {
    var raw = input.value.trim().toLowerCase();
    var q = raw.replace(/^item\s*/, "").replace(/#/g, "").trim();
    var shown = 0;
    cards.forEach(function (c) {
      var match = true;
      if (q) {
        if (/^\d+$/.test(q)) match = c.number === parseInt(q, 10);
        else match = q.split(/\s+/).every(function (w) { return c.text.indexOf(w) !== -1; });
      }
      c.card.hidden = !match;
      if (match) shown++;
    });
    clearBtn.hidden = !raw;
    noResults.hidden = !(q && shown === 0);
    if (!noResults.hidden) noResults.textContent = "No items match \u201c" + input.value.trim() + "\u201d. Try another word or item number.";
  }

  input.addEventListener("input", filter);
  document.getElementById("search-form").addEventListener("submit", function (e) { e.preventDefault(); });
  clearBtn.addEventListener("click", function () { input.value = ""; filter(); input.focus(); });

})();
