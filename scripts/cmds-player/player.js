/* Slides Ultra 5.3.1, MIT, 2026 achmage. Static 5.1 compatibility changes in regenerate.mjs. */
(function installPlayer(doc, group, frame3, energy, reduce, hideControls, live, engine, mount, reactions, routes, atlas, createNode, choices) {
  const el = (id2) => doc.getElementById(id2);
  const stamp2 = () => ({
    path: doc.body.dataset.path,
    generation: doc.body.dataset.generation
  });
  function monitorSave(kind, dialog, apply, reset, error) {
    const lock = (busy) => {
      el(apply).disabled = busy;
      el(reset).disabled = busy;
    };
    window.addEventListener("message", (event) => {
      const reply = event.data;
      if (event.source !== parent || !reply || reply.__achmage !== kind + "-result" || reply.path !== stamp2().path || reply.generation !== stamp2().generation)
        return;
      lock(false);
      if (reply.ok) dialog.close();
      else el(error).textContent = reply.message ?? "\uC800\uC7A5 \uC2E4\uD328";
    });
    return () => {
      if (live) lock(true);
    };
  }
  let slides = Array.from(
    doc.querySelectorAll("#stage > .slide > .sheet")
  );
  let cards = slides.map((s) => s.parentElement);
  doc.body.dataset.brand = ["hallym", "spectrum", "bloom", "mono", "oxide"].find(
    (key2) => slides[0]?.classList.contains(key2)
  ) ?? "signature";
  const entries = JSON.parse(
    el("editor-data")?.textContent || "[]"
  );
  const stage = el("stage");
  const dock = el("dock"), pin = el("pin");
  let timerId = 0;
  const controls = (open2) => {
    window.clearTimeout(timerId);
    dock.classList.toggle("open", open2);
  };
  const fold = () => {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => controls(false), 640);
  };
  function setAuto(auto) {
    hideControls = auto;
    dock.classList.toggle("pinned", !auto);
    pin.setAttribute("aria-pressed", String(!auto));
    pin.textContent = auto ? "\uACE0\uC815" : "\uC790\uB3D9 \uC228\uAE40";
    pin.title = auto ? "\uC0C1\uB2E8\xB7\uD558\uB2E8 \uB3C4\uAD6C \uD56D\uC0C1 \uD45C\uC2DC" : "\uC9C4\uD589\uC120\uB9CC \uD45C\uC2DC";
    if (auto) fold();
  }
  setAuto(hideControls);
  pin.onclick = () => {
    setAuto(!hideControls);
    if (parent !== window)
      parent.postMessage({ __achmage: "controls", auto: hideControls }, "*");
  };
  dock.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "touch") controls(true);
  });
  dock.addEventListener("pointerleave", fold);
  dock.addEventListener("focusin", () => controls(true));
  dock.addEventListener("focusout", fold);
  dock.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "touch") return;
      if (hideControls && !dock.classList.contains("open")) {
        e.preventDefault();
        dock.dataset.openTap = "true";
      }
      controls(true);
    },
    true
  );
  dock.addEventListener(
    "click",
    (e) => {
      if (dock.dataset.openTap === "true") {
        delete dock.dataset.openTap;
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true
  );
  doc.addEventListener(
    "pointerdown",
    (e) => {
      if (!dock.contains(e.target)) {
        controls(false);
        delete dock.dataset.openTap;
      }
    },
    true
  );
  doc.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" && window.innerHeight - e.clientY < 27)
      controls(true);
  });
  window.addEventListener("message", (e) => {
    const m = e.data;
    if (parent === window || parent !== e.source || m?.__achmage !== "controls")
      return;
    if (typeof m.auto === "boolean") setAuto(m.auto);
    if (typeof m.scene === "number" && m.scene >= 0 && m.scene <= 1)
      doc.documentElement.style.setProperty(
        "--scene-strength",
        String(m.scene)
      );
    if (typeof m.bodyWash === "number" && m.bodyWash >= 0 && m.bodyWash <= 1)
      doc.documentElement.style.setProperty(
        "--body-wash",
        Math.round(m.bodyWash * 100) + "%"
      );
    if (typeof m.wash === "number" && m.wash >= 0 && m.wash <= 1)
      doc.documentElement.style.setProperty(
        "--scene-wash",
        Math.round(m.wash * 100) + "%"
      );
  });
  const index = el("index");
  const input = el("query");
  const zoom = el("zoom");
  const help = el("help");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReduced = motion.matches;
  const moving = () => energy && !reduce && !prefersReduced && !doc.hidden;
  let names = cards.map((c) => c.dataset.title ?? "");
  let textIndex;
  const searchText = () => textIndex ??= slides.map(
    (s, i2) => (names[i2] + " " + s.querySelector(".area").textContent).normalize().toLowerCase()
  );
  const boundaries = () => slides.map((s, i2) => ({ i: i2, g: Number(s.dataset.section) })).filter(({ g, i: i2 }) => !i2 || g !== Number(slides[i2 - 1].dataset.section) || !!slides[i2].dataset.topic);
  let sections = boundaries();
  const start = sections.find((it) => it.g === group)?.i ?? 0;
  let current = Math.min(
    start + frame3,
    (sections.find((it) => it.i > start && it.g !== group)?.i ?? slides.length) - 1
  );
  let reading = false, fullWidth = false;
  const makeButtons = () => sections.map(({ i: i2 }) => {
    const btn = createNode(doc, "button");
    btn.title = slides[i2].dataset.topic || names[i2] || String(i2 + 1);
    btn.setAttribute("aria-label", btn.title);
    const hint = () => {
      el("jump-hint").textContent = i2 + 1 + "   " + names[i2];
    };
    const clearHint = () => {
      el("jump-hint").textContent = "";
    };
    btn.onpointerenter = hint;
    btn.onfocus = hint;
    btn.onblur = clearHint;
    btn.onpointerleave = clearHint;
    btn.onclick = () => go(i2);
    el("sections").appendChild(btn);
    return btn;
  });
  let sectionButtons = makeButtons();
  Object.defineProperties(window, {
    achmageGroupIndex: { get: () => Number(slides[current].dataset.section) },
    achmageFrameIndex: {
      get: () => current - slides.findIndex(
        (s) => s.dataset.section === slides[current].dataset.section
      )
    }
  });
  const readSizes = /* @__PURE__ */ new WeakSet();
  let lastScale = -1;
  function size() {
    if (reading && doc.documentElement.clientWidth <= 1024) {
      const widths = /* @__PURE__ */ new Map();
      for (const svg of Array.from(
        stage.querySelectorAll("figure > svg")
      )) {
        if (readSizes.has(svg)) continue;
        const fonts = Array.from(
          svg.querySelectorAll("text"),
          (t) => parseFloat(doc.defaultView.getComputedStyle(t).fontSize)
        ).filter((n) => n > 0);
        const minimum = fonts.reduce((a, b) => Math.min(a, b), Infinity);
        const width = Math.ceil(svg.viewBox.baseVal.width * 17 / minimum);
        if (width > 0) widths.set(svg, Math.min(4096, width));
        readSizes.add(svg);
      }
      for (const [svg, width] of widths)
        svg.style.setProperty("--read-plot", width + "px");
    }
    const w = stage.clientWidth, h = stage.clientHeight;
    const scale = reading || fullWidth ? w / 1920 : Math.min(w / 1920, h / 1080);
    if (lastScale === scale) return;
    lastScale = scale;
    stage.style.setProperty("--scale", String(scale));
    stage.style.setProperty("--w", 1920 * scale + "px");
    stage.style.setProperty("--h", 1080 * scale + "px");
  }
  let updateChoices;
  const linksButton = el("evidence-links");
  const linkDialog = el("evidence-dialog");
  const targets = () => (slides[current].dataset.evidenceLinks ?? "").split(",").filter(Boolean);
  el("evidence-close").onclick = () => linkDialog.close();
  linksButton.onclick = () => {
    const namesByKind = { identity: "\uAC19\uC740 \uC2DD\uBCC4\uC790", correction: "\uC815\uC815", withdrawal: "\uCCA0\uD68C", exception: "\uC608\uC678", evidence: "\uADFC\uAC70", definition: "\uC815\uC758", contrast: "\uB300\uC870", example: "\uC608\uC2DC", condition: "\uC870\uAC74", response: "\uB300\uC751", action: "\uC2E4\uD589", conclusion: "\uACB0\uB860" };
    const list3 = el("evidence-list");
    list3.replaceChildren();
    for (const key2 of targets()) {
      const [dest, kind, reverse] = key2.split(":");
      const to = Number(dest);
      if (!Number.isInteger(to) || !slides[to] || !Object.hasOwn(namesByKind, kind)) continue;
      const b = createNode(doc, "button");
      b.textContent = (reverse === "1" || kind === "identity" ? namesByKind[kind] : namesByKind[kind] + " \uC6D0\uBB38") + " \xB7 " + (to + 1) + " / " + slides.length + "   " + names[to];
      b.onclick = () => {
        linkDialog.close();
        go(to);
      };
      list3.appendChild(b);
    }
    if (list3.childElementCount) linkDialog.showModal();
  };
  function status() {
    const count = targets().length;
    linksButton.hidden = count === 0;
    linksButton.textContent = "\uADFC\uAC70 " + count;
    updateChoices?.();
    if (el("edit")) el("edit").hidden = !entries.length;
    if (entries.length) {
      const live2 = slides[current].querySelector("[data-figure]");
      el("edit").textContent = live2 ? "\uB3C4\uC2DD \uD3B8\uC9D1" : "\uB3C4\uC2DD \uBAA9\uB85D";
    }
    el("count").textContent = current + 1 + " / " + slides.length;
    el("prev").disabled = !current;
    el("next").disabled = current === slides.length - 1;
    sectionButtons.forEach((b, i2) => {
      const length = (sections[i2 + 1]?.i ?? slides.length) - sections[i2].i;
      b.style.flexGrow = String(length);
      b.style.setProperty(
        "--done",
        Math.max(
          0,
          Math.min(100, (current + 1 - sections[i2].i) * 100 / length)
        ) + "%"
      );
      b.classList.toggle("past", sections[i2].i <= current);
      b.setAttribute(
        "aria-current",
        String(
          sections[i2].i <= current && (sections[i2 + 1]?.i ?? slides.length) > current
        )
      );
    });
  }
  const canAnimate = () => !reduce && !prefersReduced && !doc.hidden;
  const entrance = mount(doc, engine, () => canAnimate() && !reading, createNode);
  const stopEntry = entrance.stop;
  atlas(doc, stopEntry, entries, createNode);
  const graph2 = routes(doc, stopEntry, createNode);
  const resetParts = reactions(doc, canAnimate, stopEntry);
  const resetReactions = () => {
    graph2.clear();
    resetParts();
  };
  el("replay").onclick = () => {
    resetReactions();
    entrance.start(slides[current]);
  };
  function go(to, play = true) {
    stopEntry();
    doc.dispatchEvent(new Event("pagechange"));
    current = Math.max(0, Math.min(slides.length - 1, to));
    cards.forEach((c, i2) => {
      const hidden = !reading && i2 !== current;
      if (c.hidden !== hidden) c.hidden = hidden;
      if (c.inert !== hidden) c.inert = hidden;
    });
    size();
    status();
    if (reading) stage.scrollTop = cards[current].offsetTop;
    else stage.scrollTop = 0;
    el("replay").disabled = reading || reduce || prefersReduced;
    if (play) entrance.start(slides[current]);
  }
  el("prev").onclick = () => go(current - 1);
  el("next").onclick = () => go(current + 1);
  el("read").onclick = () => {
    reading = !reading;
    stage.classList.toggle("reading", reading);
    el("read").textContent = reading ? "Present" : "Read";
    go(current, false);
  };
  el("fit").onclick = () => {
    fullWidth = !fullWidth;
    reading = false;
    stage.classList.remove("reading");
    el("fit").textContent = fullWidth ? "Fit" : "Width";
    el("read").textContent = "Read";
    go(current, false);
  };
  stage.onscroll = () => {
    if (reading) {
      const y = stage.scrollTop + Math.min(stage.clientHeight / 2, cards[0].clientHeight / 2);
      let lo = 0, hi = cards.length;
      while (lo < hi) {
        const mid = lo + hi >>> 1, card = cards[mid];
        if (card.offsetTop + card.clientHeight > y) hi = mid;
        else lo = mid + 1;
      }
      const n = lo < cards.length ? lo : -1;
      if (n >= 0 && n !== current) {
        stopEntry();
        doc.dispatchEvent(new Event("pagechange"));
        current = n;
        status();
      }
    }
  };
  el("fs").onclick = () => {
    if (doc.fullscreenElement) void doc.exitFullscreen();
    else
      void doc.documentElement.requestFullscreen().catch(() => {
        el("fs").title = "Fullscreen is unavailable in this view";
      });
  };
  function results() {
    const q = input.value.trim().normalize().toLowerCase();
    el("results").replaceChildren();
    searchText().forEach((v, i2) => {
      if (q && String(i2 + 1) !== q && !v.includes(q)) return;
      const btn = createNode(doc, "button");
      btn.textContent = i2 + 1 + "   " + (names[i2] || "\xB7");
      btn.onclick = () => {
        index.close();
        go(i2);
        stage.focus();
      };
      el("results").appendChild(btn);
    });
  }
  el("find").onclick = () => {
    input.value = "";
    results();
    index.showModal();
    input.focus();
  };
  input.oninput = results;
  input.onkeydown = (e) => {
    if (!e.isComposing && e.key === "Enter") {
      e.preventDefault();
      const i2 = Number(input.value) - 1;
      if (Number.isInteger(i2) && i2 >= 0 && i2 < slides.length) {
        index.close();
        go(i2);
      } else el("results").querySelector("button")?.click();
    }
  };
  if (el("compose-layout")) {
    const dialog = el("layout-panel");
    const saving = monitorSave(
      "layout",
      dialog,
      "apply-layout",
      "clear-layout",
      "why-layout"
    );
    const density = el("density");
    const alternate = el("alternative");
    const pin2 = el("lock-group");
    const hideAuto = el("hide-auto");
    const parseMeta = () => JSON.parse(el("decisions").textContent || "{}");
    let latest;
    const readMeta = () => latest ??= parseMeta();
    doc.addEventListener("previewpatch", () => {
      latest = void 0;
    });
    if (choices) updateChoices = () => choices.update(readMeta().plans[current]);
    el("compose-layout").onclick = () => {
      if (doc.documentElement.dataset.preview) return;
      const meta = readMeta();
      const plan = meta.plans[current];
      if (!plan) return;
      const d = plan.decision, pref = meta.prefs[plan.groupId] ?? {};
      const label2 = {
        adaptive: "\uD63C\uD569\uD615",
        dense: "\uACE0\uBC00\uB3C4\uD615",
        sparse: "\uC800\uBC00\uB3C4\uD615"
      };
      const reason = el("why-layout");
      const type = plan.resolved?.typography;
      reason.textContent = [
        d.rule + " \xB7 " + label2[d.density],
        d.grammar + " \xB7 \uC2E4\uCE21 " + d.height + " / " + d.capacity + " px",
        type ? "\uAE00\uC790 \uD06C\uAE30 " + Math.round(type.fontSize * 10) / 10 + " px \xB7 " + Math.round(type.width) + " px \uD3ED" : "",
        plan.representation?.reason !== d.rule ? plan.representation?.reason : "",
        d.considered ? "\uAD6C\uC131 \uD6C4\uBCF4 " + d.considered + "\uAC1C \uC911 " + d.measured + "\uAC1C \uC2E4\uCE21" : "",
        ...d.rejected,
        plan.locked ? "\uAC19\uC740 \uC6D0\uBB38 \uB610\uB294 \uC911\uBCF5 \uC81C\uBAA9\uC774 \uC788\uC5B4 \uC790\uB3D9 \uC5F0\uACB0\uC744 \uBCF4\uB958\uD588\uC2B5\uB2C8\uB2E4." : "",
        plan.provisional ? "\uC544\uC9C1 \uC785\uB825 \uC911\uC778 \uD45C \uB610\uB294 \uCF54\uB4DC \uBE14\uB85D\uC785\uB2C8\uB2E4." : ""
      ].filter(Boolean).join("\n");
      density.value = pref.density ?? "";
      alternate.checked = !!pref.alternate;
      pin2.checked = !!pref.pinned;
      hideAuto.checked = !!pref.hideAuto;
      const disabled = plan.locked || plan.provisional;
      choices?.open(plan, pref.approved);
      for (const control of [
        density,
        alternate,
        pin2,
        hideAuto,
        el("apply-layout"),
        el("clear-layout")
      ])
        control.disabled = disabled;
      el("held-info").textContent = meta.held.length ? "\uD3B8\uC9D1 " + meta.held.length + "\uAC1C \uBCF4\uB958 \xB7 \uC6D0\uBB38\uACFC \uC77C\uCE58\uD558\uB294 \uBC30\uCE58\uB85C \uB3CC\uC544\uAC00\uBA74 \uB2E4\uC2DC \uD655\uC778\uD569\uB2C8\uB2E4.\n" + meta.held.map((k) => k.slice(0, 10)).join(" \xB7 ") : "\uBCF4\uB958\uD55C \uD3B8\uC9D1\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.";
      dialog.showModal();
    };
    const sendLayout = (reset) => {
      const meta = readMeta();
      const plan = meta.plans[current];
      if (!plan || plan.locked || plan.provisional || doc.documentElement.dataset.preview) return;
      saving();
      parent.postMessage(
        {
          __achmage: "layout",
          ...stamp2(),
          key: plan.groupId,
          patch: reset ? null : {
            density: density.value || (pin2.checked ? plan.decision.density : void 0),
            pinned: pin2.checked,
            alternate: alternate.checked,
            hideAuto: hideAuto.checked,
            ...choices?.changes(plan, meta.prefs[plan.groupId]?.approved)
          }
        },
        "*"
      );
      if (!live) dialog.close();
    };
    el("apply-layout").onclick = () => sendLayout(false);
    el("clear-layout").onclick = () => sendLayout(true);
    el("close-layout").onclick = () => dialog.close();
  }
  el("keys").onclick = () => help.showModal();
  for (const dlg of [index, zoom, help])
    dlg.querySelector("button").onclick = () => dlg.close();
  let magnification = 1;
  function zoomBy(step) {
    magnification = Math.max(1, Math.min(12, magnification * step));
    el("picture").style.width = magnification * 100 + "%";
    el("picture").style.height = magnification * 100 + "%";
  }
  el("plus").onclick = () => zoomBy(1.5);
  el("minus").onclick = () => zoomBy(1 / 1.5);
  if (el("editbox")) {
    let fields = function() {
      const entry = entries[Number(select.value)];
      el("error").textContent = "";
      hidden.checked = entry.hidden;
      direction.value = entry.current.direction ?? "LR";
      el("orient").hidden = !entry.original.direction;
      const vis = entry.visual;
      el("visual-editor").hidden = !vis;
      if (vis) {
        const set2 = (e, values, current2) => {
          e.replaceChildren();
          for (const [value, label2] of values) {
            const o = createNode(doc, "option");
            o.value = value;
            o.textContent = label2;
            e.append(o);
          }
          e.value = current2;
        };
        set2(
          el("vkind"),
          [
            ["", "\uC790\uB3D9 \uC120\uD0DD"],
            ...Object.entries(vis.names).map(([k, title]) => [
              k,
              (vis.options.includes(k) ? "\u2713 " : "") + title + " \xB7 " + k
            ])
          ],
          vis.patch.kind ?? ""
        );
        set2(
          el("vfocus"),
          [
            ["", "\uC790\uB3D9 \uAC15\uC870"],
            ...entry.current.labels.map((s, i2) => [
              String(i2),
              s + " \xB7 " + (i2 + 1)
            ])
          ],
          String(vis.patch.focus ?? "")
        );
        const root = el("vfields");
        root.replaceChildren();
        el("unlink").checked = false;
        for (const [j, h] of vis.head.entries()) {
          const field = createNode(doc, "label");
          field.textContent = h + " ";
          const input2 = createNode(doc, "select");
          set2(input2, Object.entries(vis.roleNames), vis.defaults[j]);
          field.append(input2);
          root.append(field);
        }
      }
      labels.replaceChildren();
      for (const [i2, value] of entry.current.labels.entries()) {
        const field = createNode(doc, "input");
        field.value = value;
        field.maxLength = Math.max(48, value.length);
        field.setAttribute("aria-label", "\uD45C\uC2DC \uC774\uB984 " + (i2 + 1));
        labels.appendChild(field);
      }
      advanced.value = entry.source;
      manual.checked = entry.custom || entry.original.family === "mermaid";
      manual.disabled = entry.original.family === "mermaid";
      el("custom-code").hidden = entry.original.family === "bar";
      toggle();
    }, toggle = function() {
      advanced.hidden = !manual.checked;
      direction.disabled = manual.checked;
      labels.querySelectorAll("input").forEach((e) => {
        e.disabled = manual.checked;
      });
    }, edit = function(key2) {
      if (!entries.length || doc.documentElement.dataset.preview) return;
      let i2 = entries.findIndex((e) => e.key === key2);
      if (i2 < 0) i2 = entries.findIndex((e) => e.page === current);
      select.value = String(Math.max(0, i2));
      fields();
      editor.showModal();
    }, send = function(reset) {
      if (doc.documentElement.dataset.preview) return;
      const vis = entries[Number(select.value)].visual;
      const channels = Array.from(
        el("vfields").querySelectorAll("select"),
        (e) => e.value
      );
      const focus = el("vfocus").value;
      const patch = reset ? null : {
        ...vis ? {
          kind: el("vkind").value || void 0,
          focus: focus === "" ? void 0 : Number(focus),
          channels: vis.patch.channels || channels.some((v, j) => v !== vis.defaults[j]) ? channels : void 0,
          links: el("unlink").checked ? [] : vis.patch.links
        } : {},
        hidden: hidden.checked,
        direction: direction.value,
        labels: Array.from(
          labels.querySelectorAll("input"),
          (field) => field.value.trim()
        ),
        code: manual.checked ? advanced.value : void 0
      };
      saving();
      parent.postMessage(
        {
          __achmage: "figure",
          ...stamp2(),
          key: entries[Number(select.value)].key,
          patch
        },
        "*"
      );
    };
    const editor = el("editbox");
    const saving = monitorSave("figure", editor, "apply", "reset", "error");
    const select = el("which");
    const labels = el("labels");
    const direction = el("direction");
    const hidden = el("hide-chart");
    const advanced = el("source");
    const manual = el("manual");
    manual.onchange = toggle;
    const populate = () => entries.forEach((entry, i2) => {
      const option = createNode(doc, "option");
      option.value = String(i2);
      option.textContent = entry.page + 1 + " \xB7 " + entry.original.family + " \xB7 " + (entry.original.labels[0] ?? entry.original.code?.split("\n")[0] ?? "") + (entry.hidden ? " (\uC228\uAE40)" : "");
      select.appendChild(option);
    });
    populate();
    doc.addEventListener("previewpatch", () => {
      select.replaceChildren();
      populate();
    });
    select.onchange = fields;
    el("edit").onclick = () => edit(
      slides[current].querySelector("[data-figure]")?.dataset.figure
    );
    stage.ondblclick = (e) => {
      const key2 = e.target.closest(
        ".chart[data-figure]"
      )?.dataset.figure;
      if (key2) edit(key2);
    };
    el("close-editor").onclick = () => editor.close();
    el("apply").onclick = () => send(false);
    el("reset").onclick = () => send(true);
    window.addEventListener("message", (e) => {
      const reply = e.data;
      if (e.source === parent && reply?.__achmage === "figure-error")
        el("error").textContent = String(reply.message);
    });
  }
  function enlarge(pic, nodeKey) {
    stopEntry();
    resetReactions();
    const copy = pic.cloneNode(true);
    copy.style.removeProperty("height");
    if (copy.matches("img.asu-media")) {
      copy.removeAttribute("width");
      copy.removeAttribute("height");
      copy.removeAttribute("role");
    }
    copy.removeAttribute("tabindex");
    const sheet = pic.closest(".sheet");
    el("picture").className = sheet.className;
    el("picture").replaceChildren(copy);
    magnification = 1;
    zoomBy(1);
    zoom.showModal();
    if (copy.querySelector("svg[data-network]") && copy.dataset.detail === "0") {
      copy.tabIndex = 0;
      copy.focus({ preventScroll: true });
      if (nodeKey) graph2.select(copy, nodeKey);
    }
  }
  zoom.onclose = () => el("picture").replaceChildren();
  let cinema;
  const closeVideo = () => {
    const view = cinema;
    cinema = void 0;
    if (view?.open) view.close();
    view?.remove();
  };
  doc.addEventListener("pagechange", closeVideo);
  doc.addEventListener("previewpending", closeVideo);
  window.addEventListener("beforeprint", closeVideo);
  function playVideo(panel, button) {
    const { video, start: start2 } = panel.dataset;
    if (!video || !/^[\w-]{11}$/.test(video)) return;
    closeVideo();
    const view = createNode(doc, "dialog");
    view.className = "asu-watch";
    view.setAttribute("aria-label", "YouTube");
    view.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeVideo();
    });
    const frame4 = createNode(doc, "iframe");
    frame4.title = "YouTube";
    frame4.allowFullscreen = true;
    frame4.referrerPolicy = "strict-origin-when-cross-origin";
    frame4.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame4.src = "https://www.youtube-nocookie.com/embed/" + video + "?playsinline=1&autoplay=1" + (start2 && /^\d+$/.test(start2) && start2 !== "0" ? "&start=" + start2 : "");
    const tools = createNode(doc, "div");
    const back = createNode(doc, "button");
    back.textContent = "\u2190 \uC2AC\uB77C\uC774\uB4DC \xB7 Back";
    back.onclick = () => {
      closeVideo();
      button.focus({ preventScroll: true });
    };
    const link2 = panel.querySelector("a");
    tools.appendChild(back);
    if (link2) tools.appendChild(link2.cloneNode(true));
    view.appendChild(frame4);
    view.appendChild(tools);
    doc.body.appendChild(view);
    cinema = view;
    view.showModal();
    back.focus({ preventScroll: true });
  }
  stage.onclick = (e) => {
    const button = e.target.closest(".asu-play");
    const panel = button?.closest(".asu-video");
    if (button && panel) {
      e.preventDefault();
      playVideo(panel, button);
      return;
    }
    const pic = e.target.closest(".diagram,img.asu-media");
    if (pic)
      enlarge(
        pic,
        e.target.closest(".pele-node")?.getAttribute("data-id")
      );
  };
  doc.onkeydown = (e) => {
    if (e.isComposing || e.defaultPrevented || doc.querySelector("dialog[open]"))
      return;
    const t = e.target;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (cinema && k === "Escape") {
      closeVideo();
      e.preventDefault();
      return;
    }
    if (k === "Escape" && hideControls) {
      if (dock.contains(doc.activeElement))
        doc.activeElement.blur();
      controls(false);
    }
    const mod = e.ctrlKey || e.metaKey || e.altKey;
    if ((e.ctrlKey || e.metaKey) && k === "f") {
      e.preventDefault();
      el("find").click();
      return;
    }
    if (t.closest?.(".diagram,img.asu-media") && (k === " " || k === "Enter")) {
      e.preventDefault();
      enlarge(t.closest(".diagram,img.asu-media"));
      return;
    }
    if (t.closest?.("button,a,input,textarea,select,[contenteditable]") && (k === " " || k === "Enter"))
      return;
    if (mod) {
      if (parent !== window)
        parent.postMessage(
          {
            __achmage: "hotkey",
            key: e.key,
            code: e.code,
            ctrlKey: e.ctrlKey,
            altKey: e.altKey,
            metaKey: e.metaKey,
            shiftKey: e.shiftKey,
            repeat: e.repeat
          },
          "*"
        );
      return;
    }
    if (["ArrowRight", "ArrowDown", "PageDown", "n"].includes(k) || k === " " && !e.shiftKey)
      go(current + 1);
    else if (["ArrowLeft", "ArrowUp", "PageUp", "p"].includes(k) || k === " " && e.shiftKey)
      go(current - 1);
    else if (k === "Home") go(0);
    else if (k === "End") go(slides.length - 1);
    else if (k === "f") el("fs").click();
    else if (k === "/") el("find").click();
    else if (k === "?") help.showModal();
    else return;
    e.preventDefault();
  };
  let downX = 0, downY = 0;
  stage.addEventListener("pointerdown", (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });
  stage.addEventListener("pointerup", (e) => {
    if (!reading && e.pointerType === "touch" && stage.dataset.lensPointer !== String(e.pointerId) && Math.abs(e.clientX - downX) > 64 && Math.abs(e.clientY - downY) < 48)
      go(current + (e.clientX < downX ? 1 : -1));
  });
  const fx = el("fx");
  let timer = 0;
  function clear() {
    stopEntry();
    fx.style.removeProperty("opacity");
    resetReactions();
    for (const a of fx.getAnimations({ subtree: true })) a.cancel();
  }
  function setMotion() {
    doc.body.classList.toggle("active", canAnimate());
    doc.body.classList.toggle("reactive", canAnimate());
    el("replay").disabled = reading || reduce || prefersReduced;
    if (!canAnimate()) clear();
  }
  motion.addEventListener("change", (event) => {
    prefersReduced = event.matches;
    setMotion();
  });
  doc.addEventListener("visibilitychange", () => {
    prefersReduced = motion.matches;
    setMotion();
  });
  setMotion();
  function pulse(e) {
    if (!canAnimate() || reading || !e.target.closest?.(".sheet"))
      return;
    fx.style.transform = "translate3d(" + (e.clientX - 190) + "px," + (e.clientY - 190) + "px,0)";
    const vivid = moving();
    fx.style.opacity = e.buttons ? vivid ? ".47" : ".32" : vivid ? ".23" : ".14";
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      fx.style.removeProperty("opacity");
    }, 180);
    if (e.type === "pointerdown" && e.target.closest(".hero,.scene,.veil,.v4-poster")) {
      for (let i2 = 0; i2 < 9; i2++) {
        const ray = createNode(doc, "i");
        fx.appendChild(ray);
        const a = ray.animate(
          [
            {
              transform: "rotate(" + 40 * i2 + "deg) translateX(18px)",
              opacity: vivid ? 1 : 0.78
            },
            {
              transform: "rotate(" + 40 * i2 + "deg) translateX(148px)",
              opacity: 0
            }
          ],
          { duration: 360, easing: "cubic-bezier(0,0,.2,1)" }
        );
        a.onfinish = a.oncancel = () => ray.remove();
      }
    }
  }
  doc.addEventListener("pointermove", pulse);
  doc.addEventListener("pointerdown", pulse);
  if (live) {
    window.achmagePatch = (patch) => {
      if (!patch.pages.length || doc.getElementById("stage") !== stage || patch.pages.length !== patch.slots.length || stage.children.length !== cards.length || cards.some(
        (card, i2) => card !== stage.children[i2] || card.firstElementChild !== slides[i2]
      ))
        return false;
      const next2 = [];
      const used = /* @__PURE__ */ new Set();
      const updated = JSON.parse(patch.entries);
      for (const [i2, p] of patch.pages.entries()) {
        const slot = patch.slots[i2];
        let card = cards[slot];
        if (!card || slides[slot].hasAttribute("data-direct-dirty")) {
          if (p.html.includes('data-viz="ztd:barRace"')) return false;
          const body = new DOMParser().parseFromString(
            p.html,
            "text/html"
          ).body;
          const sheet = body.firstElementChild;
          if (body.childElementCount !== 1 || !sheet?.matches("section.sheet") || !sheet.querySelector(".area") || sheet.querySelector("script,iframe,object,embed"))
            return false;
          card = createNode(doc, "div");
          card.className = "slide";
          card.hidden = true;
          card.appendChild(doc.importNode(sheet, true));
        }
        if (used.has(card)) return false;
        used.add(card);
        next2.push(card);
      }
      const before = slides[current];
      const offset = reading ? stage.scrollTop - cards[current].offsetTop : 0;
      clear();
      for (const id2 of ["editbox", "layout-panel", "zoom", "evidence-dialog"]) {
        const dialog = el(id2);
        if (dialog?.open) dialog.close();
      }
      for (const card of cards) if (!used.has(card)) card.remove();
      const newSlides = next2.map((card, i2) => {
        const page = patch.pages[i2];
        const sheet = card.firstElementChild;
        if (stage.children[i2] !== card)
          stage.insertBefore(card, stage.children[i2] ?? null);
        if (card.dataset.title !== page.title) card.dataset.title = page.title;
        if (sheet.dataset.key !== page.key) sheet.dataset.key = page.key;
        if (sheet.dataset.section !== String(page.group))
          sheet.dataset.section = String(page.group);
        const folio = sheet.querySelector(".folio");
        const ordinal3 = String(i2 + 1).padStart(2, "0");
        if (folio && folio.textContent !== ordinal3) folio.textContent = ordinal3;
        return sheet;
      });
      slides = newSlides;
      cards = next2;
      names = cards.map((c) => c.dataset.title ?? "");
      doc.title = names[0] || "Slides";
      sections = boundaries();
      el("jump-hint").textContent = "";
      el("sections").replaceChildren();
      sectionButtons = makeButtons();
      entries.length = 0;
      for (const entry of updated) entries.push(entry);
      el("editor-data").textContent = patch.entries;
      el("adjustments").textContent = patch.actions;
      el("original-runs").textContent = patch.bases;
      if (el("decisions")) el("decisions").textContent = patch.decisions;
      if (index.open) results();
      else el("results").replaceChildren();
      doc.dispatchEvent(new Event("previewpatch"));
      go(patch.current, before !== slides[patch.current]);
      if (reading) stage.scrollTop += offset;
      return true;
    };
  }
  new ResizeObserver(size).observe(stage);
  go(current);
})(document,0,0,false,false,true,false,(function motionEngine() {
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const round = (n) => Math.round(n * 100) / 100;
  function measure(sheet, deferredPaths) {
    const win = sheet.ownerDocument.defaultView;
    const page = sheet.getBoundingClientRect(), scale = 1920 / page.width;
    const box = (e) => {
      const r = e.getBoundingClientRect();
      return [
        round((r.left - page.x) * scale),
        round((r.top - page.y) * scale),
        round(r.width * scale),
        round(r.height * scale)
      ];
    };
    const brand = ["spectrum", "hallym", "bloom", "mono", "oxide"].find(
      (b) => sheet.classList.contains(b)
    ) ?? "signature";
    const bloom = brand === "bloom", hallym = brand === "hallym", spectrum = brand === "spectrum";
    const parts = [], targets = [];
    const plan = {
      brand,
      dark: sheet.classList.contains("dark"),
      parts,
      duration: 0
    };
    const all = (q) => Array.from(sheet.querySelectorAll(q));
    const css = (e, p) => win.getComputedStyle(e, p);
    const accent2 = css(sheet).getPropertyValue("--accent").trim();
    function add2(e, role, start, ms, rect = box(e), extra = {}) {
      if (!rect.every(Number.isFinite) || rect[2] <= 0 || rect[3] <= 0) return;
      if (role === "block" && (e.closest("[data-r6-line]") || e.matches("[data-r6-body]") || e.querySelector(":scope > p[data-r6-body]") || e.matches("p[data-r6-whole]") || e.querySelector("p[data-r6-whole]"))) {
        start = 70;
        ms = 265;
        extra = { ...extra, together: true };
      }
      start = Math.min(810, Math.round(start));
      ms = Math.min(1200 - start, Math.round(ms));
      targets.push(e);
      parts.push({ role, box: rect, start, ms, ...extra });
      plan.duration = Math.max(plan.duration, start + ms);
    }
    const gap = (i2, n, span = 220) => Math.round(i2 * Math.min(64, span / Math.max(1, n - 1)));
    const hasTitle = !!sheet.querySelector(".headline,.asu-topic,.hero");
    const intro = hasTitle ? 75 : 30;
    for (const e of all(".hero,.headline,.asu-topic,.running,.folio")) {
      const [x, y, w, h] = box(e), style = css(e, "::before"), s = css(e);
      const f = e.offsetWidth ? w / e.offsetWidth : 1;
      const cap = e.matches(".hero,.headline,.asu-topic"), folio = e.matches(".folio");
      if (style.display !== "none" && style.content !== "none") {
        const width = parseFloat(style.width) * f, height = parseFloat(style.height) * f;
        const left = x + parseFloat(s.paddingLeft) * f;
        add2(
          e,
          cap ? "cap" : folio ? "folio" : "section",
          folio ? 180 : 0,
          cap ? 255 : 230,
          [left, cap ? y : y + (h - height) / 2, width, height],
          { edge: "before", color: accent2, sign: e.matches(".hero") ? 1 : 0 }
        );
      }
      if (e.matches(".headline,.asu-topic,.running")) {
        const t = parseFloat(s.borderBottomWidth) * f;
        if (t >= 0.8) {
          add2(
            e,
            "rule",
            e.matches(".running") ? 0 : hallym ? 0 : 32,
            e.matches(".running") ? 210 : 270,
            [x, y + h - t, w, t],
            {
              edge: "bottom",
              color: s.borderBottomColor
            }
          );
        }
      }
      if (e.matches(".hero")) add2(e, "cover", 25, 520);
    }
    function border(e, side, start) {
      const [x, y, w, h] = box(e), s = css(e), f = e.offsetWidth ? w / e.offsetWidth : 1;
      const t = parseFloat(s.getPropertyValue("border-" + side + "-width")) * f;
      if (t < 2.2) return;
      add2(
        e,
        side === "left" ? "rail" : "spine",
        start,
        265,
        side === "left" ? [x, y, t, h] : [x, side === "bottom" ? y + h - t : y, w, t],
        { edge: side, color: s.getPropertyValue("border-" + side + "-color") }
      );
    }
    const atom = ".item,.cluster,.asu-case-card,.asu-code-card,.asu-bento-card,.asu-callout-anchor,blockquote,.table-note,.diagram,pre,table,.prose";
    all("blockquote,.table-note,.asu-cluster-note,.asu-gallery-note,.asu-case-intro,.asu-gallery-intro").filter((e) => !e.parentElement.closest(atom)).forEach((e, i2, a) => {
      const note = e.matches(".table-note,.asu-cluster-note,.asu-gallery-note"), t = note ? 190 : intro + gap(i2, a.length, 160);
      border(e, "left", t);
      add2(e, note ? "note" : "quote", t + 36, 285);
    });
    const headings = all(
      ".area>h1,.area>h2,.area>h3,.area>h4,.area>h5,.area>h6,.preface> :is(h1,h2,h3,h4,h5,h6)"
    );
    headings.forEach((e, i2, a) => {
      const t = gap(i2, a.length, 130);
      border(e, "left", t);
      add2(e, "subhead", t + 20, 245);
    });
    const readings = all(".s51-heading,.s51-text,.asu-voice-layout .asu-introduction>p,.asu-voice-layout .asu-utterance,.asu-coda .asu-example-intro,.asu-coda .asu-expression,.asu-coda .asu-insight,.asu-prose-view [data-prose-part],.asu-linked-list>p,.asu-linked-list li,.asu-measure>div>p,.asu-measure aside,.asu-passages>p,.asu-sequence>div,.asu-passage:not(.asu-sequence)>p,.asu-lead>p,.asu-editorial>p,.schema-map>[role=listitem]");
    const revealGroups = readings.map((e) => {
      const surface2 = e.closest(".r6[data-r6-sync]");
      if (!surface2) return e;
      if (surface2.matches(".r6-between,.r6-limits,.r6-range,.r6-modifiers,.r6-relay,.r6-turn,.r6-exception,.r6-reported,.r6-questions,.r6-pivot,.r6-continuity,.r6-amounts,.r6-actions,.r6-activities") || surface2.querySelector(".tail,.closing,.head")) return surface2;
      return e.closest(".r6-record,.r6-exchange,.r6-set,.r6-two,.r6-example-field,.r6-bunch,.r6-lines,.r6-staves") ?? e;
    });
    const groupOrder = [...new Set(revealGroups)];
    readings.forEach((e, i2, a) => {
      const kind = e.dataset.prosePart;
      const role = kind === "step" ? "step" : kind === "member" || kind === "left" || kind === "right" ? "card" : e.matches("li,[role=listitem]") ? "bullet" : e.matches("aside") ? "note" : "block";
      const together = !!e.closest(".r6[data-r6-sync],.asu-prose-view[data-r6-whole-sequence]");
      const t = together ? intro + gap(groupOrder.indexOf(revealGroups[i2]), groupOrder.length, 180) : intro + gap(i2, a.length, 220);
      for (const edge of ["left", "top"]) border(e, edge, t);
      add2(e, role, t + 16, together ? 220 : role === "step" ? 240 : 275, box(e), { ...together ? { together: true } : {}, sign: kind === "left" ? -1 : kind === "right" ? 1 : 0 });
    });
    for (const strip of all(".asu-kpi-strip")) border(strip, "top", intro);
    const cards = all(".tiles>.item,.clusters>.cluster,.branch-list>div,.asu-bento>.asu-bento-card,.asu-kpi-strip>.asu-kpi,.asu-versus>.asu-versus-col,.asu-timeline>.asu-step,.asu-ledger>.asu-ledger-row,.asu-case-grid>.asu-case-card,.asu-code-grid>.asu-code-card,.asu-callout-layout>[data-role],.asu-code-split>.asu-code-copy,.asu-code-split>.asu-code-frame");
    const pivot = cards.find((e) => e.matches(".key,.is-key,.is-focus")) ?? cards[0];
    const order2 = cards.slice().sort((a, b) => {
      if (a === b) return 0;
      if (a === pivot) return -1;
      if (b === pivot) return 1;
      if (!bloom || a.closest(".steps,.entries,.flat,.asu-timeline,.asu-ledger,.asu-versus,.asu-code-split")) return 0;
      const distance = (e) => Math.hypot(
        e.offsetLeft - pivot.offsetLeft,
        e.offsetTop - pivot.offsetTop
      );
      return distance(a) - distance(b);
    });
    order2.forEach((e, i2, a) => {
      const kind = e.matches(".asu-kpi") ? "metric" : e.matches(".asu-ledger-row") || e.closest(".flat,.entries") && !e.closest(".ordered") ? "bullet" : e.matches(".asu-step") || e.closest(".steps,.ordered,.flat") ? "step" : e.matches(".asu-callout-anchor") ? "quote" : e.matches(".asu-code-frame") ? "code" : "card";
      const t = intro + gap(i2, a.length, kind === "step" || kind === "bullet" ? 210 : 225);
      if (e.matches(".cluster,.asu-case-card,.asu-code-card,.asu-versus-col,.asu-step")) {
        border(e, "top", t);
      } else if (e.matches(".asu-code-copy,.asu-callout-anchor")) {
        border(e, "left", t);
      }
      const versusLeft = e.matches(".asu-versus-col:first-child,.asu-code-copy");
      const versusRight = e.matches(".asu-versus-col:last-child,.asu-code-frame");
      add2(
        e,
        kind,
        t,
        kind === "card" ? 315 : kind === "metric" ? 300 : kind === "code" ? 305 : 255,
        box(e),
        {
          sign: versusLeft ? -1 : versusRight || e.matches(".key,.is-key,.is-focus,.is-accent") ? 1 : 0
        }
      );
    });
    for (const poster of all(".v4-poster")) {
      const [px, py, pw] = box(poster), pStyle = css(poster, "::before"), pBox = css(poster);
      const f = poster.offsetWidth ? pw / poster.offsetWidth : 1;
      if (pStyle.display !== "none" && pStyle.content !== "none") {
        const bw = parseFloat(pStyle.width) * f, bh = parseFloat(pStyle.height) * f;
        add2(
          poster,
          "cap",
          20,
          280,
          [px + parseFloat(pBox.paddingLeft) * f, py, bw, bh],
          { edge: "before", color: accent2, sign: 1 }
        );
      }
      border(poster, "left", 30);
      add2(poster, "poster", 55, 390);
    }
    all(
      ".v5-dense>.v4-cell:not(.v4-tab),.v4-sub,.v4-story>div,.v4-copy>div,.v4-notes,.v4-values>div,.prose>div,.area>.prose.solo,.area>.prose.basic,.lead,.evidence,.area>p:not(.asu-coda),.preface>p,.long-item,.area>ul>li,.area>ol>li,.record"
    ).filter(
      (e) => !e.closest(".item,.cluster,.asu-case-card,.asu-code-card,.asu-bento-card,.asu-callout-anchor,.asu-callout-main") && !e.closest(".r6[data-r6-sync],.asu-prose-view[data-r6-whole-sequence]") && !e.parentElement?.matches(".prose.solo,.prose.basic") && !e.querySelector("img,blockquote,pre,table,.diagram,.table-note,.asu-arch")
    ).forEach((e, i2, a) => {
      const parent2 = e.parentElement, idx = Array.from(parent2.children).indexOf(e);
      const strataBody = parent2.matches(".v4-story.strata") && idx > 0;
      const turnBeat = idx > 0 && parent2.matches(".resolve,.thesis,.afterword,.continuation,.pivot,.verdict");
      const t = intro + gap(i2, a.length, 210) + (strataBody ? 70 : turnBeat ? 75 : 0);
      const reverse = parent2.matches(".contrast") && idx === 0;
      for (const edge of ["left", "top", "bottom"])
        border(e, edge, t);
      const role = e.matches("li,.long-item") ? "bullet" : parent2.matches(".facts,.ask,.resolve,.v4-values,.ledger,.three") || strataBody ? "card" : parent2.matches(".thesis,.afterword,.focus") && (idx > 0 || parent2.matches(".focus")) ? "quote" : "block";
      add2(e, role, t + 20, 305, box(e), {
        sign: reverse ? -1 : parent2.matches(".contrast,.pivot,.verdict") && idx > 0 ? 1 : 0
      });
    });
    for (const table2 of all(".area table").filter(
      (e) => !e.closest(".item,blockquote,.prose")
    )) {
      const rows = Array.from(table2.querySelectorAll("tbody>tr"));
      const cols = table2.querySelectorAll("thead th").length;
      const continued = !!Number(table2.dataset.panel) || !!rows[0] && !rows[0].dataset.row?.endsWith("-0");
      const small = !continued && !table2.hasAttribute("data-divided") && rows.length <= 4 && cols <= 5 && rows.length * cols <= 16;
      if (!continued)
        Array.from(table2.querySelectorAll("thead th")).forEach(
          (e, i2) => {
            add2(e, "header", Math.round(i2 * 65 / Math.max(1, cols - 1)), 165);
          }
        );
      rows.forEach((row, i2) => {
        if (small) {
          Array.from(row.children).forEach((child, j) => {
            const u = i2 / Math.max(rows.length - 1, 1), v = j / Math.max(cols - 1, 1);
            const phase2 = bloom ? Math.hypot(u - 0.5, v - 0.5) * 1.4 : spectrum ? (i2 + j) / Math.max(1, cols + rows.length - 2) : hallym ? (j * rows.length + i2) / Math.max(1, cols * rows.length - 1) : 0.68 * u + 0.32 * v;
            add2(
              child,
              "cell",
              60 + Math.round(180 * phase2),
              195,
              box(child),
              { sign: j % 2 ? -1 : 1 }
            );
          });
        } else {
          const t = (continued ? 5 : 85) + gap(i2, rows.length, 195);
          const r = box(row);
          if (continued && cols > 1 && row.firstElementChild) {
            const dx = box(row.firstElementChild)[2];
            r[0] += dx;
            r[2] -= dx;
          }
          add2(row, "row", t, 195, r, { sign: continued && cols > 1 ? 1 : 0 });
        }
      });
    }
    all(".track i").forEach((e, i2, a) => {
      const zero = e.parentElement?.querySelector("b");
      add2(e, "bar", intro + gap(i2, a.length, 210), 360, box(e), {
        sign: zero && parseFloat(e.style.left) < parseFloat(zero.style.left) ? -1 : 1
      });
    });
    all(".area pre,.area img").filter((e) => !e.parentElement?.closest(atom) && !e.closest(".asu-code-frame")).forEach((e) => add2(e, e.matches("img") ? "photo" : "code", intro, 330));
    all(".area mark,.area>p>strong,.lead strong").filter((e) => !e.closest(atom) && e.getClientRects().length === 1).forEach((e, i2, a) => add2(e, "mark", 215 + gap(i2, a.length, 160), 220));
    for (const e of all(".area .diagram,.area .viz")) {
      const r = box(e), svg = e.querySelector("svg");
      const d = { kind: "figure", parts: [], lines: [] };
      if (svg && (e.dataset.detail === "0" || e.dataset.viz)) {
        const kind = (e.dataset.viz || svg.getAttribute("data-viz"))?.split(":")[1] ?? svg.getAttribute("aria-roledescription") ?? "";
        const vparts = Array.from(
          svg.querySelectorAll("[data-vm]")
        );
        if (vparts.length && !svg.hasAttribute("data-network") && !svg.querySelector(".pele-slices") && kind !== "timeline") {
          d.kind = kind;
          d.effects = [];
          d.nodeTimes = [];
          const seq = vparts.map((el) => ({ el, rect: box(el) })).filter((z) => z.rect[2] > 0 && z.rect[3] > 0);
          if (seq.length <= 150) {
            for (const [
              j,
              {
                el,
                rect: [x, y, w, h]
              }
            ] of seq.entries()) {
              d.parts.push([
                round(x - r[0] - 2),
                round(y - r[1] - 2),
                w + 4,
                h + 4
              ]);
              d.effects.push(el.getAttribute("data-ve") ?? "");
              const at = Number(el.dataset.traceTime);
              const paired = e.dataset.variant === "before-after-two-up";
              const step = paired ? Number(el.dataset.vi) : j;
              const fraction = Number.isFinite(at) ? at : step / Math.max(1, (paired ? seq.length / 2 : seq.length) - 1);
              d.nodeTimes.push(round(0.62 * fraction));
            }
          }
          add2(e, "diagram", intro, 640, r, { diagram: d });
          continue;
        }
        const nodes = Array.from(
          svg.querySelectorAll(
            kind === "timeline" ? ".pele-period,.pele-node,[data-vm]" : ".pele-node"
          )
        );
        const edges = Array.from(
          svg.querySelectorAll(
            "path.pele-axis,.pele-edge>path:not(.pele-marker),path.pele-edge"
          )
        );
        const slices = svg.querySelector(".pele-slices");
        if (slices) {
          d.kind = "pie";
          const [x, y, w, h] = box(slices);
          d.circle = [
            round(x - r[0] + w / 2),
            round(y - r[1] + h / 2),
            Math.max(w, h) / 2 + 3,
            0
          ];
          for (const legend of Array.from(
            svg.querySelectorAll(".pele-legend-item")
          )) {
            const [lx, ly, lw, lh] = box(legend);
            d.parts.push([lx - r[0], ly - r[1], lw, lh]);
          }
        } else if (nodes.length && nodes.length <= 32 && edges.length <= 48) {
          const depth = Number(svg.getAttribute("data-depth"));
          if (svg.hasAttribute("data-network") && !depth) {
            add2(e, "diagram", intro, 640, r, { diagram: d });
            continue;
          }
          d.kind = kind;
          const root = nodes.findIndex((n) => n.matches(".pele-root"));
          if (root > 0) nodes.unshift(...nodes.splice(root, 1));
          if (depth > 0) {
            d.nodeTimes = nodes.map(
              (n) => 0.68 * Number(n.getAttribute("data-level")) / depth
            );
            d.lineTimes = [];
            d.span = 0.12 + 0.68 / depth;
          }
          const trace2 = () => {
            for (const node of nodes) {
              const [x, y, w, h] = box(node);
              d.parts.push([
                round(x - r[0] - 2),
                round(y - r[1] - 2),
                w + 4,
                h + 4
              ]);
            }
            for (const path2 of edges) {
              const tx = path2.getScreenCTM(), len = path2.getTotalLength();
              if (!tx || !len) continue;
              const pts = [];
              for (let i2 = 0; i2 <= 12; i2++) {
                const p = path2.getPointAtLength(len * i2 / 12).matrixTransform(tx);
                pts.push(
                  round((p.x - page.x) * scale - r[0]),
                  round((p.y - page.y) * scale - r[1])
                );
              }
              d.lineTimes?.push(
                0.07 + 0.68 * Number(
                  path2.closest(".pele-edge")?.getAttribute("data-level")
                ) / depth
              );
              d.lines.push(pts);
            }
          };
          if (deferredPaths && depth > 0) deferredPaths.set(e, trace2);
          else trace2();
        }
      }
      add2(e, "diagram", intro, 640, r, { diagram: d });
    }
    return { plan, targets };
  }
  function diagramPath(d, t, w, h) {
    if (t >= 0.965) return "";
    let path2 = "M0 0";
    function rect(x, y, a, b) {
      if (a > 0 && b > 0)
        path2 += "M" + x + " " + y + "h" + a + "v" + b + "h" + -a + "Z";
    }
    if (d.circle) {
      const [x, y, r] = d.circle, a = Math.PI * 2 * clamp(t * 1.04);
      path2 += "M" + x + " " + y + "v" + -r + "A" + r + " " + r + " 0 " + (a > Math.PI ? 1 : 0) + " 1 " + (x + r * Math.sin(a)) + " " + (y - r * Math.cos(a)) + "Z";
    }
    const timeline2 = d.kind === "timeline";
    d.parts.forEach(([x, y, a, b], i2) => {
      const delay = d.circle ? 0.76 * i2 / d.parts.length : timeline2 ? 0.22 + 0.5 * i2 / d.parts.length : d.nodeTimes?.[i2] ?? 0.68 * i2 / Math.max(1, d.parts.length - 1);
      const p = clamp((t - delay) * 4.7);
      const fx = d.effects?.[i2] ?? "";
      if (/grow|ribbon|draw|gap|interval|bridge|poly|message|flight|edge|branch|port|span|tip|bits|fold|rail|bone|target|tilt|whisker|handoff/.test(
        fx
      ))
        rect(x, y, a * p, b);
      else if (/wick|bin|front|band|accumulate|ridge|column|split/.test(fx))
        rect(x, y + b * (1 - p), a, b * p);
      else if (/fall|rank|frame|members|list/.test(fx)) rect(x, y, a, b * p);
      else rect(x + a * (1 - p) / 2, y + b * (1 - p) / 2, a * p, b * p);
    });
    if (d.effects) rect(0, 0, w, h * clamp((t - 0.66) / 0.27));
    d.lines.forEach((pts, i2) => {
      const p = clamp(
        (t - (timeline2 ? 0 : d.lineTimes?.[i2] ?? 0.08 + 0.54 * i2 / Math.max(1, d.lines.length))) / (d.span ?? 1 / 3)
      );
      for (let j = 2; j < pts.length && j - 2 < p * (pts.length - 2); j += 2) {
        const x = pts[j - 2], y = pts[j - 1], f = clamp((p * (pts.length - 2) - j + 2) / 2);
        const dx = (pts[j] - x) * f, dy = (pts[j + 1] - y) * f;
        rect(
          x + Math.min(0, dx) - 6,
          y + Math.min(0, dy) - 6,
          Math.abs(dx) + 12,
          Math.abs(dy) + 12
        );
      }
    });
    if (!d.parts.length && !d.circle) rect(0, 0, w * clamp(t * 1.16), h);
    return path2;
  }
  function sample(plan, part2, time) {
    const {
      box: [, , w, h],
      sign,
      role,
      diagram
    } = part2;
    const u = clamp((time - part2.start) / part2.ms);
    const bloom = plan.brand === "bloom", spectrum = plan.brand === "spectrum", academy = plan.brand === "hallym";
    const p = plan.brand === "mono" ? 1 - (1 - u) ** 4 : plan.brand === "oxide" ? u * (2 - u) : bloom ? clamp(1 - Math.pow(1 - u, 3.3)) : academy ? 1 - (1 - u) ** 2 : spectrum ? u * u * (3 - 2 * u) : 1 - (1 - u) ** 3;
    let x = 0, y = 0, width = w, height = h, dx = 0, dy = 0, opacity = 1, radius = 0, path2 = "";
    if (part2.edge) {
      if (part2.edge === "left") {
        height = h * p;
        y = bloom ? (h - height) / 2 : 0;
      } else {
        width = w * p;
        x = bloom ? (w - width) / 2 : 0;
      }
    } else if (role === "diagram" && diagram) {
      path2 = diagramPath(diagram, u, w, h);
    } else if (part2.together) {
      opacity = 1;
    } else if (role === "cell" || role === "header" || role === "row") {
      opacity = clamp(p * 2.5);
      const inset = (1 - p) * Math.min(8, h * 0.16, w * 0.1);
      dx = role === "row" ? 0 : inset * (academy ? 0 : spectrum ? -1 : sign || 1);
      dy = inset * (academy ? -1 : 1);
      x = inset;
      y = inset;
      width = w - x * 2;
      height = h - y * 2;
      radius = bloom ? inset * 3 : 0;
    } else if (role === "metric") {
      const k = 1 - p;
      opacity = clamp(u * 4.5);
      dy = Math.round(k * 20);
      y = k * h * 0.22;
      height = h - y;
    } else if (role === "poster") {
      const k = 1 - p;
      opacity = 0.22 + 0.78 * p;
      dy = Math.round(k * 16);
    } else if (role === "card" || role === "photo") {
      const k = 1 - p;
      if (sign === -1 || sign === 1) {
        dx = Math.round(k * (sign === -1 ? -18 : 18));
      }
      x = k * w * (bloom ? 0.42 : academy ? 0.12 : spectrum ? 0.26 : sign === 1 ? 0.14 : 0);
      y = k * h * (bloom ? 0.42 : academy ? 0.42 : spectrum ? 0.26 : 0);
      width = w * (1 - (bloom ? 0.84 : academy ? 0.24 : spectrum ? 0.52 : 0.78) * k);
      height = h * (1 - (bloom ? 0.84 : academy ? 0.84 : spectrum ? 0.52 : 0.14) * k);
      radius = bloom ? k * Math.min(w, h) * 0.56 : spectrum ? 28 * k : 0;
      opacity = clamp(u * 6);
    } else if (role === "bar") {
      width = w * p;
      x = sign === -1 ? w - width : 0;
    } else if (role === "code") {
      height = h * p;
    } else if (role === "cover") {
      opacity = 0.42 + 0.58 * p;
    } else if (role === "block") {
      opacity = 0.18 + 0.82 * p;
      width = w * (0.38 + 0.62 * p);
      x = sign === -1 ? w - width : 0;
    } else {
      width = w * p;
      if (role === "subhead") opacity = 0.4 + 0.6 * p;
    }
    return { u, p, x, y, width, height, dx, dy, opacity, radius, path: path2 };
  }
  function colors(plan) {
    if (plan.brand === "mono") return plan.dark ? ["#ffffff", "#dad9d2", "#dddcd2"] : ["#12110f", "#64635f", "#292821"];
    if (plan.brand === "oxide") return plan.dark ? ["#ff8564", "#5ed4c6", "#f2cb6c"] : ["#c44123", "#00665c", "#435863"];
    return plan.brand === "bloom" ? ["#ff8c31", "#ff2d78", "#ffcc69"] : plan.brand === "spectrum" ? ["#16dfff", "#315aff", "#bc5eff"] : plan.brand === "hallym" ? ["#00b5ad", "#0066b3", "#009dba"] : plan.dark ? ["#5de1d3", "#8fcaff", "#c1fff2"] : ["#00716c", "#1864a8", "#00b8a0"];
  }
  function paint(c, plan, part2, s) {
    if (!s.u || s.u === 1) return;
    if (part2.together) {
      const [x2, y2, , h2] = part2.box;
      c.save();
      c.globalAlpha = 0.48 * Math.sin(s.u * Math.PI);
      c.fillStyle = colors(plan)[0];
      c.fillRect(x2 - 6, y2 + 1, 2, Math.max(0, (h2 - 2) * s.p));
      c.restore();
      return;
    }
    const {
      role,
      box: [x, y, w, h],
      sign,
      edge
    } = part2;
    const { u, p } = s, [lead, base, hit] = colors(plan);
    const bloom = plan.brand === "bloom", academy = plan.brand === "hallym", energy = bloom || plan.brand === "spectrum";
    const power = Math.sin(Math.PI * u);
    c.save();
    c.translate(x, y);
    function glint(a, b, r, alpha) {
      const g = c.createRadialGradient(a, b, 0, a, b, r);
      g.addColorStop(0, hit);
      g.addColorStop(0.32, lead + "99");
      g.addColorStop(1, base + "00");
      c.fillStyle = g;
      c.globalAlpha = alpha * power;
      c.fillRect(a - r, b - r, r * 2, r * 2);
    }
    function line(x1, y1, x2, y2, size, alpha = 1) {
      const g = c.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, lead);
      if (academy) {
        g.addColorStop(0.55, lead);
        g.addColorStop(0.55, base);
      } else {
        g.addColorStop(0.64, base);
        g.addColorStop(0.94, hit);
      }
      g.addColorStop(1, base);
      c.lineCap = academy ? "butt" : "round";
      c.globalAlpha = alpha;
      c.strokeStyle = g;
      c.lineWidth = size;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    }
    if (edge) {
      const vertical = edge === "left", thick = vertical ? w : h;
      const a = vertical ? w / 2 : s.x + s.width, b = vertical ? s.y + s.height : h / 2;
      const k = role === "cap" ? 1 + 0.35 * power : 1;
      line(vertical ? a : s.x, vertical ? s.y : b, a, b, thick * k);
      if (part2.color && u > 0.65 && !(academy && part2.role === "cap")) {
        c.globalAlpha = clamp((u - 0.65) / 0.35);
        c.fillStyle = part2.color;
        c.fillRect(s.x, s.y, s.width, s.height);
      }
      if (energy) {
        glint(a, b, role === "cap" ? 63 : 40, 0.92);
        if (bloom) glint(vertical ? a : s.x, vertical ? s.y : b, 39, 0.77);
      } else if (!academy) {
        c.globalAlpha = power;
        c.fillStyle = hit;
        c.beginPath();
        c.arc(a, b, thick * 0.58 + 2, 0, 7);
        c.fill();
      }
    } else if (role === "cover") {
      const X = 1920 - x - w;
      if (X > 90) {
        c.translate(w + 22, -y);
        c.globalAlpha = power * 0.74;
        c.lineWidth = academy ? 9 : 5;
        c.lineCap = "round";
        for (let j = 0; j < (energy ? 3 : 2); j++) {
          const k = clamp((u - j * 0.075) * 1.48);
          c.strokeStyle = [lead, base, hit][j];
          c.setLineDash([1800 * k, 2200]);
          c.beginPath();
          if (academy) {
            c.moveTo(0, 915 - j * 18);
            c.lineTo(X * 0.52, 915 - j * 18);
            c.lineTo(X * 0.52, 165 + j * 18);
            c.lineTo(X, 165 + j * 18);
          } else {
            c.moveTo(0, 1090);
            c.bezierCurveTo(
              X * (bloom ? 1 : 0.38),
              820 - j * 130,
              X * (bloom ? -0.18 : 0.86),
              407 + j * 120,
              X * (0.75 + j * 0.085),
              -16
            );
          }
          c.stroke();
        }
        if (energy) glint(X * 0.52, 1080 * (1 - p), 200, 0.38);
      }
    } else if (role === "cell" || role === "header" || role === "row") {
      const at = role === "row" ? w * p : w * 0.98;
      if (role === "cell") {
        const pad2 = (1 - p) * 7 + 1;
        const g = c.createLinearGradient(0, pad2, w, h - pad2);
        g.addColorStop(0, lead + "59");
        g.addColorStop(0.58, base + "15");
        g.addColorStop(1, hit + "54");
        c.globalAlpha = power * 0.84;
        c.fillStyle = g;
        c.beginPath();
        c.roundRect(
          pad2,
          pad2,
          Math.max(0, w - 2 * pad2),
          Math.max(0, h - 2 * pad2),
          bloom ? 15 * (1 - p) : academy ? 0 : 4
        );
        c.fill();
        c.lineWidth = 2;
        c.strokeStyle = lead;
        c.stroke();
        line(pad2, pad2, (w - pad2) * p, pad2, 4, power * 0.9);
      }
      line(0, h - 1, at, h - 1, role === "header" ? 5 : 3, power * 0.89);
      if (energy && u > 0.22) glint(at, h - 1, role === "row" ? 32 : 23, 0.7);
    } else if (role === "metric") {
      line(0, 3, w * p, 3, sign ? 6 : 4, power * 0.95);
      if (sign || energy) glint(w * p, 3, sign ? 48 : 30, 0.82);
    } else if (role === "poster") {
      line(0, h - 2, w * p, h - 2, 3, power * 0.55);
      if (energy) glint(w * p, h * 0.5, 110, 0.34);
    } else if (role === "card" || role === "photo") {
      const a = s.x + s.width, b = s.y + s.height;
      if (bloom) {
        c.globalAlpha = power * 0.82;
        c.strokeStyle = hit;
        c.lineWidth = 4;
        c.beginPath();
        c.roundRect(
          s.x + 2,
          s.y + 2,
          Math.max(0, s.width - 4),
          Math.max(0, s.height - 4),
          Math.min(49, s.radius + 14)
        );
        c.stroke();
        glint(a - 18, s.y + 16, 95, 0.62);
      } else if (academy) {
        line(s.x, s.y, a, s.y, 6, power);
        line(a, b, s.x, b, 4, power);
      } else if (energy) {
        line(s.x + 12, b - 3, a - 9, b - 3, 5, power);
        glint(a - 9, b - 4, 66, 0.96);
        line(s.x + 4, b - 15, s.x + 4, s.y + 13, 4, power);
      } else {
        line(1, 2, 1, b - 4, 5, power);
        line(1, b - 4, a, b - 4, 4, power);
      }
    } else if (role === "bar") {
      const a = sign === -1 ? s.x : s.width;
      if (energy) glint(a, h / 2, 37, 0.86);
      else line(a, 0, a, h, 4, power);
    } else if (role === "code") {
      line(1, 0, 1, s.height, 5, power);
    } else if (role === "mark") {
      c.fillStyle = lead;
      c.globalAlpha = power * 0.28;
      c.fillRect(0, h * (1 - p), w, h * p);
      line(0, h - 2, w * p, h - 2, 4, power);
    } else if (role === "step" || role === "bullet") {
      c.fillStyle = lead;
      c.globalAlpha = power * 0.85;
      c.beginPath();
      c.arc(Math.min(w * 0.06, 30), Math.min(h * 0.5, 32), 5 + 5 * power, 0, 7);
      c.fill();
      line(0, h - 2, s.width, h - 2, 3, power);
    } else if (role === "quote" || role === "note") {
      if (energy) glint(s.width, Math.min(26, h / 2), 42, 0.33);
    } else if (role === "diagram" && part2.diagram) {
      const d = part2.diagram;
      if (d.effects)
        for (const [i2, [x2, y2, width, height]] of d.parts.entries()) {
          const phase2 = clamp((u - (d.nodeTimes?.[i2] ?? 0)) * 4.7);
          if (phase2 > 0 && phase2 < 1)
            glint(
              x2 + width * phase2,
              y2 + height * 0.5,
              energy ? 24 : 10,
              energy ? 0.82 : 0.42
            );
        }
      for (const [i2, l] of d.lines.entries()) {
        const t = clamp(
          (u - (d.lineTimes?.[i2] ?? 0.08 + 0.54 * i2 / Math.max(1, d.lines.length))) / (d.span ?? 1 / 3)
        );
        if (t > 0 && t < 1) {
          const j = 2 * Math.floor(t * (l.length / 2 - 1));
          glint(l[j], l[j + 1], energy ? 26 : 13, 0.77);
        }
      }
    } else {
      const end = sign === -1 ? w - s.width : s.width;
      line(sign === -1 ? w : 0, h - 2, end, h - 2, 4, power * 0.84);
      if (energy) glint(end, h - 2, 35, 0.75);
    }
    c.restore();
  }
  return { measure, paint, sample };
})(),(function stageMotion(doc, engine, enabled, createNode) {
  const win = doc.defaultView;
  let dispose = () => {
  }, serial = 0;
  function stop() {
    serial++;
    dispose();
    dispose = () => {
    };
  }
  win.addEventListener("beforeprint", stop);
  function enterDiagram(host, delay, duration, owned) {
    const svg = host.querySelector("svg");
    if (!svg || !svg.animate) return false;
    const type = host.dataset.variant ?? host.dataset.viz?.split(":")[1] ?? "diagram";
    const marks = Array.from(svg.querySelectorAll("[data-vm]"));
    const begin = owned.length;
    function play(el, frames, at, span, kind, ease = "cubic-bezier(.24,.7,.25,1)") {
      const a = el.animate(frames, { delay: delay + at * duration, duration: Math.max(1, span * duration), easing: ease, fill: "backwards" });
      a.id = "asu-" + type + "-" + kind;
      owned.push(a);
    }
    function stroke(line, at, span, n = line.getTotalLength(), opacity = "1") {
      if (!(Number.isFinite(n) && n > 0)) return false;
      const dash = n + " " + n;
      play(line, [
        { strokeDasharray: dash, strokeDashoffset: n, opacity: 0 },
        { strokeDasharray: dash, strokeDashoffset: n * 0.97, opacity, offset: 0.03 },
        { strokeDasharray: dash, strokeDashoffset: 0, opacity }
      ], at, span, "draw", "linear");
      return true;
    }
    const depth = Number(svg.dataset.depth);
    if (svg.hasAttribute("data-network") && Number.isInteger(depth) && depth > 0 && marks.length <= 190) {
      const vertices = [], links = [];
      const labels = /* @__PURE__ */ new Map();
      for (const m of marks) {
        const c = m.classList;
        if (c.contains("pele-node")) vertices.push(m);
        else if (c.contains("pele-edge")) links.push(m);
        else if (c.contains("pele-edge-label")) labels.set(m.dataset.id, m);
      }
      if (vertices.length && vertices.length <= 32 && links.length && links.length <= 48 && vertices.length + links.length + labels.size === marks.length) {
        const levels = new Map(vertices.map((n) => [n.dataset.id, Number(n.dataset.level)]));
        const step = Math.min(0.26, 0.6 / depth);
        const routes = [];
        for (const link2 of links) {
          const from = levels.get(link2.dataset.from), to = levels.get(link2.dataset.to);
          const line = link2.querySelector("path:not(.pele-marker)");
          if (!line || from == null || to == null || !(from >= 0 && from < to && to <= depth)) return false;
          const style = win.getComputedStyle(line);
          const length = style.strokeDasharray === "none" && style.markerEnd === "none" ? Number(line.getAttribute("pathLength")) || line.getTotalLength() : 0;
          const start2 = from * step + Math.min(0.08, 0.3 * step);
          const end = to * step;
          const label2 = labels.get(link2.dataset.id);
          labels.delete(link2.dataset.id);
          routes.push({
            line,
            length,
            opacity: style.opacity,
            start: start2,
            end,
            label: label2,
            markers: Array.from(link2.querySelectorAll(".pele-marker"))
          });
        }
        if (labels.size) return false;
        const fade = (el, at, span, kind) => play(el, [{ opacity: 0 }, {}], at, span, kind);
        for (const node of vertices) fade(node, Number(node.dataset.level) * step, 0.17, "node");
        for (const { line, length, opacity, start: start2, end, label: label2, markers: markers2 } of routes) {
          if (!stroke(line, start2, end - start2, length, opacity)) fade(line, start2, end - start2, "edge");
          if (label2) fade(label2, (start2 + end) / 2, 0.12, "label");
          for (const marker of markers2) fade(marker, end, 0.06, "marker");
        }
        return true;
      }
    }
    const steps = Array.from(svg.querySelectorAll("path[data-trace-start]"));
    const nodes = Array.from(svg.querySelectorAll(".pele-node,.pele-period")).filter((x) => !x.closest("[data-vm]"));
    const edges = Array.from(svg.querySelectorAll(".pele-edge>path:not(.pele-marker),path.pele-edge")).filter((x) => !x.closest("[data-vm]"));
    const count = marks.length + steps.length + nodes.length + edges.length;
    if (!count || count > 190) return false;
    for (const line of steps) {
      const start2 = Number(line.dataset.traceStart), end = Number(line.dataset.traceEnd);
      if (start2 >= 0 && end <= 1 && end > start2) stroke(line, 0.06 + 0.76 * start2, 0.76 * (end - start2));
    }
    for (const [j, path2] of edges.entries()) stroke(path2, 0.12 + 0.42 * j / Math.max(1, edges.length - 1), 0.34);
    for (const [j, node] of nodes.entries()) {
      const level = Number(node.dataset.level);
      const at = 0.55 * (Number.isFinite(level) ? level / (level + 2) : j / Math.max(1, nodes.length - 1));
      play(node, [{ opacity: 0, translate: "0 5px" }, { opacity: 1, translate: "0 0" }], at, 0.29, "node");
    }
    for (const [j, mark] of marks.entries()) {
      const effect = mark.dataset.ve ?? "";
      const ratio = type === "before-after-two-up" ? Number(mark.dataset.vi) / Math.max(1, marks.length / 2 - 1) : j / Math.max(1, marks.length - 1);
      const when = Number(mark.dataset.traceTime);
      const track = mark.querySelector('path[fill="none"]');
      if (track && /^(line|slope|bump|sparkline|sparkTable)$/.test(type) && (mark.dataset.vi ?? "").includes(" ") && stroke(track, 0.045, 0.79)) continue;
      if (Number.isFinite(when)) {
        play(mark, [
          { opacity: 0, scale: ".35", transformOrigin: "center", transformBox: "fill-box" },
          { opacity: 1, scale: "1", transformOrigin: "center", transformBox: "fill-box" }
        ], 0.025 + 0.76 * when, 0.16, "point");
      } else if (/grow|interval|bridge|gap|span|target|rail|handoff|fold|ribbon|draw|message|port|bits|bone|edge|branch/.test(effect)) {
        play(mark, [{ clipPath: "inset(0 100% 0 0) fill-box" }, { clipPath: "inset(0 0% 0 0) fill-box" }], 0.42 * ratio, 0.46, "extend");
      } else if (/wick|bin|front|band|accumulate|ridge|column|split/.test(effect)) {
        play(mark, [{ clipPath: "inset(100% 0 0 0) fill-box" }, { clipPath: "inset(0% 0 0 0) fill-box" }], 0.46 * ratio, 0.4, "rise");
      } else if (/pie|donut|sunburst|radialBar|gauge|chord/.test(type)) {
        play(mark, [
          { opacity: 0, scale: ".82", transformOrigin: "center", transformBox: "view-box" },
          { opacity: 1, scale: "1", transformOrigin: "center", transformBox: "view-box" }
        ], 0.6 * ratio, 0.28, "sector");
      } else {
        play(mark, [
          { opacity: 0, scale: ".74", transformOrigin: "center", transformBox: "fill-box" },
          { opacity: 1, scale: "1", transformOrigin: "center", transformBox: "fill-box" }
        ], 0.61 * ratio, 0.27, "mark");
      }
    }
    return owned.length > begin;
  }
  function start(sheet) {
    stop();
    if (!enabled()) return;
    const token = serial;
    function run() {
      if (token !== serial || !enabled() || !sheet.getBoundingClientRect().width)
        return;
      const deferredPaths = /* @__PURE__ */ new Map();
      const { plan, targets } = engine.measure(sheet, deferredPaths);
      if (!plan.duration) return;
      const canvas = createNode(doc, "canvas");
      canvas.width = 1920;
      canvas.height = 1080;
      canvas.className = "entry-fx";
      canvas.setAttribute("aria-hidden", "true");
      const c = canvas.getContext("2d");
      if (!c) return;
      const factors = targets.map(
        (e, i2) => e.offsetWidth / plan.parts[i2].box[2]
      );
      const owned = [];
      const animated = /* @__PURE__ */ new Set();
      for (const [i2, part2] of plan.parts.entries()) {
        if (part2.role !== "diagram") continue;
        const before = owned.length;
        try {
          if (enterDiagram(targets[i2], part2.start, part2.ms, owned)) animated.add(i2);
        } catch {
          for (const a of owned.splice(before)) a.cancel();
        }
        if (!animated.has(i2)) deferredPaths.get(targets[i2])?.();
      }
      const begin = win.performance.now();
      let raf = 0;
      sheet.parentElement.appendChild(canvas);
      function reset(e) {
        if (e.dataset.motionPart === "row")
          for (const cell of Array.from(e.children)) {
            cell.style.removeProperty("opacity");
            cell.style.removeProperty("translate");
            if (!cell.getAttribute("style")) cell.removeAttribute("style");
          }
        e.removeAttribute("data-motion-part");
        e.style.removeProperty("translate");
        e.style.removeProperty("clip-path");
        e.style.removeProperty("opacity");
        if (!e.getAttribute("style")) e.removeAttribute("style");
      }
      dispose = () => {
        win.cancelAnimationFrame(raf);
        for (const a of owned) a.cancel();
        canvas.remove();
        for (const e of targets) {
          if (e.hasAttribute("data-motion-part")) reset(e);
          e.removeAttribute("data-rail");
        }
      };
      const draw = (now) => {
        if (token !== serial) return;
        const t = Math.max(0, now - begin);
        if (!enabled() || t >= plan.duration) {
          stop();
          return;
        }
        c.clearRect(0, 0, 1920, 1080);
        for (const [i2, part2] of plan.parts.entries()) {
          if (animated.has(i2)) continue;
          const e = targets[i2], s = engine.sample(plan, part2, t);
          if (part2.edge) {
            const edges = new Set(
              (e.dataset.rail ?? "").split(" ").filter(Boolean)
            );
            if (s.u === 1) edges.delete(part2.edge);
            else edges.add(part2.edge);
            if (edges.size) e.dataset.rail = [...edges].join(" ");
            else e.removeAttribute("data-rail");
          } else if (part2.role === "mark") {
          } else if (s.u === 1) {
            if (e.dataset.motionPart) reset(e);
          } else {
            e.dataset.motionPart = part2.role;
            const [, , w, h] = part2.box;
            const pct = (v, total) => Math.max(0, v * 100 / total) + "%";
            if (part2.role === "diagram") {
              const factor = factors[i2];
              const path2 = s.path.replace(
                /-?(?:\d+\.?\d*|\.\d+)/g,
                (n) => String(+n * factor)
              );
              e.style.clipPath = s.path ? "path('" + (part2.diagram?.circle ? s.path : path2) + "')" : "none";
            } else if (part2.together) {
              e.style.removeProperty("clip-path");
            } else if (part2.role !== "cover" && part2.role !== "poster") {
              const radius = s.radius ? " round " + s.radius + "px" : "";
              const sticky = part2.role === "row" && part2.sign;
              const left = sticky ? 0 : pct(s.x, w);
              const top = sticky ? 0 : pct(s.y, h);
              e.style.clipPath = "inset(" + top + " " + pct(w - s.width - s.x, w) + " " + (sticky ? "0" : pct(h - s.height - s.y, h)) + " " + left + radius + ")";
            }
            if (part2.role === "row" && part2.sign) {
              const first = e.firstElementChild;
              for (const td of Array.from(e.children))
                if (td !== first) {
                  td.style.opacity = String(s.opacity);
                  td.style.translate = "0 " + s.dy + "px";
                }
            } else {
              e.style.opacity = String(s.opacity);
              if (s.dx || s.dy) e.style.translate = s.dx + "px " + s.dy + "px";
            }
          }
          engine.paint(c, plan, part2, s);
        }
        raf = win.requestAnimationFrame(draw);
      };
      draw(begin);
    }
    if (doc.fonts.status === "loading") void doc.fonts.ready.then(run);
    else run();
  }
  return { start, stop };
}),(function installInteractions(doc, canMove, stop) {
  const stage = doc.getElementById("stage");
  const win = doc.defaultView;
  const query = ".s51-heading,.s51-text,.s51-quantity,[data-role],.gd-chip,.v4-poster,.v5-anchor,.v4-cell,.v4-story>div,.v4-notes,.v4-copy,.v4-plot,.hero,.headline,.asu-topic,.item,.cluster,.branch-list>div,.asu-callout,.running,.folio,.bar,th,td,tr,blockquote:not(.asu-case-body blockquote,.asu-cluster-note blockquote),.table-note,.prose>div,.prose.solo,pre:not(.asu-code-card-pre,.asu-case-code),.area img,mark,.area a,.area>h3,.preface>h3,.diagram,.area>p,li:not(.cluster li,.asu-case-body li,.asu-versus-body li),.lead,.evidence,.asu-voice-layout .asu-introduction>p,.asu-voice-layout .asu-utterance,.asu-coda .asu-example-intro,.asu-coda .asu-expression,.asu-coda .asu-insight,.asu-prose-view [data-prose-part],.asu-linked-list>p,.asu-measure>div>p,.asu-measure aside,.asu-passages>p,.asu-sequence>div,.asu-passage:not(.asu-sequence)>p,.asu-lead>p,.asu-editorial>p,.schema-map>[role=listitem]";
  let last, timer = 0, tick = 0, untilX = 0, untilY = 0;
  let pending, pressed = false;
  const touched = /* @__PURE__ */ new Set();
  function mark(e) {
    if (!e) return;
    touched.add(e);
    e.classList.add("motion-peer");
  }
  function reset() {
    if (last) {
      for (const prop of ["--mx", "--my", "--row-y", "--zoom-x", "--zoom-y"])
        last.style.removeProperty(prop);
      last.removeAttribute("data-point");
      if (!last.getAttribute("style")) last.removeAttribute("style");
    }
    last = void 0;
    for (const e of touched) {
      e.classList.remove("motion-peer", "contrast-peer");
      if (e.matches(".scene")) {
        e.style.removeProperty("--zoom-x");
        e.style.removeProperty("--zoom-y");
      }
    }
    touched.clear();
  }
  function clear() {
    win.cancelAnimationFrame(tick);
    tick = 0;
    pending = void 0;
    win.clearTimeout(timer);
    reset();
    pressed = false;
    for (const e of Array.from(doc.querySelectorAll(".linked")))
      e.classList.remove("linked");
  }
  function illuminate(node, e) {
    if (e.matches("td,th")) {
      const table2 = e.closest("table"), j = e.cellIndex;
      for (const row of Array.from(table2.rows)) mark(row.cells[j]);
      mark(e.parentElement);
    }
    if (e.matches("tr,.bar,td,th")) {
      const id3 = e.closest("[data-row]")?.dataset.row;
      if (id3) {
        for (const row of Array.from(
          e.closest(".sheet").querySelectorAll("[data-row]")
        ))
          if (row.dataset.row === id3) row.classList.add("linked");
      }
    }
    if (e.matches(".table-note")) mark(e.previousElementSibling);
    if (e.matches(".headline,.area>h3,.preface>h3")) mark(e.nextElementSibling);
    if (e.matches(".asu-topic")) mark(e.closest(".sheet")?.querySelector(".area > *"));
    if (e.matches(".s51-heading,.s51-text,.s51-quantity")) mark(e.closest(".s51-card"));
    if (e.matches(".hero")) mark(e.closest(".sheet")?.querySelector(".scene"));
    if (e.matches(".asu-step")) {
      mark(e.querySelector(".asu-step-rail"));
      mark(e.querySelector(".asu-step-badge"));
      mark(e.previousElementSibling?.querySelector(".asu-step-rail"));
    }
    if (e.matches(".asu-versus-col")) {
      for (const peer of Array.from(e.parentElement?.children ?? [])) {
        if (peer !== e) {
          touched.add(peer);
          peer.classList.add("contrast-peer");
        }
      }
    }
    if (e.matches(".asu-code-copy")) mark(e.closest(".asu-code-split")?.querySelector(".asu-code-frame pre"));
    if (e.matches(".asu-code-frame,pre") && e.closest(".asu-code-split")) {
      mark(e.closest(".asu-code-split")?.querySelector(".asu-code-copy"));
    }
    if (e.matches(".asu-code-card")) {
      mark(e.querySelector(".asu-code-card-pre"));
      mark(e.querySelector(".asu-case-idx"));
    }
    if (e.matches(".cluster")) {
      mark(e.querySelector("header"));
      mark(e.closest(".asu-cluster-wrap")?.querySelector(".asu-cluster-note"));
    }
    if (e.matches(".asu-kpi")) {
      mark(e.querySelector(".asu-kpi-val"));
      mark(e.querySelector(".asu-kpi-unit"));
    }
    if (e.matches(".asu-callout")) mark(e.querySelector(".asu-callout-title svg"));
    if (e.matches(".asu-callout-anchor")) mark(e.closest(".asu-callout-layout")?.querySelector(".asu-callout-main"));
    if (e.matches(".asu-ledger-row")) mark(e.querySelector(".asu-ledger-term"));
    const pane = node.closest(".r6[data-r6-sync]");
    if (pane) {
      const part2 = node.closest("[data-prose-part]");
      const same = part2?.closest(".r6-record,.r6-exchange,.r6-sides,.r6-bound,.r6-address,.r6-change,.r6-reprise,.r6-queries,.r6-together,.r6-quantity,.r6-governed");
      if (part2 && same) {
        for (const q of Array.from(same.querySelectorAll("[data-prose-part]"))) {
          if (q === part2) continue;
          if (same.matches(".r6-bound") && part2.matches(".modifier") && q.matches(".modifier")) continue;
          mark(q);
        }
        if (pane.matches(".r6-amounts,.r6-actions")) mark(pane.querySelector(".closing"));
        if (pane.matches(".r6-continuity")) mark(pane.querySelector(".context-source"));
        if (pane.matches(".r6-examples")) mark(pane.querySelector("[data-prose-part=lead]"));
        if (pane.matches(".r6-limits,.r6-range,.r6-between")) mark(pane.querySelector("[data-prose-part=tail]"));
      }
    }
    if (e.matches("[data-prose-part=step],[data-prose-part=member]"))
      mark(e.closest(".asu-prose-view")?.querySelector("[data-prose-part=actor],[data-prose-part=parent]"));
    if (e.matches(".asu-linked-list li")) mark(e.closest(".asu-linked-list")?.querySelector("p"));
    if (e.matches(".asu-measure .bar")) mark(e.closest(".asu-measure")?.querySelector("p"));
    if (e.matches(".asu-expression")) mark(e.closest(".asu-coda")?.querySelector(".asu-emphasis"));
    if (e.matches(".asu-introduction>p")) mark(e.closest(".asu-voice-layout")?.querySelector(".asu-utterance"));
    if (!e.matches(".diagram")) return;
    if (e.querySelector("svg[data-network]")) return;
    const g = node.closest(
      ".pele-node,.pele-branch,.pele-legend-item,.pele-slice,.pele-edge"
    );
    if (!g) return;
    mark(g);
    mark(g.closest(".pele-period"));
    mark(g.closest(".pele-branch"));
    const id2 = g.getAttribute("data-id");
    if (!id2) return;
    for (const peer of Array.from(e.querySelectorAll("[data-id]"))) {
      const key2 = peer.getAttribute("data-id");
      if (key2 === id2) mark(peer);
    }
  }
  function at(node, x, y) {
    const e = node.closest(query);
    if (!e || !stage.contains(e) || node.closest("[contenteditable],.chosen")) {
      clear();
      return;
    }
    const sub2 = node.closest(
      ".pele-node,.pele-edge,.pele-slice,.pele-legend-item"
    );
    if (e !== last || sub2 && !touched.has(sub2) || !sub2 && e.matches(".diagram") && touched.size) {
      reset();
      doc.querySelectorAll(".linked").forEach((item) => item.classList.remove("linked"));
      last = e;
      illuminate(node, e);
    }
    if (!canMove()) return;
    const b = e.getBoundingClientRect(), xf = x === void 0 ? 0.5 : Math.max(0, Math.min(1, (x - b.x) / b.width)), yf = y === void 0 ? 0.5 : Math.max(0, Math.min(1, (y - b.y) / b.height));
    e.dataset.point = pressed ? "press" : "over";
    e.style.setProperty("--mx", xf * 100 + "%");
    e.style.setProperty("--my", yf * 100 + "%");
    if (e.matches(".area img,.hero")) {
      const scene = e.matches(".hero") ? e.closest(".sheet")?.querySelector(".scene") : e;
      scene?.style.setProperty("--zoom-x", (0.5 - xf) * 2 + "%");
      scene?.style.setProperty("--zoom-y", (0.5 - yf) * 2 + "%");
    }
    if (e.matches("pre")) {
      const style = win.getComputedStyle(e);
      const gap = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.35;
      const pad2 = parseFloat(style.paddingTop);
      const offset = pad2 + Math.max(0, Math.floor((yf * e.offsetHeight - pad2) / gap)) * gap;
      e.style.setProperty("--row-y", offset + "px");
    }
    if (e.matches(".folio"))
      mark(doc.querySelector("#sections [aria-current=true]"));
  }
  stage.addEventListener("pointermove", (ev) => {
    if (!canMove() || ev.pointerType === "touch") return;
    if (ev.buttons && Math.abs(ev.clientX - untilX) + Math.abs(ev.clientY - untilY) > 5) {
      clear();
      return;
    }
    if (!ev.buttons) pressed = false;
    pending = ev;
    if (!tick)
      tick = win.requestAnimationFrame(() => {
        tick = 0;
        const event = pending;
        if (event) at(event.target, event.clientX, event.clientY);
      });
  });
  stage.addEventListener(
    "pointerdown",
    (ev) => {
      stop();
      clear();
      pressed = true;
      untilX = ev.clientX;
      untilY = ev.clientY;
      at(ev.target, untilX, untilY);
    },
    true
  );
  stage.addEventListener("pointerup", (ev) => {
    pressed = false;
    if (last && canMove()) last.dataset.point = "over";
    if (ev.pointerType === "touch") timer = win.setTimeout(clear, 540);
  });
  stage.addEventListener("pointercancel", clear);
  stage.addEventListener("pointerleave", clear);
  stage.addEventListener("focusin", (e) => {
    if (e.target.matches(":focus-visible") && e.target.closest(query)) {
      stop();
      at(e.target);
    }
  });
  stage.addEventListener("focusout", clear);
  doc.addEventListener("pagechange", clear);
  win.addEventListener("blur", clear);
  win.addEventListener("beforeprint", () => {
    stop();
    clear();
  });
  return clear;
}),(function installRoutes(doc, stop, createNode) {
  const selector = ".diagram[data-detail='0'] svg[data-network]";
  const label2 = createNode(doc, "div");
  label2.id = "route-hint";
  label2.setAttribute("role", "status");
  label2.setAttribute("aria-live", "polite");
  const home = doc.getElementById("viz-inspector") ?? doc.body;
  home.appendChild(label2);
  let active;
  let root;
  let sticky = false;
  function clear() {
    root?.removeAttribute("data-tracing");
    root?.querySelectorAll("[data-trace]").forEach((n) => n.removeAttribute("data-trace"));
    root?.querySelectorAll(".trace-ray").forEach((n) => n.remove());
    root = active = void 0;
    sticky = false;
    label2.textContent = "";
    if (label2.parentElement !== home) home.appendChild(label2);
  }
  function reveal(n, pin = false) {
    const svg = n.closest(selector);
    if (!svg || n === active && pin === sticky) return;
    clear();
    stop();
    root = svg;
    active = n;
    sticky = pin;
    const key2 = n.getAttribute("data-id");
    const nodes = Array.from(svg.querySelectorAll(".pele-node[data-id]"));
    const edges = Array.from(svg.querySelectorAll(".pele-edge[data-from]"));
    const route = /* @__PURE__ */ new Set();
    const steps = /* @__PURE__ */ new Map([[key2, 0]]);
    for (const reverse of [false, true]) {
      const seen = /* @__PURE__ */ new Set([key2]);
      const queue = [key2];
      for (const here of queue) {
        for (const e of edges) {
          const a = e.getAttribute(reverse ? "data-to" : "data-from");
          const b = e.getAttribute(reverse ? "data-from" : "data-to");
          if (a !== here || !e.hasAttribute("data-directed") && here !== key2)
            continue;
          route.add(e);
          if (!steps.has(b))
            steps.set(b, steps.get(here) + (reverse ? -1 : 1));
          if (e.hasAttribute("data-directed") && !seen.has(b)) {
            seen.add(b);
            queue.push(b);
          }
        }
      }
    }
    svg.setAttribute("data-tracing", "1");
    for (const x of nodes)
      if (steps.has(x.getAttribute("data-id")))
        x.setAttribute("data-trace", n === x ? "focus" : "near");
    const ids = /* @__PURE__ */ new Set();
    const low = Math.min(...steps.values());
    const range2 = Math.max(1, Math.max(...steps.values()) - low);
    for (const edge of route) {
      ids.add(edge.getAttribute("data-id"));
      edge.setAttribute("data-trace", "path");
      if (!doc.body.classList.contains("reactive") || !edge.hasAttribute("data-directed") || route.size > 48)
        continue;
      const path2 = edge.querySelector("path:not(.pele-marker)");
      if (!path2 || path2.hasAttribute("stroke-dasharray") || edge.hasAttribute("stroke-dasharray"))
        continue;
      const ray = path2.cloneNode(false);
      for (const name of ray.getAttributeNames()) ray.removeAttribute(name);
      for (const attr of ["d", "transform"])
        if (path2.hasAttribute(attr))
          ray.setAttribute(attr, path2.getAttribute(attr));
      ray.setAttribute("class", "trace-ray");
      ray.setAttribute("pathLength", "1");
      ray.setAttribute("aria-hidden", "true");
      const step = steps.get(edge.getAttribute("data-from")) ?? 0;
      ray.style.animationDelay = Math.round((step - low) * 420 / range2) + "ms";
      edge.appendChild(ray);
    }
    for (const x of Array.from(
      svg.querySelectorAll(".pele-edge-label[data-id]")
    ))
      if (ids.has(x.getAttribute("data-id")))
        x.setAttribute("data-trace", "label");
    const title = Array.from(n.querySelectorAll("text"), (t) => t.textContent).join(" ").trim() || key2;
    const zoom = svg.closest("dialog");
    if (zoom) zoom.appendChild(label2);
    label2.textContent = zoom && (doc.defaultView?.innerWidth ?? 1e3) < 600 ? title + " \xB7 \uC120 " + route.size + "\uAC1C" : title + "\u3000\xB7\u3000\uC5F0\uACB0\uC120 " + route.size + "\uAC1C\u3000\xB7\u3000" + (pin ? "\uC120\uD0DD \uD574\uC81C\uB294 \uB2E4\uC2DC \uB204\uB974\uAE30" : "\u2191 \u2193 \uD0D0\uC0C9");
  }
  function hit(target) {
    const e = target;
    return e?.closest?.(selector + " .pele-node[data-id]");
  }
  doc.addEventListener("pointerover", (e) => {
    if (sticky || e.pointerType === "touch" || e.buttons) return;
    const node = hit(e.target);
    if (node && !node.closest(".chosen,[contenteditable]")) reveal(node);
  });
  doc.addEventListener("pointerout", (e) => {
    if (!sticky && root?.contains(e.target) && !root.contains(e.relatedTarget))
      clear();
  });
  doc.addEventListener("click", (e) => {
    const target = e.target;
    if (!target.closest("#picture")) return;
    const n = hit(target);
    if (n && !(sticky && n === active)) reveal(n, true);
    else clear();
  });
  doc.addEventListener(
    "keydown",
    (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const figure = e.target.closest?.(".diagram");
      if (!figure) return;
      if (e.key === "Escape") {
        clear();
        return;
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const list3 = Array.from(
        figure.querySelectorAll(selector + " .pele-node[data-id]")
      );
      if (!list3.length) return;
      e.preventDefault();
      e.stopPropagation();
      const i2 = active ? list3.indexOf(active) : -1;
      const next2 = e.key === "ArrowDown" ? i2 + 1 : i2 < 0 ? list3.length - 1 : i2 - 1;
      reveal(list3[(next2 + list3.length) % list3.length]);
    },
    true
  );
  doc.addEventListener("focusout", (e) => {
    const target = e.target;
    if (root && target.matches?.(".diagram") && target.contains(root)) clear();
  });
  doc.getElementById("zoom")?.addEventListener("close", () => {
    if (root && (!root.isConnected || root.closest("#zoom"))) clear();
  });
  doc.addEventListener("pagechange", clear);
  doc.defaultView?.addEventListener("beforeprint", clear);
  doc.defaultView?.addEventListener("blur", clear);
  return {
    clear,
    select: (figure, key2) => {
      const n = Array.from(
        figure.querySelectorAll(selector + " .pele-node")
      ).find((n2) => n2.getAttribute("data-id") === key2);
      if (n) reveal(n, true);
    }
  };
}),(function installAtlas(doc, stop, entries, createNode) {
  const win = doc.defaultView, ns = "http://www.w3.org/2000/svg";
  const selector = "[data-vm],.bar[data-row],tr[data-row]";
  const all = (e, s) => Array.from(e.querySelectorAll(s));
  const hint = createNode(doc, "aside");
  hint.id = "atlas-hint";
  hint.hidden = true;
  hint.setAttribute("aria-label", "\uC790\uB8CC \uBE44\uAD50");
  const status = createNode(doc, "span");
  status.setAttribute("role", "status");
  const list3 = createNode(doc, "select");
  list3.setAttribute("aria-label", "\uC6D0\uC790\uB8CC\uC5D0\uC11C \uC120\uD0DD");
  const button = (label2, fn) => {
    const b = createNode(doc, "button");
    b.type = "button";
    b.textContent = label2;
    b.onclick = fn;
    hint.append(b);
    return b;
  };
  hint.append(status, list3);
  const pin = button("\uBE44\uAD50 +", () => {
    if (active) toggle(active);
  });
  const link2 = button("\uC5F0\uACB0 \uC800\uC7A5", () => {
    if (!active || pins.length !== 2) return;
    const table2 = pins.find(
      (m) => m.closest("[data-figure]") && m.dataset.vr || m.closest("table[data-figure]")
    );
    const node = pins.find((m) => m.dataset.vk != null);
    const entry = entries.find(
      (q) => q.key === table2?.closest("[data-figure]")?.dataset.figure
    );
    const other = node?.closest("[data-figure]")?.dataset.figure;
    const row = table2 && (table2.dataset.vi ?? table2.dataset.row?.split("-").pop());
    if (!entry?.visual || !other || !node || !row || row.includes(" ") || !node.dataset.vk) {
      status.textContent = "\uC6D0\uD45C \uD55C \uD589\uACFC \uB3C4\uC2DD \uD55C \uD56D\uBAA9\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.";
      return;
    }
    const p = entry.visual.patch, links = [
      ...(p.links ?? []).filter((a) => a[0] !== row || a[1] !== other),
      [row, other, node.dataset.vk]
    ];
    win.parent.postMessage(
      { __achmage: "figure", path: doc.body.dataset.path, generation: doc.body.dataset.generation, key: entry.key, patch: { ...p, links } },
      "*"
    );
  });
  button("\xD7", () => clear());
  const inspector = createNode(doc, "div");
  inspector.id = "viz-inspector";
  doc.body.appendChild(inspector);
  inspector.appendChild(hint);
  let pins = [], active, held = false, delay = 0, focusOwner, frame3 = 0;
  let decorated = [];
  const marker = (t) => t instanceof Element ? t.closest(selector) : null;
  const sheet = (e) => e.closest(".sheet") ?? doc.body;
  const figure = (m) => m.closest("[data-viz],figure,table");
  const values = (m) => m.dataset.vr?.split(" ") ?? (m.dataset.row ? [m.dataset.row] : []);
  const text3 = (m) => m.dataset.vl || Array.from(m.children, (x) => x.textContent).join(" \xB7 ");
  const identity2 = (m) => [
    m.closest("[data-figure]")?.getAttribute("data-figure") || "",
    figure(m)?.dataset.viz,
    m.dataset.vk ?? m.dataset.vm ?? m.dataset.row
  ].join("");
  function erase() {
    for (const z of decorated) {
      delete z.dataset.vstate;
      delete z.dataset.vactive;
    }
    decorated = [];
    all(doc, "[data-guide]").forEach((n) => n.remove());
  }
  function clear() {
    win.clearTimeout(delay);
    win.cancelAnimationFrame(frame3);
    erase();
    active = void 0;
    pins = [];
    held = false;
    hint.hidden = true;
    focusOwner = void 0;
  }
  function overlay(m) {
    const svg = m.closest("svg");
    if (!svg || !svg.getScreenCTM()) return;
    const r = m.getBoundingClientRect(), p = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(
      svg.getScreenCTM().inverse()
    );
    const x = Number(m.dataset.vx ?? p.x), y = Number(m.dataset.vy ?? p.y), fx = m.dataset.ve ?? "", v = svg.viewBox.baseVal;
    if (![x, y].every(Number.isFinite) || v.width <= 0) return;
    const g = doc.createElementNS(ns, "g");
    g.setAttribute("data-guide", fx);
    g.setAttribute("aria-hidden", "true");
    const line = (x1, y1, x2, y2, dashed = true) => {
      const s = doc.createElementNS(ns, "path");
      s.setAttribute("d", "M" + x1 + " " + y1 + "L" + x2 + " " + y2);
      s.setAttribute("fill", "none");
      s.setAttribute("stroke", "var(--accent)");
      s.setAttribute("stroke-width", "2");
      if (dashed) s.setAttribute("stroke-dasharray", "6 5");
      g.append(s);
    };
    const circle = (cx, cy, radius) => {
      const s = doc.createElementNS(ns, "circle");
      s.setAttribute("cx", String(cx));
      s.setAttribute("cy", String(cy));
      s.setAttribute("r", String(radius));
      s.setAttribute("fill", "none");
      s.setAttribute("stroke", "var(--accent)");
      s.setAttribute("stroke-width", "3");
      g.append(s);
    };
    const left = v.x, top = v.y, right = left + v.width, bottom = top + v.height;
    if (/cross|rank|cell|cohort|day|wick|point|project|score|fold|front|event|frame|tilt|bin/.test(
      fx
    ))
      line(x, top + 8, x, bottom - 12);
    if (/cell|point|cohort|day|area|project|cross|column|event|message|rank|tilt/.test(
      fx
    ))
      line(left + 8, y, right - 8, y);
    if (/spoke/.test(fx))
      line(
        v.width * (svg.closest(".viz") ? 0.444 : 0.5),
        v.height / 2,
        x,
        y,
        false
      );
    const scale = svg.getScreenCTM().a || 1, w = r.width / scale, h = r.height / scale;
    if (/bits|interval|gap|whisker|members|target|gene|boundary|tip|span|column|proof|transition|port|time|parent|domain|list/.test(
      fx
    )) {
      const start = Math.max(left, x - w / 2), end = Math.min(right, x + w / 2), b = Math.min(bottom - 5, y + h / 2 + 5);
      line(start, b, end, b, false);
      line(start, b - 5, start, b + 3, false);
      line(end, b - 5, end, b + 3, false);
    }
    if (/day|cross|point|spoke|project|vertex|event|rank|merge|swarm|tip|score|wick/.test(
      fx
    ))
      circle(x, y, 12);
    if (/message|ribbon|handoff|exchange|flight|rail|edge|branch|bone|gate|draw|poly/.test(
      fx
    )) {
      const src = m instanceof SVGPathElement ? m : m.querySelector("path");
      if (src && src.getScreenCTM()) {
        const copy = doc.createElementNS(ns, "path");
        const matrix = svg.getScreenCTM().inverse().multiply(src.getScreenCTM());
        copy.setAttribute(
          "transform",
          "matrix(" + [matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f].join(
            " "
          ) + ")"
        );
        copy.setAttribute("d", src.getAttribute("d") ?? "");
        copy.setAttribute("class", "atlas-ray");
        copy.setAttribute("pathLength", "1");
        g.append(copy);
      }
    }
    if (g.children.length) svg.append(g);
  }
  function select(m, sticky = false) {
    if (!m.isConnected || !figure(m) || !m.getBoundingClientRect().width)
      return;
    stop();
    win.clearTimeout(delay);
    erase();
    active = m;
    held = sticky;
    const area = sheet(m), fig = figure(m);
    const peers = all(area, selector);
    const links = /* @__PURE__ */ new Map();
    for (const el of all(area, "[data-vlinks]")) {
      const table2 = el.closest("table") ?? el;
      const prefix = table2.querySelector("[data-row]")?.getAttribute("data-row")?.split("-")[0] ?? table2.querySelector("[data-vr]")?.getAttribute("data-vr")?.split("-")[0];
      if (!prefix) continue;
      for (const [idx, other, key2] of JSON.parse(
        el.dataset.vlinks ?? "[]"
      ))
        links.set(other + "/" + key2, [prefix + "-" + idx]);
    }
    for (const table2 of all(area, "table[data-figure]")) {
      const j = all(table2, "th").findIndex(
        (t) => /^(?:id|항목id|사업id|노드id|식별자|코드)$/i.test(
          t.textContent.replace(/\s/g, "")
        )
      );
      if (j < 0) continue;
      const rows = all(table2, "tr[data-row]"), ids = rows.map((t) => t.children[j]?.textContent?.trim());
      if (new Set(ids).size !== rows.length) continue;
      for (const other of all(area, ".diagram[data-figure]"))
        for (const z of all(other, "[data-vk]")) {
          const i2 = ids.indexOf(z.dataset.vk ?? "");
          if (i2 >= 0 && !links.has(other.dataset.figure + "/" + z.dataset.vk))
            links.set(other.dataset.figure + "/" + z.dataset.vk, [
              rows[i2].dataset.row
            ]);
        }
    }
    const keys = (el) => el.dataset.vk ? links.get(
      el.closest("[data-figure]")?.dataset.figure + "/" + el.dataset.vk
    ) ?? [] : values(el);
    function flag(el, s) {
      if (!el.dataset.vstate || s === "A" || s === "B" || s === "main" && el.dataset.vstate === "related") {
        el.dataset.vstate = s;
        decorated.push(el);
      }
    }
    for (const [j, z] of [...pins, m].entries()) {
      const rows = new Set(keys(z)), near = new Set(JSON.parse(z.dataset.vn ?? "[]"));
      const root = figure(z);
      for (const el of peers) {
        const own = figure(el) === root;
        const same = own && z.dataset.vk && z.dataset.vk === el.dataset.vk;
        if (el === z || same) {
          flag(el, j === pins.length ? "main" : j ? "B" : "A");
          continue;
        }
        if (keys(el).some(
          (r) => rows.has(r) || own && z.dataset.overlap?.split(" ").includes(r)
        ) || own && (near.has(el.dataset.vk ?? "") || z.dataset.vg && el.dataset.vg === z.dataset.vg)) {
          flag(el, "related");
          if (el.tagName === "TR" && z.dataset.vc != null && el.children[+z.dataset.vc])
            flag(el.children[+z.dataset.vc], "main");
        }
      }
    }
    if (fig.dataset.viz) {
      fig.dataset.vactive = "1";
      decorated.push(fig);
    }
    overlay(m);
    const pinNames = pins.map((q, i2) => (i2 ? "B  " : "A  ") + text3(q));
    status.textContent = [
      ...pinNames,
      ...pins.includes(m) ? [] : [text3(m)]
    ].join("    /    ");
    status.title = status.textContent;
    pin.textContent = pins.includes(m) ? "\uACE0\uC815 \uD574\uC81C" : "\uBE44\uAD50 +";
    link2.hidden = !(entries.length && pins.length === 2 && pins.some((z) => z.dataset.vk) && pins.some((z) => z.dataset.row || z.dataset.vr));
    const modal = m.closest("#zoom");
    if (hint.parentNode !== (modal ?? inspector))
      (modal ?? inspector).appendChild(hint);
    hint.classList.toggle(
      "upper",
      !modal && m.getBoundingClientRect().top > win.innerHeight * 0.58
    );
    hint.hidden = false;
    if (focusOwner !== fig) {
      focusOwner = fig;
      list3.replaceChildren();
      for (const [i2, z] of all(fig, selector).entries()) {
        const o = createNode(doc, "option");
        o.value = String(i2);
        o.textContent = text3(z);
        list3.appendChild(o);
      }
    }
    list3.selectedIndex = all(fig, selector).indexOf(m);
  }
  function toggle(m) {
    const k = identity2(m);
    pins = pins.some((q) => identity2(q) === k) ? pins.filter((q) => identity2(q) !== k) : [...pins, m].slice(-2);
    select(m, true);
  }
  list3.onchange = () => {
    if (focusOwner) {
      const m = all(focusOwner, selector)[list3.selectedIndex];
      if (m) select(m, true);
    }
  };
  function leave() {
    win.clearTimeout(delay);
    if (!pins.length && !held) delay = win.setTimeout(clear, 370);
  }
  hint.onpointerenter = () => win.clearTimeout(delay);
  hint.onpointerleave = leave;
  doc.getElementById("dock")?.addEventListener("pointerenter", () => {
    if (!held && !pins.length) clear();
  });
  doc.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch" || e.buttons) return;
    const m = marker(e.target);
    if (!m || m === active || m.closest(".chosen,[contenteditable]")) return;
    if (m.closest("svg[data-network]") && !pins.length && m.closest("#picture"))
      return;
    win.cancelAnimationFrame(frame3);
    frame3 = win.requestAnimationFrame(() => select(m));
  });
  doc.addEventListener("pointerout", (e) => {
    if (marker(e.target)) leave();
  });
  doc.addEventListener(
    "click",
    (e) => {
      if (!e.target || !("nodeType" in e.target) || e.target.nodeType !== 1) return;
      const target = e.target;
      const m = marker(target);
      if (!m) {
        if (!target.closest(
          "#atlas-hint,.atlas-control,#zoom,.chosen"
        ))
          clear();
        return;
      }
      if (m.closest(".chosen,[contenteditable]")) return;
      if (e.shiftKey) {
        e.stopPropagation();
        e.preventDefault();
        toggle(m);
        return;
      }
      if (m.closest(".diagram") && !m.closest("#picture")) {
        if (m.closest(".atlas-board") && !target.closest("[data-zoom]")) {
          e.stopPropagation();
          select(m, true);
        }
        return;
      }
      if (m.dataset.ve === "rank" && m.closest("[data-frame]")) pause();
      select(m, true);
    },
    true
  );
  doc.addEventListener(
    "keydown",
    (e) => {
      const t = e.target;
      if (e.key === "Escape") {
        clear();
        return;
      }
      if (!(t instanceof Element) || e.ctrlKey || e.metaKey || e.altKey || t.closest("input,select,textarea,button,[contenteditable],.chosen"))
        return;
      const fig = t.closest(".viz,.diagram,table");
      if (!fig) return;
      if (fig.querySelector("svg[data-network]") && !fig.closest(".atlas-board") && e.key !== " ")
        return;
      const items = all(fig, selector).filter(
        (z) => z.getBoundingClientRect().width > 0
      );
      if (!items.length) return;
      const cur = active && items.includes(active) ? active : marker(t);
      if (/^Arrow/.test(e.key)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const dir = /Left|Up/.test(e.key) ? -1 : 1, index = cur ? items.indexOf(cur) : dir < 0 ? 0 : -1;
        select(
          items[(Math.max(-1, index) + dir + items.length) % items.length],
          true
        );
      } else if (e.key === " " || e.key === "Enter" && cur) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.key === " " || e.shiftKey) toggle(cur ?? items[0]);
        else select(cur ?? items[0], true);
      }
    },
    true
  );
  let timer = 0, playing;
  function pause() {
    win.clearInterval(timer);
    if (playing) {
      const b = playing.querySelector("button");
      if (b) b.textContent = "\u25B6";
    }
    playing = void 0;
  }
  for (const graph2 of all(doc, '[data-viz="ztd:barRace"]')) {
    const frames = all(graph2, "[data-frame]"), controls = createNode(doc, "span");
    let current = 0;
    const move = (by) => {
      clear();
      frames[current].setAttribute("display", "none");
      current = (current + by + frames.length) % frames.length;
      frames[current].removeAttribute("display");
      slide.value = String(current);
    };
    controls.className = "atlas-control";
    const play = createNode(doc, "button");
    play.textContent = "\u25B6";
    play.setAttribute("aria-label", "\uC21C\uC704 \uC7AC\uC0DD \uB610\uB294 \uC77C\uC2DC\uC815\uC9C0");
    play.onclick = () => {
      if (playing === graph2) {
        pause();
        return;
      }
      pause();
      playing = graph2;
      play.textContent = "\u2161";
      timer = win.setInterval(() => {
        move(1);
        if (current === frames.length - 1) pause();
      }, 1100);
    };
    const slide = createNode(doc, "input");
    slide.type = "range";
    slide.min = "0";
    slide.max = String(frames.length - 1);
    slide.value = "0";
    slide.setAttribute("aria-label", "\uC2DC\uC810 \uC774\uB3D9");
    slide.oninput = () => {
      pause();
      move(Number(slide.value) - current);
    };
    controls.append(play, slide);
    graph2.querySelector("figcaption")?.append(controls);
  }
  doc.addEventListener("pagechange", () => {
    pause();
    clear();
  });
  doc.getElementById("zoom")?.addEventListener("close", clear);
  win.addEventListener("beforeprint", () => {
    pause();
    clear();
  });
  win.addEventListener("blur", () => {
    pause();
    clear();
  });
}),(function makeElement(owner, tag) {
  if (typeof createEl === "function") {
    const node = createEl(tag);
    if (node.ownerDocument === owner) return node;
  }
  return owner.createElementNS("http://www.w3.org/1999/xhtml", tag);
}));;(function evidenceLens(doc, make) {
  const win = doc.defaultView, stage = doc.getElementById("stage");
  const selector = "table,.v4-notes,.table-note,.evidence,.v4-copy>.detail:not(.v5-anchor),.v4-copy>div+div:not(.v5-anchor),.v4-evidence-list,figcaption,.v4-source .v4-cell.note";
  const lens = make(doc, "aside"), plane = make(doc, "div");
  lens.id = "asu-lens";
  lens.hidden = true;
  lens.inert = true;
  lens.setAttribute("aria-hidden", "true");
  lens.append(plane);
  doc.body.append(lens);
  let target = null, timer = 0, frame3 = 0, x = 0, y = 0, pointer = 0;
  let interaction;
  const host = win.frameElement?.ownerDocument;
  const outside = (e) => {
    if (e.key === "Escape") close2();
  };
  function close2() {
    host?.removeEventListener("keydown", outside, true);
    win.clearTimeout(timer);
    win.cancelAnimationFrame(frame3);
    frame3 = 0;
    pointer = 0;
    delete stage.dataset.lensPointer;
    lens.hidden = true;
    plane.replaceChildren();
    target = null;
    interaction = void 0;
  }
  function index() {
    for (const el of Array.from(stage.querySelectorAll(selector))) {
      if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
      if (!el.hasAttribute("aria-description")) el.setAttribute("aria-description", "\uD655\uB300 \xB7 Enter, \uBC29\uD5A5\uD0A4\uB85C \uD0D0\uC0C9, Esc\uB85C \uB2EB\uAE30 / Enter to magnify, arrows to move, Escape to close");
    }
  }
  index();
  const clamp = (value, max) => Math.max(0, Math.min(max, value));
  function position() {
    frame3 = 0;
    if (!target || !target.isConnected || doc.querySelector("dialog[open]")) return close2();
    const r = target.getBoundingClientRect();
    if (!r.width || !r.height) return close2();
    const ratio = target.offsetWidth / r.width;
    const mag = Math.min(5, Math.max(1.3, 24 / parseFloat(win.getComputedStyle(target).fontSize), 1.8 / ratio));
    const w = lens.clientWidth, h = lens.clientHeight;
    const power = ratio * mag;
    let focusX = x;
    if (interaction !== "keys" && target.matches("table")) {
      const cell = doc.elementFromPoint(x, y)?.closest("td,th");
      if (cell && target.contains(cell)) {
        const range2 = doc.createRange();
        range2.selectNodeContents(cell);
        const text3 = range2.getBoundingClientRect();
        if (text3.width && text3.width * power < w - 32) focusX = text3.left + text3.width / 2;
      }
    }
    const ox = (focusX - r.left) * power, oy = (y - r.top) * power;
    const offset = (p, extent, view) => extent < view ? (view - extent) / 2 : -clamp(p - view / 2, extent - view);
    plane.style.setProperty("transform", "translate(" + offset(ox, r.width * power, w) + "px," + offset(oy, r.height * power, h) + "px) scale(" + mag + ")");
    const left = clamp(x - w / 2 - 10, win.innerWidth - w - 24) + 9;
    const top = y > h + 48 ? y - h - 32 : y + 32;
    lens.style.setProperty("transform", "translate(" + left + "px," + (clamp(top - 8, win.innerHeight - h - 24) + 8) + "px)");
  }
  function show() {
    if (!target || !target.isConnected || doc.querySelector(".chosen,[contenteditable=true]:focus") || doc.getSelection()?.toString()) return close2();
    const sheet = target.closest(".sheet");
    if (!sheet) return close2();
    const style = win.getComputedStyle(sheet);
    lens.style.setProperty("--edge", style.getPropertyValue("--accent"));
    lens.style.setProperty("background", style.getPropertyValue("--paper"));
    const original2 = target;
    const echo = original2.cloneNode(true);
    const pairs = [original2, ...Array.from(original2.querySelectorAll("*"))];
    for (const [i2, node] of [echo, ...Array.from(echo.querySelectorAll("*"))].entries()) {
      const source = pairs[i2], cs = win.getComputedStyle(source);
      for (const name of node.getAttributeNames()) if (!["colspan", "rowspan", "span", "dir", "lang", "start", "value"].includes(name)) node.removeAttribute(name);
      const out = node.style;
      if (!out) continue;
      for (const prop of ["display", "color", "font", "font-family", "font-weight", "font-size", "line-height", "font-variant-numeric", "letter-spacing", "word-break", "white-space", "overflow-wrap", "text-align", "text-wrap", "vertical-align", "padding", "margin", "box-sizing", "background-color", "border", "border-collapse", "border-spacing", "border-radius", "column-gap", "row-gap", "flex-direction", "grid-template-columns", "grid-template-rows", "width", "height", "table-layout", "list-style-type"]) {
        out.setProperty(prop, cs.getPropertyValue(prop));
      }
    }
    echo.querySelectorAll("img,script,style,iframe,object,embed,audio,video,svg,input,button").forEach((e) => e.remove());
    plane.style.setProperty("width", original2.offsetWidth + "px");
    plane.replaceChildren(echo);
    host?.addEventListener("keydown", outside, true);
    lens.hidden = false;
    position();
  }
  function hit(e) {
    const el = e.target;
    if (!el.closest || el.closest("button,a,input,textarea,select,[contenteditable=true],dialog,.chosen,.diagram")) return null;
    return el.closest(selector);
  }
  function point(e) {
    x = e.clientX;
    y = e.clientY;
    if (!lens.hidden && !frame3) frame3 = win.requestAnimationFrame(position);
  }
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") {
      if (e.pointerId !== pointer) return;
      if (interaction !== "hold" && Math.hypot(x - e.clientX, y - e.clientY) > 9) return close2();
      if (interaction === "hold") point(e);
      return;
    }
    const next2 = hit(e);
    if (!next2 || e.buttons) {
      if (target) close2();
      return;
    }
    if (target !== next2 || interaction !== "hover") {
      close2();
      interaction = "hover";
      target = next2;
      timer = win.setTimeout(show, 330);
    }
    point(e);
  });
  stage.addEventListener("pointerleave", () => {
    if (interaction === "hover") close2();
  });
  doc.addEventListener("pointerdown", (e) => {
    close2();
    const t = hit(e);
    if (!t || !stage.contains(t) || e.pointerType !== "touch" || !e.isPrimary) return;
    target = t;
    pointer = e.pointerId;
    stage.dataset.lensPointer = String(pointer);
    point(e);
    timer = win.setTimeout(() => {
      interaction = "hold";
      show();
    }, 430);
  }, true);
  doc.addEventListener("pointerup", (e) => {
    if (stage.dataset.lensPointer !== String(e.pointerId) || interaction === "hold") return;
    const tap = target?.contains(e.target) && Math.hypot(x - e.clientX, y - e.clientY) <= 9;
    close2();
    if (tap) e.target?.dispatchEvent(new Event("asu-evidence-tap", { bubbles: true }));
  }, true);
  doc.addEventListener("click", (e) => {
    if (interaction === "hold" && target) {
      if (target.contains(e.target)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      } else close2();
    }
  }, true);
  doc.addEventListener("pointercancel", close2, true);
  stage.addEventListener("focusout", () => {
    if (interaction === "keys") close2();
  });
  win.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && target) {
      close2();
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || doc.querySelector("dialog[open]")) return;
    if (e.key === "Enter" && doc.activeElement?.matches(selector) && stage.contains(doc.activeElement)) {
      e.stopImmediatePropagation();
      e.preventDefault();
      if (interaction === "keys") return close2();
      close2();
      interaction = "keys";
      target = doc.activeElement;
      const r = target.getBoundingClientRect();
      x = r.left + 1;
      y = r.top + 1;
      show();
    } else if (interaction === "keys" && target && e.key.startsWith("Arrow")) {
      const r = target.getBoundingClientRect();
      const step = Math.max(6, 32 * r.width / target.offsetWidth);
      x = r.left + clamp(x - r.left + (e.key === "ArrowRight" ? step * 3 : e.key === "ArrowLeft" ? -step * 3 : 0), r.width);
      y = r.top + clamp(y - r.top + (e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0), r.height);
      e.stopImmediatePropagation();
      e.preventDefault();
      position();
    }
  }, true);
  win.addEventListener("pagehide", close2);
  win.addEventListener("blur", close2);
  win.addEventListener("resize", close2);
  stage.addEventListener("scroll", close2, true);
  const observer = new MutationObserver((changes) => {
    if (changes.some((m) => m.target === stage || m.target.classList?.contains("slide") || m.type === "childList" && target && !target.isConnected)) {
      close2();
      index();
    }
  });
  observer.observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => {
    if (doc.querySelector("dialog[open]")) close2();
  }).observe(doc.body, { attributes: true, subtree: true, attributeFilter: ["open"] });
})(document,(function makeElement(owner, tag) {
  if (typeof createEl === "function") {
    const node = createEl(tag);
    if (node.ownerDocument === owner) return node;
  }
  return owner.createElementNS("http://www.w3.org/1999/xhtml", tag);
}));
