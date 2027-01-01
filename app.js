(function () {
  var MC_VERSIONS = [
    "ALL",
    "26.4.1",
    "26.4",
    "26.1",
    "26.0",
    "1.21.4",
    "1.21.3",
    "1.21.2",
    "1.21.1",
    "1.21",
    "1.20.6",
    "1.20.4",
    "1.20.2",
    "1.20.1"
  ];

  var VS_VERSIONS = [
    "ALL",
    "1.23.0-rc.1",
    "1.22.8",
    "1.22.0",
    "1.21.7",
    "1.21.0",
    "1.20.12",
    "1.20.0",
    "1.19.8"
  ];

  var LOCAL_MODS = [
    {
      id: "fabric-api",
      projectId: "P7dR8mSH",
      name: "Fabric API",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric", "quilt"],
      generation: "api-v1",
      deps: [],
      requiresGen: {},
      conflictsWith: [],
      allVersionsLoaded: false
    },
    {
      id: "sodium",
      projectId: "AANobbMI",
      name: "Sodium",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric", "quilt"],
      generation: "sodium-0.6",
      deps: ["fabric-api"],
      requiresGen: {},
      conflictsWith: ["optifine-stub"],
      allVersionsLoaded: false
    },
    {
      id: "iris",
      projectId: "YL57Ub9U",
      name: "Iris Shaders",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric", "quilt"],
      generation: "iris-1.8",
      deps: ["fabric-api", "sodium"],
      requiresGen: { sodium: "sodium-0.6" },
      conflictsWith: ["optifine-stub"],
      allVersionsLoaded: false
    },
    {
      id: "optifine-stub",
      name: "OptiFine (Legacy Conflict Test)",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["forge", "fabric"],
      generation: "optifine",
      deps: [],
      requiresGen: {},
      conflictsWith: ["sodium", "iris"],
      url: "",
      allVersionsLoaded: true
    },
    {
      id: "malilib",
      projectId: "Gc89u6JD",
      name: "MaLiLib",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric"],
      generation: "malilib-modern",
      deps: ["fabric-api"],
      requiresGen: {},
      conflictsWith: ["malilib-legacy"],
      allVersionsLoaded: false
    },
    {
      id: "malilib-legacy",
      name: "MaLiLib (Legacy Gen Test)",
      game: "minecraft",
      versions: ["1.21.1", "1.20.1"],
      loaders: ["fabric"],
      generation: "malilib-legacy",
      deps: ["fabric-api"],
      requiresGen: {},
      conflictsWith: ["malilib"],
      url: "https://modrinth.com/mod/malilib",
      allVersionsLoaded: true
    },
    {
      id: "minihud",
      projectId: "UMXyNlHl",
      name: "MiniHUD",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric"],
      generation: "masa-modern",
      deps: ["fabric-api", "malilib"],
      requiresGen: { malilib: "malilib-modern" },
      conflictsWith: [],
      allVersionsLoaded: false
    },
    {
      id: "litematica",
      projectId: "bEpr0Arc",
      name: "Litematica",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric"],
      generation: "masa-modern",
      deps: ["fabric-api", "malilib"],
      requiresGen: { malilib: "malilib-modern" },
      conflictsWith: [],
      allVersionsLoaded: false
    },
    {
      id: "jei",
      projectId: "u6dRKJwZ",
      name: "Just Enough Items (JEI)",
      game: "minecraft",
      versions: ["ALL"],
      loaders: ["fabric", "forge", "neoforge"],
      generation: "jei-modern",
      deps: [],
      requiresGen: {},
      conflictsWith: [],
      allVersionsLoaded: false
    },
    {
      id: "carryon-vs",
      name: "Carry On",
      game: "vintagestory",
      versions: ["ALL"],
      loaders: ["vintagestory"],
      generation: "vs-1.22+",
      deps: [],
      requiresGen: {},
      conflictsWith: [],
      url: "https://mods.vintagestory.at/list/mod?search=carry+on",
      allVersionsLoaded: true
    },
    {
      id: "prospect-together",
      name: "ProspectTogether",
      game: "vintagestory",
      versions: ["ALL"],
      loaders: ["vintagestory"],
      generation: "vs-1.22+",
      deps: [],
      requiresGen: {},
      conflictsWith: [],
      url: "https://mods.vintagestory.at/list/mod?search=prospecttogether",
      allVersionsLoaded: true
    },
    {
      id: "smithing-plus",
      name: "Smithing Plus",
      game: "vintagestory",
      versions: ["ALL"],
      loaders: ["vintagestory"],
      generation: "vs-1.22+",
      deps: [],
      requiresGen: {},
      conflictsWith: [],
      url: "https://mods.vintagestory.at/list/mod?search=smithing+plus",
      allVersionsLoaded: true
    }
  ];

  var BASE_PACKS = [
    {
      id: "fab-opt-latest",
      name: "Fabulously Optimized (26.4.1 / Latest)",
      game: "minecraft",
      version: "26.4.1",
      loader: "fabric",
      mods: ["fabric-api", "sodium", "iris"]
    },
    {
      id: "hud-tools-latest",
      name: "Technical HUD & Building Base",
      game: "minecraft",
      version: "ALL",
      loader: "fabric",
      mods: ["fabric-api", "malilib", "minihud", "litematica"]
    },
    {
      id: "vs-homestead-latest",
      name: "Homestead & Smithing Base (1.22.8)",
      game: "vintagestory",
      version: "1.22.8",
      loader: "vintagestory",
      mods: ["carryon-vs", "prospect-together"]
    }
  ];

  var EXTRA_PACKS = [
    {
      id: "mc-all-jei",
      name: "All Versions Fabric + JEI Starter",
      game: "minecraft",
      version: "ALL",
      loader: "fabric",
      mods: ["fabric-api", "jei"]
    },
    {
      id: "vs-all-explore",
      name: "All Versions Exploration Base",
      game: "vintagestory",
      version: "ALL",
      loader: "vintagestory",
      mods: ["carryon-vs", "prospect-together"]
    }
  ];

  var state = {
    game: "minecraft",
    mcVersion: "26.4.1",
    mcLoader: "fabric",
    vsVersion: "1.22.8",
    basePackId: null,
    packMods: [],
    onlineResults: [],
    localResults: [],
    similarResults: [],
    debounceTimer: null,
    extraScanned: false,
    versionCache: {}
  };

  function $(id) {
    return document.getElementById(id);
  }

  function getTargetVersion() {
    return state.game === "minecraft" ? state.mcVersion : state.vsVersion;
  }

  function getTargetLoader() {
    return state.game === "minecraft" ? state.mcLoader : "vintagestory";
  }

  function getModPageUrl(mod) {
    if (typeof mod.url === "string") {
      return mod.url;
    }
    if (!mod.id) {
      return "";
    }
    if (mod.game === "vintagestory") {
      return "https://mods.vintagestory.at/show/mod/" + encodeURIComponent(mod.id);
    }
    return "https://modrinth.com/mod/" + encodeURIComponent(mod.id);
  }

  function getModLinkLabel(mod, shortLabel) {
    if (mod.game === "vintagestory") {
      return shortLabel ? "[VS Mod DB]" : "[VS Mod DB Page]";
    }
    return shortLabel ? "[Modrinth]" : "[Modrinth Page]";
  }

  function norm(str) {
    return String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function tokens(str) {
    var parts = String(str || "").toLowerCase().split(/[^a-z0-9]+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].length > 0) {
        out.push(parts[i]);
      }
    }
    return out;
  }

  function sortLetters(str) {
    var cleaned = norm(str);
    var chars = [];
    for (var i = 0; i < cleaned.length; i++) {
      chars.push(cleaned.charAt(i));
    }
    chars.sort();
    return chars.join("");
  }

  function charOverlapScore(query, target) {
    var qSorted = sortLetters(query);
    var tSorted = sortLetters(target);
    if (!qSorted || !tSorted) return 0;

    var i = 0;
    var j = 0;
    var matches = 0;

    while (i < qSorted.length && j < tSorted.length) {
      if (qSorted.charAt(i) === tSorted.charAt(j)) {
        matches++;
        i++;
        j++;
      } else if (qSorted.charAt(i) < tSorted.charAt(j)) {
        i++;
      } else {
        j++;
      }
    }

    return matches / qSorted.length;
  }

  function levenshtein(a, b) {
    a = String(a || "").toLowerCase();
    b = String(b || "").toLowerCase();
    var m = a.length;
    var n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;

    var prev = [];
    var curr = [];
    var i, j, cost;

    for (j = 0; j <= n; j++) {
      prev[j] = j;
    }
    for (i = 1; i <= m; i++) {
      curr[0] = i;
      for (j = 1; j <= n; j++) {
        cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        var del = prev[j] + 1;
        var ins = curr[j - 1] + 1;
        var sub = prev[j - 1] + cost;
        var minVal = del < ins ? del : ins;
        if (sub < minVal) minVal = sub;
        curr[j] = minVal;
      }
      for (j = 0; j <= n; j++) {
        prev[j] = curr[j];
      }
    }
    return prev[n];
  }

  function similarityScore(query, mod) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return 0;

    var nq = norm(q);
    var nameLower = String(mod.name || "").toLowerCase();
    var idLower = String(mod.id || "").toLowerCase();
    var nName = norm(mod.name);
    var nId = norm(mod.id);

    if (nameLower.indexOf(q) !== -1 || idLower.indexOf(q) !== -1 || (nq && (nName.indexOf(nq) !== -1 || nId.indexOf(nq) !== -1))) {
      return 0.88;
    }

    var qToks = tokens(q);
    var mToks = tokens(mod.name + " " + mod.id);
    var tokHits = 0;
    var i, j;
    for (i = 0; i < qToks.length; i++) {
      for (j = 0; j < mToks.length; j++) {
        if (mToks[j].indexOf(qToks[i]) === 0 || qToks[i].indexOf(mToks[j]) === 0) {
          tokHits++;
          break;
        }
      }
    }
    var tokRatio = qToks.length > 0 ? tokHits / qToks.length : 0;

    var dName = levenshtein(nq, nName);
    var maxLenName = Math.max(nq.length, nName.length, 1);
    var simName = 1 - (dName / maxLenName);

    var dId = levenshtein(nq, nId);
    var maxLenId = Math.max(nq.length, nId.length, 1);
    var simId = 1 - (dId / maxLenId);

    var best = simName > simId ? simName : simId;
    if (tokRatio > best) {
      best = tokRatio * 0.85;
    }
    return best;
  }

  function broadTypingScore(query, mod) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return 0;

    var baseScore = similarityScore(q, mod);
    var nameOverlap = charOverlapScore(q, mod.name);
    var idOverlap = charOverlapScore(q, mod.id);
    var bestOverlap = nameOverlap > idOverlap ? nameOverlap : idOverlap;

    var scrambledScore = bestOverlap * 0.82;
    var qSorted = sortLetters(q);
    if (qSorted && (qSorted === sortLetters(mod.name) || qSorted === sortLetters(mod.id))) {
      scrambledScore = 0.92;
    }

    return baseScore > scrambledScore ? baseScore : scrambledScore;
  }

  function populateVersionSelect(selectEl, list, preferredValue) {
    var i, opt;
    selectEl.innerHTML = "";
    for (i = 0; i < list.length; i++) {
      opt = document.createElement("option");
      opt.value = list[i];
      opt.textContent = list[i] === "ALL" ? "ALL (Any Version)" : list[i];
      selectEl.appendChild(opt);
    }
    if (preferredValue && list.indexOf(preferredValue) !== -1) {
      selectEl.value = preferredValue;
    } else if (list.length > 1) {
      selectEl.value = list[1];
    } else if (list.length > 0) {
      selectEl.value = list[0];
    }
  }

  function syncGameControls() {
    $("gameSelect").value = state.game;
    populateVersionSelect($("mcVersion"), MC_VERSIONS, state.mcVersion);
    state.mcVersion = $("mcVersion").value;
    $("mcLoader").value = state.mcLoader;

    populateVersionSelect($("vsVersion"), VS_VERSIONS, state.vsVersion);
    state.vsVersion = $("vsVersion").value;

    if (state.game === "minecraft") {
      $("mcControls").style.display = "inline";
      $("vsControls").style.display = "none";
    } else {
      $("mcControls").style.display = "none";
      $("vsControls").style.display = "inline";
    }
  }

  function addCustomVersionToCurrentGame(rawVer) {
    var cleaned = String(rawVer || "").replace(/^\s+|\s+$/g, "");
    if (!cleaned) return false;

    if (state.game === "minecraft") {
      if (MC_VERSIONS.indexOf(cleaned) === -1) {
        MC_VERSIONS.splice(1, 0, cleaned);
      }
      state.mcVersion = cleaned;
      populateVersionSelect($("mcVersion"), MC_VERSIONS, state.mcVersion);
    } else {
      if (VS_VERSIONS.indexOf(cleaned) === -1) {
        VS_VERSIONS.splice(1, 0, cleaned);
      }
      state.vsVersion = cleaned;
      populateVersionSelect($("vsVersion"), VS_VERSIONS, state.vsVersion);
    }

    renderPack();
    if ($("filterTargetToggle").checked) {
      runSearchNow();
    }
    return true;
  }

  function findLocalModById(id) {
    for (var i = 0; i < LOCAL_MODS.length; i++) {
      if (LOCAL_MODS[i].id === id) {
        return LOCAL_MODS[i];
      }
    }
    return null;
  }

  function copyObject(obj) {
    var out = {};
    if (!obj) return out;
    for (var k in obj) {
      if (obj.hasOwnProperty(k)) {
        out[k] = obj[k];
      }
    }
    return out;
  }

  function ensureInLocalCatalog(mod) {
    var existing = findLocalModById(mod.id);
    if (!existing) {
      LOCAL_MODS.push({
        id: mod.id,
        projectId: mod.projectId || "",
        name: mod.name,
        game: mod.game || "minecraft",
        versions: mod.versions && mod.versions.length ? mod.versions.slice() : ["ALL"],
        loaders: mod.loaders ? mod.loaders.slice() : [],
        generation: mod.generation || "",
        deps: mod.deps ? mod.deps.slice() : [],
        requiresGen: copyObject(mod.requiresGen),
        conflictsWith: mod.conflictsWith ? mod.conflictsWith.slice() : [],
        url: typeof mod.url === "string" ? mod.url : undefined,
        allVersionsLoaded: !!mod.allVersionsLoaded
      });
    } else if (mod.allVersionsLoaded && mod.versions && mod.versions.length) {
      existing.versions = mod.versions.slice();
      if (mod.loaders && mod.loaders.length) {
        existing.loaders = mod.loaders.slice();
      }
      existing.allVersionsLoaded = true;
    }
  }

  function findPackModIndex(id) {
    for (var i = 0; i < state.packMods.length; i++) {
      if (state.packMods[i].id === id) {
        return i;
      }
    }
    return -1;
  }

  function addModToPack(mod, isBase) {
    ensureInLocalCatalog(mod);
    var idx = findPackModIndex(mod.id);
    if (idx === -1) {
      var newEntry = {
        id: mod.id,
        projectId: mod.projectId || "",
        name: mod.name,
        game: mod.game || state.game,
        versions: mod.versions && mod.versions.length ? mod.versions.slice() : ["ALL"],
        loaders: mod.loaders ? mod.loaders.slice() : [],
        generation: mod.generation || "",
        deps: mod.deps ? mod.deps.slice() : [],
        requiresGen: copyObject(mod.requiresGen),
        conflictsWith: mod.conflictsWith ? mod.conflictsWith.slice() : [],
        url: typeof mod.url === "string" ? mod.url : undefined,
        allVersionsLoaded: !!mod.allVersionsLoaded,
        isBase: !!isBase
      };
      state.packMods.push(newEntry);
      idx = state.packMods.length - 1;
    } else if (isBase) {
      state.packMods[idx].isBase = true;
    }

    renderPack();

    if (state.packMods[idx].game === "minecraft" && !state.packMods[idx].allVersionsLoaded) {
      fetchAllModVersions(state.packMods[idx], function () {
        renderPack();
      });
    }
  }

  function removeModFromPack(id) {
    var next = [];
    for (var i = 0; i < state.packMods.length; i++) {
      if (state.packMods[i].id !== id) {
        next.push(state.packMods[i]);
      }
    }
    state.packMods = next;
    renderPack();
  }

  function xhrGet(url, callback) {
    var req;
    if (window.XMLHttpRequest) {
      req = new XMLHttpRequest();
    } else if (window.ActiveXObject) {
      try {
        req = new ActiveXObject("Msxml2.XMLHTTP");
      } catch (e1) {
        req = new ActiveXObject("Microsoft.XMLHTTP");
      }
    }
    if (!req) {
      callback("XMLHttpRequest unavailable", null, 0);
      return;
    }

    $("diagLine").textContent = "Last request: GET " + url;
    req.open("GET", url, true);
    req.timeout = 8000;

    req.onreadystatechange = function () {
      if (req.readyState === 4) {
        if (req.status >= 200 && req.status < 300) {
          try {
            var parsed = JSON.parse(req.responseText);
            callback(null, parsed, req.status);
          } catch (parseErr) {
            callback("Invalid JSON response", null, req.status);
          }
        } else {
          callback(req.statusText || "Network error", null, req.status);
        }
      }
    };

    req.ontimeout = function () {
      callback("Request timed out", null, 0);
    };

    req.onerror = function () {
      callback("Blocked or unreachable (network/CORS/environment)", null, req.status || 0);
    };

    try {
      req.send(null);
    } catch (sendErr) {
      callback("Send failed: " + sendErr.message, null, 0);
    }
  }

  function fetchAllModVersions(modObj, doneCallback) {
    var lookupId = modObj.projectId || modObj.id;
    if (!lookupId || modObj.game !== "minecraft") {
      if (doneCallback) doneCallback();
      return;
    }

    if (state.versionCache[lookupId]) {
      modObj.versions = state.versionCache[lookupId].versions.slice();
      if (state.versionCache[lookupId].loaders.length) {
        modObj.loaders = state.versionCache[lookupId].loaders.slice();
      }
      modObj.allVersionsLoaded = true;
      ensureInLocalCatalog(modObj);
      if (doneCallback) doneCallback();
      return;
    }

    var url = "https://api.modrinth.com/v2/project/" + encodeURIComponent(lookupId) + "/version";
    xhrGet(url, function (err, versionsList) {
      if (!err && versionsList && versionsList.length) {
        var verSet = {};
        var loaderSet = {};
        var allVers = [];
        var allLoaders = [];
        var i, j, gv, ld;

        for (i = 0; i < versionsList.length; i++) {
          var vItem = versionsList[i];
          if (vItem.game_versions) {
            for (j = 0; j < vItem.game_versions.length; j++) {
              gv = vItem.game_versions[j];
              if (!verSet[gv]) {
                verSet[gv] = true;
                allVers.push(gv);
              }
            }
          }
          if (vItem.loaders) {
            for (j = 0; j < vItem.loaders.length; j++) {
              ld = vItem.loaders[j];
              if (!loaderSet[ld]) {
                loaderSet[ld] = true;
                allLoaders.push(ld);
              }
            }
          }
        }

        if (allVers.length > 0) {
          state.versionCache[lookupId] = {
            versions: allVers,
            loaders: allLoaders
          };
          modObj.versions = allVers.slice();
          if (allLoaders.length > 0) {
            modObj.loaders = allLoaders.slice();
          }
          modObj.allVersionsLoaded = true;
          ensureInLocalCatalog(modObj);
        }
      }
      if (doneCallback) doneCallback();
    });
  }

  function syncLatestGameVersions() {
    $("packStatus").textContent = "Syncing latest game versions from Modrinth...";
    xhrGet("https://api.modrinth.com/v2/tag/game_version", function (err, list) {
      if (err || !list || !list.length) {
        $("packStatus").textContent = "Could not sync latest game versions (" + (err || "no data") + "). Using built-in latest & all-version list.";
        return;
      }

      var merged = ["ALL"];
      var seen = { "ALL": true };
      var i, vStr;
      for (i = 0; i < list.length; i++) {
        var entry = list[i];
        if (entry && entry.version_type === "release" && entry.version) {
          vStr = String(entry.version);
          if (!seen[vStr]) {
            seen[vStr] = true;
            merged.push(vStr);
          }
        }
      }

      for (i = 0; i < MC_VERSIONS.length; i++) {
        vStr = MC_VERSIONS[i];
        if (!seen[vStr]) {
          seen[vStr] = true;
          merged.push(vStr);
        }
      }

      MC_VERSIONS = merged;
      if (state.game === "minecraft") {
        populateVersionSelect($("mcVersion"), MC_VERSIONS, state.mcVersion);
        state.mcVersion = $("mcVersion").value;
      }
      renderPack();
      $("packStatus").textContent = "Synced " + (MC_VERSIONS.length - 1) + " Minecraft release versions (plus ALL).";
    });
  }

  function renderBasePackUI() {
    var select = $("basePackSelect");
    var badge = $("baseBadge");
    var status = $("packStatus");
    var currentVal = select.value;

    select.innerHTML = "";
    var optNone = document.createElement("option");
    optNone.value = "";
    optNone.textContent = "-- None (Custom / Unset) --";
    select.appendChild(optNone);

    var activePack = null;
    var countForGame = 0;
    for (var i = 0; i < BASE_PACKS.length; i++) {
      var p = BASE_PACKS[i];
      if (p.game === state.game) {
        countForGame++;
        var opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.name + " (" + p.version + ", " + p.loader + ")";
        select.appendChild(opt);
        if (state.basePackId === p.id) {
          activePack = p;
        }
      }
    }

    if (activePack) {
      select.value = activePack.id;
      badge.className = "badge b-base";
      badge.textContent = "Base Modpack: " + activePack.name;
      status.textContent = "Active base: " + activePack.name + " (" + activePack.mods.length + " base mods). Extra mods you add stay preserved.";
    } else {
      state.basePackId = null;
      select.value = currentVal === "" ? "" : "";
      badge.className = "badge b-none";
      badge.textContent = "Base Modpack: None";
      status.textContent = "Base Modpack: None (" + countForGame + " known base pack(s) for " + state.game + ").";
    }
  }

  function applySelectedBasePack() {
    var packId = $("basePackSelect").value;
    if (!packId) {
      clearBasePack(false);
      return;
    }
    var pack = null;
    for (var i = 0; i < BASE_PACKS.length; i++) {
      if (BASE_PACKS[i].id === packId) {
        pack = BASE_PACKS[i];
        break;
      }
    }
    if (!pack) return;

    var kept = [];
    for (var j = 0; j < state.packMods.length; j++) {
      if (!state.packMods[j].isBase) {
        kept.push(state.packMods[j]);
      }
    }
    state.packMods = kept;

    state.game = pack.game;
    if (pack.game === "minecraft") {
      state.mcVersion = pack.version;
      state.mcLoader = pack.loader;
    } else {
      state.vsVersion = pack.version;
    }
    state.basePackId = pack.id;

    syncGameControls();
    for (var k = 0; k < pack.mods.length; k++) {
      var m = findLocalModById(pack.mods[k]);
      if (m) {
        addModToPack(m, true);
      }
    }
    renderBasePackUI();
    renderPack();
    runSearchNow();
  }

  function clearBasePack(keepSelection) {
    var kept = [];
    for (var i = 0; i < state.packMods.length; i++) {
      if (!state.packMods[i].isBase) {
        kept.push(state.packMods[i]);
      }
    }
    state.packMods = kept;
    state.basePackId = null;
    if (!keepSelection) {
      $("basePackSelect").value = "";
    }
    renderBasePackUI();
    renderPack();
  }

  function scanForMoreModpacks() {
    var addedLocal = 0;
    var i, j, exists;
    if (!state.extraScanned) {
      for (i = 0; i < EXTRA_PACKS.length; i++) {
        exists = false;
        for (j = 0; j < BASE_PACKS.length; j++) {
          if (BASE_PACKS[j].id === EXTRA_PACKS[i].id) {
            exists = true;
            break;
          }
        }
        if (!exists) {
          BASE_PACKS.push(EXTRA_PACKS[i]);
          addedLocal++;
        }
      }
      state.extraScanned = true;
    }

    renderBasePackUI();
    $("packStatus").textContent = "Local scan added " + addedLocal + " pack(s). Checking Modrinth for extra modpacks...";

    if (state.game !== "minecraft" || !$("onlineToggle").checked) {
      $("packStatus").textContent = "Local scan complete (" + addedLocal + " added). Modrinth pack scan is for Minecraft when online search is enabled.";
      return;
    }

    var url = "https://api.modrinth.com/v2/search?query=fabric&facets=" + encodeURIComponent('[["project_type:modpack"]]') + "&limit=5";
    xhrGet(url, function (err, data, statusCode) {
      if (err || !data || !data.hits) {
        $("packStatus").textContent = "Local scan added " + addedLocal + " pack(s). Online pack scan failed (" + (err || ("HTTP " + statusCode)) + ").";
        return;
      }
      var addedOnline = 0;
      for (var h = 0; h < data.hits.length; h++) {
        var hit = data.hits[h];
        var pid = "mrpack-" + (hit.slug || hit.project_id);
        var already = false;
        for (var b = 0; b < BASE_PACKS.length; b++) {
          if (BASE_PACKS[b].id === pid) {
            already = true;
            break;
          }
        }
        if (!already) {
          BASE_PACKS.push({
            id: pid,
            name: (hit.title || hit.slug) + " [Modrinth Pack]",
            game: "minecraft",
            version: state.mcVersion,
            loader: state.mcLoader,
            mods: []
          });
          addedOnline++;
        }
      }
      renderBasePackUI();
      $("packStatus").textContent = "Scan complete: +" + addedLocal + " local pack(s), +" + addedOnline + " Modrinth pack entry/entries added.";
    });
  }

  function matchesTargetFilter(mod) {
    if (!$("filterTargetToggle").checked) return true;
    var ver = getTargetVersion();
    var loader = getTargetLoader();
    var verOk = ver === "ALL" || !mod.versions || mod.versions.length === 0 || mod.versions.indexOf("ALL") !== -1 || mod.versions.indexOf(ver) !== -1;
    var loaderOk = loader === "ALL" || !mod.loaders || mod.loaders.length === 0 || mod.loaders.indexOf("ALL") !== -1 || mod.loaders.indexOf(loader) !== -1;
    return verOk && loaderOk;
  }

  function computeLocalAndSimilar(query) {
    var q = String(query || "").trim().toLowerCase();
    var localMatches = [];
    var candidates = [];
    var i;

    for (i = 0; i < LOCAL_MODS.length; i++) {
      var m = LOCAL_MODS[i];
      if (m.game !== state.game) continue;
      candidates.push(m);

      var hit = !q ||
        m.name.toLowerCase().indexOf(q) !== -1 ||
        m.id.toLowerCase().indexOf(q) !== -1 ||
        norm(m.name).indexOf(norm(q)) !== -1;

      if (hit && matchesTargetFilter(m)) {
        localMatches.push(m);
      }
    }

    for (i = 0; i < state.onlineResults.length; i++) {
      candidates.push(state.onlineResults[i]);
    }

    var scored = [];
    var minThreshold = q.length >= 3 ? 0.28 : 0.35;
    if (q.length > 0) {
      for (i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        var score = broadTypingScore(q, c);
        if (score >= minThreshold) {
          scored.push({ mod: c, score: score });
        }
      }
      scored.sort(function (a, b) {
        return b.score - a.score;
      });
    }

    var simList = [];
    var seenIds = {};
    for (i = 0; i < scored.length && simList.length < 10; i++) {
      var item = scored[i];
      if (!seenIds[item.mod.id]) {
        seenIds[item.mod.id] = true;
        simList.push({
          id: item.mod.id,
          projectId: item.mod.projectId || "",
          name: item.mod.name,
          game: item.mod.game,
          versions: item.mod.versions,
          loaders: item.mod.loaders,
          generation: item.mod.generation,
          deps: item.mod.deps,
          requiresGen: copyObject(item.mod.requiresGen),
          conflictsWith: item.mod.conflictsWith ? item.mod.conflictsWith.slice() : [],
          url: item.mod.url,
          allVersionsLoaded: !!item.mod.allVersionsLoaded,
          pct: Math.round(item.score * 100)
        });
      }
    }

    state.localResults = localMatches;
    state.similarResults = simList;
    renderSearchLists();
  }

  function runSearchNow() {
    var q = String($("searchInput").value || "").trim();
    var useOnline = $("onlineToggle").checked && state.game === "minecraft";
    var useLocal = $("localFallbackToggle").checked || !useOnline;

    if (!useLocal) {
      state.localResults = [];
    }

    if (!useOnline) {
      state.onlineResults = [];
      computeLocalAndSimilar(q);
      $("searchStatus").textContent = "Showing local/offline catalog for " + state.game + (q ? (' ("' + q + '")') : "") + ".";
      return;
    }

    $("searchStatus").textContent = "Querying Modrinth API...";
    var facets = [];
    facets.push(["project_type:mod"]);
    if ($("filterTargetToggle").checked) {
      if (state.mcVersion && state.mcVersion !== "ALL") {
        facets.push(["versions:" + state.mcVersion]);
      }
      if (state.mcLoader && state.mcLoader !== "ALL") {
        facets.push(["categories:" + state.mcLoader]);
      }
    }

    var url = "https://api.modrinth.com/v2/search?query=" + encodeURIComponent(q || "fabric") + "&facets=" + encodeURIComponent(JSON.stringify(facets)) + "&limit=12";

    xhrGet(url, function (err, data, statusCode) {
      if (err || !data || !data.hits) {
        state.onlineResults = [];
        computeLocalAndSimilar(q);
        $("searchStatus").textContent = "Online search failed (" + (err || ("HTTP " + statusCode)) + "). Showing local matches if enabled.";
        return;
      }

      var mapped = [];
      for (var i = 0; i < data.hits.length; i++) {
        var hit = data.hits[i];
        var slug = hit.slug || hit.project_id;
        var modObj = {
          id: slug,
          projectId: hit.project_id || "",
          name: hit.title || slug || "Unknown Mod",
          game: "minecraft",
          versions: hit.versions || ["ALL"],
          loaders: hit.categories || [],
          generation: "",
          deps: [],
          requiresGen: {},
          conflictsWith: [],
          url: "https://modrinth.com/mod/" + encodeURIComponent(slug),
          allVersionsLoaded: false
        };
        if (matchesTargetFilter(modObj)) {
          mapped.push(modObj);
        }
      }

      state.onlineResults = mapped;
      computeLocalAndSimilar(q);
      $("searchStatus").textContent = "Modrinth returned " + mapped.length + " result(s)" + (q ? (' for "' + q + '"') : "") + ". Adding a mod loads its full version history.";
    });
  }

  function renderModRow(mod, container, extraBadge) {
    var box = document.createElement("div");
    box.className = "item-box";

    var head = document.createElement("div");
    head.className = "item-head";

    var left = document.createElement("div");
    var title = document.createElement("strong");
    title.textContent = mod.name + (extraBadge ? (" " + extraBadge) : "");
    left.appendChild(title);

    if (mod.generation) {
      var genBadge = document.createElement("span");
      genBadge.className = "badge b-gen";
      genBadge.textContent = "Gen: " + mod.generation;
      left.appendChild(genBadge);
    }

    var linkUrl = getModPageUrl(mod);
    if (linkUrl) {
      var link = document.createElement("a");
      link.className = "mod-link";
      link.href = linkUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = getModLinkLabel(mod, false);
      left.appendChild(link);
    }

    head.appendChild(left);

    var addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.textContent = findPackModIndex(mod.id) !== -1 ? "In Pack" : "+ Add";
    (function (currentMod) {
      addBtn.onclick = function () {
        addModToPack(currentMod, false);
        renderSearchLists();
      };
    })(mod);
    head.appendChild(addBtn);

    var meta = document.createElement("div");
    meta.className = "muted";
    var vText = (mod.versions && mod.versions.length) ? (mod.versions.indexOf("ALL") !== -1 ? "ALL / full history on add" : mod.versions.slice(0, 6).join(", ")) : "ALL";
    var lText = (mod.loaders && mod.loaders.length) ? mod.loaders.slice(0, 4).join(", ") : "ALL";
    meta.textContent = "ID: " + mod.id + " | Ver: " + vText + " | Loader: " + lText;

    box.appendChild(head);
    box.appendChild(meta);
    container.appendChild(box);
  }

  function renderSearchLists() {
    var searchBox = $("searchResults");
    var simBox = $("similarResults");
    searchBox.innerHTML = "";
    simBox.innerHTML = "";

    var combined = [];
    var seen = {};
    var i;

    if ($("localFallbackToggle").checked || state.game !== "minecraft" || !$("onlineToggle").checked) {
      for (i = 0; i < state.localResults.length; i++) {
        var lm = state.localResults[i];
        if (!seen[lm.id]) {
          seen[lm.id] = true;
          combined.push({ mod: lm, tag: "[Local]" });
        }
      }
    }

    for (i = 0; i < state.onlineResults.length; i++) {
      var om = state.onlineResults[i];
      if (!seen[om.id]) {
        seen[om.id] = true;
        combined.push({ mod: om, tag: "[Modrinth]" });
      }
    }

    if (combined.length === 0) {
      searchBox.innerHTML = '<div class="muted">No direct matches found. Check Similar Spelling Matches below.</div>';
    } else {
      for (i = 0; i < combined.length; i++) {
        renderModRow(combined[i].mod, searchBox, combined[i].tag);
      }
    }

    if (state.similarResults.length === 0) {
      simBox.innerHTML = '<div class="muted">Type a mod name above to see fuzzy/scrambled spelling suggestions.</div>';
    } else {
      for (i = 0; i < state.similarResults.length; i++) {
        var s = state.similarResults[i];
        renderModRow(s, simBox, "(" + s.pct + "% match)");
      }
    }
  }

  function checkModIssues(mod) {
    var issues = [];
    var targetVer = getTargetVersion();
    var targetLoader = getTargetLoader();
    var i, depId, packIdx, depMatch, conflictId, other;

    if (mod.game && mod.game !== state.game) {
      issues.push("Game mismatch (" + mod.game + " vs " + state.game + ")");
    }
    if (
      targetVer !== "ALL" &&
      mod.versions &&
      mod.versions.length > 0 &&
      mod.versions.indexOf("ALL") === -1 &&
      mod.versions.indexOf(targetVer) === -1
    ) {
      issues.push("Version mismatch (supports " + mod.versions.slice(0, 5).join(", ") + "; target is " + targetVer + ")");
    }
    if (
      targetLoader !== "ALL" &&
      mod.loaders &&
      mod.loaders.length > 0 &&
      mod.loaders.indexOf("ALL") === -1 &&
      mod.loaders.indexOf(targetLoader) === -1
    ) {
      issues.push("Loader mismatch (supports " + mod.loaders.slice(0, 4).join(", ") + "; target is " + targetLoader + ")");
    }

    var missingDeps = [];
    if (mod.deps && mod.deps.length > 0) {
      for (i = 0; i < mod.deps.length; i++) {
        depId = mod.deps[i];
        packIdx = findPackModIndex(depId);
        if (packIdx === -1) {
          missingDeps.push(depId);
          issues.push("Missing dependency: " + depId);
        } else if (mod.requiresGen && mod.requiresGen[depId]) {
          depMatch = state.packMods[packIdx];
          if (depMatch.generation && depMatch.generation !== mod.requiresGen[depId]) {
            issues.push(
              "Generation mismatch: " + mod.name + " expects " + depId +
              " [" + mod.requiresGen[depId] + "], found [" + depMatch.generation + "]"
            );
          }
        }
      }
    }

    if (mod.conflictsWith && mod.conflictsWith.length > 0) {
      for (i = 0; i < mod.conflictsWith.length; i++) {
        conflictId = mod.conflictsWith[i];
        if (findPackModIndex(conflictId) !== -1) {
          other = findLocalModById(conflictId);
          issues.push("Incompatible with " + (other ? other.name : conflictId) + " in active pack");
        }
      }
    }

    return { issues: issues, missingDeps: missingDeps };
  }

  function renderPack() {
    var listEl = $("packList");
    var summaryEl = $("summaryBar");
    listEl.innerHTML = "";

    var totalIssues = 0;
    var i, j;

    for (i = 0; i < state.packMods.length; i++) {
      var mod = state.packMods[i];
      var res = checkModIssues(mod);
      totalIssues += res.issues.length;

      var box = document.createElement("div");
      box.className = "item-box";

      var head = document.createElement("div");
      head.className = "item-head";

      var left = document.createElement("div");
      var strong = document.createElement("strong");
      strong.textContent = mod.name + " ";
      left.appendChild(strong);

      var statusBadge = document.createElement("span");
      if (res.issues.length === 0) {
        statusBadge.className = "badge b-ok";
        statusBadge.textContent = "OK";
      } else {
        statusBadge.className = "badge b-err";
        statusBadge.textContent = res.issues.length + " Issue(s)";
      }
      left.appendChild(statusBadge);

      if (mod.generation) {
        var genBadge = document.createElement("span");
        genBadge.className = "badge b-gen";
        genBadge.textContent = "Gen: " + mod.generation;
        left.appendChild(genBadge);
      }

      if (mod.isBase) {
        var baseTag = document.createElement("span");
        baseTag.className = "badge b-base";
        baseTag.style.marginLeft = "4px";
        baseTag.textContent = "Base";
        left.appendChild(baseTag);
      }

      var linkUrl = getModPageUrl(mod);
      if (linkUrl) {
        var link = document.createElement("a");
        link.className = "mod-link";
        link.href = linkUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = getModLinkLabel(mod, true);
        left.appendChild(link);
      }

      var rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.textContent = "Remove";
      (function (modId) {
        rmBtn.onclick = function () {
          removeModFromPack(modId);
        };
      })(mod.id);

      head.appendChild(left);
      head.appendChild(rmBtn);
      box.appendChild(head);

      var verInfo = document.createElement("div");
      verInfo.className = "muted";
      var vDisplay = (mod.versions && mod.versions.length)
        ? (mod.versions.indexOf("ALL") !== -1 ? "ALL versions" : mod.versions.length + " supported version(s): " + mod.versions.slice(0, 6).join(", "))
        : "ALL versions";
      verInfo.textContent = vDisplay;
      box.appendChild(verInfo);

      for (j = 0; j < res.issues.length; j++) {
        var errDiv = document.createElement("div");
        errDiv.className = "err-line";
        errDiv.textContent = "- " + res.issues[j];
        box.appendChild(errDiv);
      }

      for (j = 0; j < res.missingDeps.length; j++) {
        var depId = res.missingDeps[j];
        var depCatalog = findLocalModById(depId);
        if (depCatalog) {
          var fixBtn = document.createElement("button");
          fixBtn.type = "button";
          fixBtn.style.marginTop = "5px";
          fixBtn.textContent = "Quick-Add Dependency: " + depCatalog.name;
          (function (depObj) {
            fixBtn.onclick = function () {
              addModToPack(depObj, false);
            };
          })(depCatalog);
          box.appendChild(fixBtn);
        }
      }

      listEl.appendChild(box);
    }

    if (state.packMods.length === 0) {
      listEl.innerHTML = '<div class="muted">No mods in active pack yet. Load a base pack or add mods on the left.</div>';
    }

    summaryEl.textContent = state.packMods.length + " mod(s) | Target: " + state.game + " " + getTargetVersion() + " (" + getTargetLoader() + ") | Issues: " + totalIssues;
  }

  function runSelfTest() {
    var passed = 0;
    var failed = 0;

    var miniMod = findLocalModById("minihud");
    var sodMod = findLocalModById("sodium");
    if (miniMod && broadTypingScore("mniihud", miniMod) >= 0.8 && sodMod && broadTypingScore("soduim", sodMod) >= 0.8) {
      passed++;
    } else {
      failed++;
    }

    var mcUrl = getModPageUrl({ id: "sodium", game: "minecraft" });
    var vsUrl = getModPageUrl({ id: "carryon-vs", game: "vintagestory" });
    if (mcUrl.indexOf("modrinth.com/mod/sodium") !== -1 && vsUrl.indexOf("mods.vintagestory.at") !== -1) {
      passed++;
    } else {
      failed++;
    }

    var savedPack = state.packMods.slice();
    state.packMods = [
      findLocalModById("fabric-api"),
      findLocalModById("sodium"),
      findLocalModById("optifine-stub")
    ];
    var conflictRes = checkModIssues(findLocalModById("optifine-stub"));
    if (conflictRes.issues.length > 0) {
      passed++;
    } else {
      failed++;
    }
    state.packMods = savedPack;
    renderPack();

    $("packStatus").textContent = "Self-test complete: " + passed + " passed, " + failed + " failed (scrambled typing, Modrinth + VS Mod DB URLs, and conflict rules).";
  }

  function showExportText(text) {
    $("exportBoxWrap").style.display = "block";
    $("exportArea").value = text;
    try {
      $("exportArea").select();
      document.execCommand("copy");
    } catch (e) {
      // Manual copy fallback remains visible in textarea
    }
  }

  function parseCsvList(raw, lower) {
    var parts = String(raw || "").split(",");
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var v = parts[i].replace(/^\s+|\s+$/g, "");
      if (lower) v = v.toLowerCase();
      if (v) out.push(v);
    }
    return out;
  }

  function bindEvents() {
    $("gameSelect").onchange = function () {
      state.game = $("gameSelect").value;
      state.basePackId = null;
      syncGameControls();
      renderBasePackUI();
      renderPack();
      runSearchNow();
    };

    $("mcVersion").onchange = function () {
      state.mcVersion = $("mcVersion").value;
      renderPack();
      if ($("filterTargetToggle").checked) runSearchNow();
    };

    $("mcLoader").onchange = function () {
      state.mcLoader = $("mcLoader").value;
      renderPack();
      if ($("filterTargetToggle").checked) runSearchNow();
    };

    $("vsVersion").onchange = function () {
      state.vsVersion = $("vsVersion").value;
      renderPack();
      if ($("filterTargetToggle").checked) runSearchNow();
    };

    $("addVerBtn").onclick = function () {
      var v = $("customVerInput").value;
      if (addCustomVersionToCurrentGame(v)) {
        $("customVerInput").value = "";
        $("packStatus").textContent = "Added and selected custom version: " + getTargetVersion();
      }
    };

    $("syncGameVersionsBtn").onclick = syncLatestGameVersions;
    $("runSelfTestBtn").onclick = runSelfTest;

    $("refreshAllVersionsBtn").onclick = function () {
      var pending = 0;
      var i;
      for (i = 0; i < state.packMods.length; i++) {
        if (state.packMods[i].game === "minecraft") {
          pending++;
          state.packMods[i].allVersionsLoaded = false;
          fetchAllModVersions(state.packMods[i], function () {
            pending--;
            if (pending <= 0) {
              renderPack();
            }
          });
        }
      }
      if (pending === 0) {
        renderPack();
      }
    };

    $("applyBaseBtn").onclick = applySelectedBasePack;
    $("clearBaseBtn").onclick = function () {
      clearBasePack(true);
    };
    $("scanPacksBtn").onclick = scanForMoreModpacks;

    $("searchInput").onkeyup = function () {
      if (state.debounceTimer) {
        clearTimeout(state.debounceTimer);
      }
      state.debounceTimer = setTimeout(function () {
        runSearchNow();
      }, 250);
    };

    $("searchBtn").onclick = runSearchNow;

    $("clearSearchBtn").onclick = function () {
      $("searchInput").value = "";
      state.onlineResults = [];
      computeLocalAndSimilar("");
      $("searchStatus").textContent = "Search cleared.";
    };

    $("onlineToggle").onchange = runSearchNow;
    $("localFallbackToggle").onchange = function () {
      computeLocalAndSimilar($("searchInput").value);
    };
    $("filterTargetToggle").onchange = function () {
      renderPack();
      runSearchNow();
    };

    $("addCustomBtn").onclick = function () {
      var rawId = String($("customId").value || "").trim().toLowerCase();
      var rawName = String($("customName").value || "").trim();
      var id = rawId || rawName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      var name = rawName || id;
      if (!id) return;

      var parsedVers = parseCsvList($("customVer").value, false);
      if (parsedVers.length === 0) parsedVers = ["ALL"];

      addModToPack({
        id: id,
        name: name,
        game: state.game,
        versions: parsedVers,
        loaders: parseCsvList($("customLoaders").value, true),
        generation: String($("customGen").value || "").trim(),
        deps: parseCsvList($("customDeps").value, true),
        requiresGen: {},
        conflictsWith: parseCsvList($("customConflicts").value, true),
        allVersionsLoaded: true
      }, false);

      $("customId").value = "";
      $("customName").value = "";
      $("customVer").value = "";
      $("customLoaders").value = "";
      $("customGen").value = "";
      $("customDeps").value = "";
      $("customConflicts").value = "";
    };

    $("copyListBtn").onclick = function () {
      var lines = [
        "Game: " + state.game,
        "Target Version: " + getTargetVersion(),
        "Target Loader: " + getTargetLoader(),
        "Base Modpack: " + (state.basePackId || "None"),
        "Mods:"
      ];
      for (var i = 0; i < state.packMods.length; i++) {
        lines.push("- " + state.packMods[i].name + " (" + state.packMods[i].id + ")");
      }
      showExportText(lines.join("\n"));
    };

    $("exportJsonBtn").onclick = function () {
      var payload = {
        game: state.game,
        targetVersion: getTargetVersion(),
        targetLoader: getTargetLoader(),
        baseModpackId: state.basePackId,
        mods: state.packMods
      };
      showExportText(JSON.stringify(payload, null, 2));
    };

    $("clearAllBtn").onclick = function () {
      state.packMods = [];
      state.basePackId = null;
      $("basePackSelect").value = "";
      renderBasePackUI();
      renderPack();
    };
  }

  syncGameControls();
  bindEvents();
  renderBasePackUI();
  computeLocalAndSimilar("");
  renderPack();
})();
