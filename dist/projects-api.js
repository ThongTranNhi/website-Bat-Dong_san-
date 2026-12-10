/*
 * Lấy dự án trang chủ từ API (GET /projects) và đưa vào đúng chỗ website đang dùng:
 *   - PROPERTIES_DB của app.js (cửa sổ chi tiết dự án) — cập nhật tại chỗ từng mục;
 *   - các thẻ "Dự án F1" (.project-card) — chỉ sửa chữ/ảnh khác với API, không đổi bố cục.
 * Trang hiện dữ liệu tĩnh ngay; API lỗi, chậm hoặc rỗng thì giữ nguyên dữ liệu tĩnh.
 *
 * app.js gọi window.AsteriaProjectsApi.attach(PROPERTIES_DB) ngay sau khi khai báo dữ liệu.
 */
(function () {
  var TIMEOUT_MS = 4000;
  var PRICE_UNIT = 1e9; // giá dự án trên website tính bằng tỷ
  var DEVELOPER_PREFIX = 'CĐT: ';

  function apiBase() {
    if (window.ASTERIA_API_BASE) return window.ASTERIA_API_BASE;
    var host = window.location && window.location.hostname;
    return host === '127.0.0.1' || host === 'localhost'
      ? 'http://127.0.0.1:4000/api/v1'
      : '/api/v1';
  }

  /** Dự án từ API → mục PROPERTIES_DB đúng định dạng app.js đang dùng. */
  function toProperty(project) {
    var advisor = project.advisor || { name: '', phone: '', avatarUrl: '' };
    return {
      id: project.slug,
      title: project.title,
      developer: DEVELOPER_PREFIX + project.developerName,
      address: project.address,
      exactAddress: project.exactAddress,
      mapQuery: project.mapQuery,
      price: project.price.text,
      priceNum: project.price.fromAmount / PRICE_UNIT,
      priceSqm: project.price.perSqmText,
      status: project.salesStatus,
      promo: project.promo,
      policy: project.policy,
      area: project.areaText,
      rooms: project.roomsText,
      view: project.viewText,
      door: project.doorText,
      legal: project.legalText,
      furnish: project.furnishText,
      floor: project.floorText,
      fee: project.feeText,
      desc: project.description.slice(),
      amenities: project.amenities.slice(),
      advisor: { name: advisor.name, phone: advisor.phone, avatar: advisor.avatarUrl || '' },
      floorplan: project.floorplanUrl,
      photos: project.photoUrls.slice()
    };
  }

  /** Nội dung một thẻ "Dự án F1" dựng từ API (null nếu dự án không có thẻ). */
  function toCard(project) {
    if (!project.card) return null;
    return {
      id: project.slug,
      imageUrl: project.card.imageUrl,
      imageAlt: project.title,
      badges: project.card.badges.map(function (b) { return { kind: b.kind, label: b.label }; }),
      photoCount: project.card.photoCount,
      developer: DEVELOPER_PREFIX + project.developerName,
      title: project.title,
      location: project.address,
      specs: project.card.specs.slice(),
      price: project.price.text,
      pricePerSqm: project.price.perSqmText,
      policyTag: project.promo
    };
  }

  function setText(el, value) {
    if (el && value != null && el.textContent !== String(value)) el.textContent = value;
  }

  function setAttr(el, name, value) {
    if (el && value != null && el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  /** Sửa tại chỗ một thẻ cho khớp API; phần giống hệt thì không động tới (không nháy). */
  function applyCard(cardEl, card) {
    var img = cardEl.querySelector('.prop-card-media img');
    setAttr(img, 'src', card.imageUrl);
    setAttr(img, 'alt', card.imageAlt);

    var badgeBox = cardEl.querySelector('.prop-badge-container');
    if (badgeBox) {
      var current = badgeBox.querySelectorAll('.prop-badge');
      var same = current.length === card.badges.length && card.badges.every(function (b, i) {
        return current[i].className === 'prop-badge badge-' + b.kind && current[i].textContent === b.label;
      });
      if (!same) {
        badgeBox.textContent = '';
        card.badges.forEach(function (b) {
          var span = document.createElement('span');
          span.className = 'prop-badge badge-' + b.kind;
          span.textContent = b.label;
          badgeBox.appendChild(span);
        });
      }
    }

    var count = cardEl.querySelector('.prop-photo-count');
    if (count && card.photoCount != null) {
      var last = count.lastChild;
      var wanted = ' ' + card.photoCount;
      if (last && last.nodeType === 3) {
        if (last.nodeValue.trim() !== String(card.photoCount)) last.nodeValue = wanted;
      } else {
        count.appendChild(document.createTextNode(wanted));
      }
    }

    setText(cardEl.querySelector('.prop-developer span'), card.developer);
    var title = cardEl.querySelector('.prop-title');
    setText(title, card.title);
    setAttr(title, 'title', card.title);
    setText(cardEl.querySelector('.prop-location span'), card.location);

    var specsRow = cardEl.querySelector('.prop-specs-row');
    if (specsRow) {
      var specEls = specsRow.querySelectorAll('span:not(.prop-dot)');
      var sameSpecs = specEls.length === card.specs.length && card.specs.every(function (s, i) {
        return specEls[i].textContent === s;
      });
      if (!sameSpecs) {
        specsRow.textContent = '';
        card.specs.forEach(function (s, i) {
          if (i > 0) {
            var dot = document.createElement('span');
            dot.className = 'prop-dot';
            dot.textContent = '·';
            specsRow.appendChild(dot);
          }
          var span = document.createElement('span');
          span.textContent = s;
          specsRow.appendChild(span);
        });
      }
    }

    setText(cardEl.querySelector('.price-val'), card.price);
    setText(cardEl.querySelector('.price-per-m2'), card.pricePerSqm);
    setText(cardEl.querySelector('.prop-policy-tag'), card.policyTag);
  }

  function fetchProjects() {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, TIMEOUT_MS);
    return fetch(apiBase() + '/projects', {
      signal: controller && controller.signal,
      headers: { accept: 'application/json' }
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (body) {
        clearTimeout(timer);
        return body.projects || [];
      }, function (error) {
        clearTimeout(timer);
        throw error;
      });
  }

  /**
   * Nhận PROPERTIES_DB của app.js. Khi API trả về: cập nhật tại chỗ các mục là dự án (giữ nguyên
   * tham chiếu mà app.js đang giữ) và các thẻ dự án trên trang. Promise luôn resolve.
   */
  function attach(db) {
    if (typeof fetch !== 'function') return Promise.resolve('static');
    return fetchProjects()
      .then(function (projects) {
        if (!projects.length) return 'static';
        projects.forEach(function (project) {
          var fresh = toProperty(project);
          var entry = db[project.slug];
          if (entry) {
            Object.keys(fresh).forEach(function (key) { entry[key] = fresh[key]; });
          } else {
            db[project.slug] = fresh;
          }
          var card = toCard(project);
          if (!card || typeof document === 'undefined') return;
          var cardEl = document.querySelector('.project-card[data-prop-id="' + project.slug + '"]');
          if (cardEl) applyCard(cardEl, card);
        });
        return 'api';
      })
      .catch(function () { return 'static'; });
  }

  window.AsteriaProjectsApi = { toProperty: toProperty, toCard: toCard, attach: attach };
})();
