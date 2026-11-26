(function () {
  var site = window.SITE;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Contact buttons
  document.getElementById("github").href = site.GITHUB;
  document.getElementById("hire").href = site.GITHUB;
  if (site.LINKEDIN) {
    var li = document.getElementById("linkedin");
    li.href = site.LINKEDIN;
    li.rel = "noopener";
    li.hidden = false;
  }

  // Project list
  var list = document.getElementById("projects");
  site.projects.forEach(function (p) {
    var li = document.createElement("li");
    li.className = "project";

    var perm = document.createElement("span");
    perm.className = "perm";
    perm.textContent = "drwxr-x";

    var body = document.createElement("div");
    body.className = "body";

    var h = document.createElement("h3");
    if (p.url) {
      var a = document.createElement("a");
      a.href = p.url;
      a.rel = "noopener";
      a.textContent = p.dir + "/";
      h.appendChild(a);
    } else {
      var s = document.createElement("span");
      s.className = "name";
      s.textContent = p.dir + "/";
      h.appendChild(s);
    }

    var desc = document.createElement("p");
    desc.textContent = p.pitch;

    var meta = document.createElement("div");
    meta.className = "meta";
    var badge = document.createElement("span");
    badge.className = "badge" + (p.status === "live" ? " live" : "");
    badge.textContent = p.status;
    meta.appendChild(badge);
    meta.appendChild(document.createTextNode(p.tags.join(" / ") + "  -  " + p.linkLabel));

    body.appendChild(h);
    body.appendChild(desc);
    body.appendChild(meta);
    li.appendChild(perm);
    li.appendChild(body);
    list.appendChild(li);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Boot line
  var boot = document.getElementById("boot");
  var text = "AndorOS 0.1 - boot ok - user: " + site.name;
  if (reduce) {
    boot.textContent = text;
    return;
  }
  var i = 0;
  (function tick() {
    boot.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 35);
  })();
})();
