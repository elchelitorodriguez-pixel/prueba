// navbar scroll
var navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', function () {
    if (window.scrollY > 30) {
      navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.25)';
    } else {
      navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
    }
  });
}

// menu hamburguesa
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// abrir modal con info del lugar
function openModal(data) {
  var overlay = document.getElementById('modalOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'modalOverlay';
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
      '<div class="modal-box">' +
      '<div class="modal-emoji" id="mEmoji"></div>' +
      '<div class="modal-header">' +
      '<h2 class="modal-title" id="mTitle"></h2>' +
      '<button class="modal-close" onclick="closeModal()">✕</button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<div class="modal-tags" id="mTags"></div>' +
      '<p id="mDesc"></p>' +
      '<p id="mDesc2"></p>' +
      '<div class="modal-info" id="mInfo"></div>' +
      '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  }

  var mEmoji = document.getElementById('mEmoji');
  mEmoji.textContent = data.emoji || '';
  mEmoji.dataset.originalEmoji = data.emoji || '';

  document.getElementById('mTitle').textContent = data.name;
  document.getElementById('mDesc').textContent = data.desc;
  document.getElementById('mDesc2').textContent = data.desc2 || '';

  var tagsEl = document.getElementById('mTags');
  tagsEl.innerHTML = '';
  (data.tags || []).forEach(function (t) {
    tagsEl.innerHTML += '<span class="meta-tag highlight">' + t + '</span>';
  });

  document.getElementById('mInfo').innerHTML =
    '<div class="modal-info-item"><strong>Departamento</strong><span>' + (data.depto || '—') + '</span></div>' +
    '<div class="modal-info-item"><strong>Dificultad</strong><span>' + (data.dificultad || '—') + '</span></div>' +
    '<div class="modal-info-item"><strong>Mejor época</strong><span>' + (data.epoca || '—') + '</span></div>' +
    '<div class="modal-info-item"><strong>Actividades</strong><span>' + (data.actividades || '—') + '</span></div>';

  if (typeof applyEmojiImagePreference === 'function') {
    applyEmojiImagePreference();
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  var overlay = document.getElementById('modalOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

// mostrar tarjetas
function renderCards(items, containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML =
      '<div class="no-results" style="grid-column:1/-1">' +
      '<div class="nr-icon">🔍</div>' +
      '<h3>No se encontraron resultados</h3>' +
      '<p>Prueba con otra palabra.</p>' +
      '</div>';
    return;
  }

  items.forEach(function (item, i) {
    var card = document.createElement('div');
    card.className = 'dest-card anim-in';
    card.style.animationDelay = (i * 0.05) + 's';
    card.innerHTML =
      '<div class="dest-card-img" style="background:' + (item.bg || 'linear-gradient(135deg,#1a73e8,#0d47a1)') + '">' +
      '<div class="card-label">' + item.categoria + '</div>' +
      '<span>' + item.emoji + '</span>' +
      '</div>' +
      '<div class="dest-card-body">' +
      '<h3>' + item.name + '</h3>' +
      '<p>' + item.desc + '</p>' +
      '<div class="dest-card-meta">' +
      (item.tags || []).slice(0, 3).map(function (t) {
        return '<span class="meta-tag">' + t + '</span>';
      }).join('') +
      '</div>' +
      '</div>';
    card.addEventListener('click', function () { openModal(item); });
    container.appendChild(card);
  });

  if (typeof applyEmojiImagePreference === 'function') {
    applyEmojiImagePreference();
  }
}

// filtrar y buscar
function setupFilter(data, containerId, searchId, filterBtns) {
  var activeFilter = 'todos';
  var searchVal = '';

  function apply() {
    var filtered = data.slice();

    if (activeFilter !== 'todos') {
      filtered = filtered.filter(function (d) {
        return d.subcat === activeFilter;
      });
    }

    if (searchVal) {
      var q = searchVal.toLowerCase();
      filtered = filtered.filter(function (d) {
        return d.name.toLowerCase().indexOf(q) !== -1 ||
          d.desc.toLowerCase().indexOf(q) !== -1 ||
          (d.depto || '').toLowerCase().indexOf(q) !== -1 ||
          (d.tags || []).some(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
      });
    }

    renderCards(filtered, containerId);

    if (filterBtns) {
      filterBtns.forEach(function (btn) {
        if (btn.dataset.filter === activeFilter) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }
  }

  if (filterBtns) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.dataset.filter;
        apply();
      });
    });
  }

  var searchEl = document.getElementById(searchId);
  if (searchEl) {
    searchEl.addEventListener('input', function (e) {
      searchVal = e.target.value;
      apply();
    });
  }

  apply();
}

// === IMAGE LOOKUP DICTIONARY ===
var imageLookup = {
  // Categorías
  "Playas": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop&q=80",
  "Montañas": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&auto=format&fit=crop&q=80",
  "Montañas y Volcanes": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&auto=format&fit=crop&q=80",
  "Ciudades": "https://images.unsplash.com/photo-1583262639266-ac51e8913ce7?w=400&auto=format&fit=crop&q=80",
  "Naturaleza": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&auto=format&fit=crop&q=80",
  "Cultura": "https://images.unsplash.com/photo-1518638150341-f706e86654de?w=400&auto=format&fit=crop&q=80",
  "Cultura y Arte": "https://images.unsplash.com/photo-1518638150341-f706e86654de?w=400&auto=format&fit=crop&q=80",
  "Ver Todo": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop&q=80",
  "Buscar Todo": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop&q=80",

  // Destinos
  "El Tunco": "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&auto=format&fit=crop&q=80",
  "El Zonte": "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&auto=format&fit=crop&q=80",
  "La Costa del Sol": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
  "El Cuco": "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&auto=format&fit=crop&q=80",
  "Los Cóbanos": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80",
  "Playa Las Flores": "https://images.unsplash.com/photo-1470246973918-29a93221c455?w=600&auto=format&fit=crop&q=80",
  "Playa El Espino": "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&auto=format&fit=crop&q=80",
  "Playa Mizata": "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&auto=format&fit=crop&q=80",
  "Playa San Diego": "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=600&auto=format&fit=crop&q=80",
  "Puerto La Libertad": "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=600&auto=format&fit=crop&q=80",
  "Playa El Majahual": "https://images.unsplash.com/photo-1520116468816-95b69f847357?w=600&auto=format&fit=crop&q=80",
  "Playa Metalío": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&auto=format&fit=crop&q=80",

  "Volcán Santa Ana": "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600&auto=format&fit=crop&q=80",
  "Volcán Santa Ana (Ilamatepec)": "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600&auto=format&fit=crop&q=80",
  "Volcán de Izalco": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&auto=format&fit=crop&q=80",
  "Cerro Verde": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80",
  "Volcán Chinchontepec (San Vicente)": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80",
  "Parque Nacional El Imposible": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&auto=format&fit=crop&q=80",
  "El Imposible (Parque)": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&auto=format&fit=crop&q=80",
  "Volcán Chaparrastique (San Miguel)": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?w=600&auto=format&fit=crop&q=80",
  "Cerro El Pital": "https://images.unsplash.com/photo-1486916856992-e4db22c8df33?w=600&auto=format&fit=crop&q=80",
  "La Palma": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=80",
  "La Palma y Los Planes de Renderos": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=80",
  "Volcán Tecapa y Laguna de Alegría": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&auto=format&fit=crop&q=80",
  "Laguna de Alegría": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&auto=format&fit=crop&q=80",
  "Bosque Montecristo": "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=600&auto=format&fit=crop&q=80",

  "San Salvador": "https://images.unsplash.com/photo-1583262639266-ac51e8913ce7?w=600&auto=format&fit=crop&q=80",
  "Santa Ana": "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=600&auto=format&fit=crop&q=80",
  "Suchitoto": "https://images.unsplash.com/photo-1605538032432-a9f0c8d9ba5e?w=600&auto=format&fit=crop&q=80",
  "Juayúa": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80",
  "Apaneca": "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80",
  "Concepción de Ataco": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80",
  "Ataco": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&auto=format&fit=crop&q=80",
  "San Miguel": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80",
  "Ahuachapán": "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=600&auto=format&fit=crop&q=80",

  "Lago de Coatepeque": "https://images.unsplash.com/photo-1528164344705-47542687000d?w=600&auto=format&fit=crop&q=80",
  "Lago de Ilopango": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600&auto=format&fit=crop&q=80",
  "Cascadas de Los Chorros": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?w=600&auto=format&fit=crop&q=80",
  "Los Chorros": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?w=600&auto=format&fit=crop&q=80",
  "Área Natural El Jocotal": "https://images.unsplash.com/photo-1484417894907-623942c8ea29?w=600&auto=format&fit=crop&q=80",
  "El Jocotal": "https://images.unsplash.com/photo-1484417894907-623942c8ea29?w=600&auto=format&fit=crop&q=80",
  "Reserva de Biósfera Apaneca-Ilamatepec": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&auto=format&fit=crop&q=80",
  "Bahía de Jiquilisco": "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=600&auto=format&fit=crop&q=80",
  "Laguna de Olomega": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&auto=format&fit=crop&q=80",
  "Cascadas de Tamanique": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&auto=format&fit=crop&q=80",

  "Joya de Cerén": "https://images.unsplash.com/photo-1518638150341-f706e86654de?w=600&auto=format&fit=crop&q=80",
  "Tazumal": "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=600&auto=format&fit=crop&q=80",
  "San Andrés": "https://images.unsplash.com/photo-1608976478519-2f22b79216ec?w=600&auto=format&fit=crop&q=80",
  "MARTE — Museo de Arte": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
  "MARTE": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
  "Museo Nacional de Antropología": "https://images.unsplash.com/photo-1566121318599-27a3f2d22b07?w=600&auto=format&fit=crop&q=80",
  "Ruta de las Flores": "https://images.unsplash.com/photo-1444930694458-01babf71870c?w=600&auto=format&fit=crop&q=80",
  "Semana Santa en Izalco": "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&auto=format&fit=crop&q=80"
};

// === TOGGLE EMOJI/IMAGENES PREFERENCE LOGIC ===
function applyEmojiImagePreference() {
  var preferImages = localStorage.getItem('preferImages') === 'true';

  // 1. Tarjetas de destinos
  var cards = document.querySelectorAll('.dest-card');
  cards.forEach(function (card) {
    var titleEl = card.querySelector('.dest-card-body h3');
    var imgEl = card.querySelector('.dest-card-img');
    if (titleEl && imgEl) {
      var name = titleEl.textContent.trim();
      var imgUrl = imageLookup[name];
      if (preferImages && imgUrl) {
        if (!imgEl.dataset.originalBg) {
          imgEl.dataset.originalBg = imgEl.style.background || imgEl.style.backgroundColor || '';
        }
        imgEl.style.background = 'url("' + imgUrl + '") center/cover no-repeat';
        imgEl.classList.add('has-img');
      } else {
        var originalBg = imgEl.dataset.originalBg || '';
        imgEl.style.background = originalBg;
        imgEl.classList.remove('has-img');
      }
    }
  });

  // 2. Categorías en la página principal
  var catCards = document.querySelectorAll('.cat-card');
  catCards.forEach(function (card) {
    var titleEl = card.querySelector('.cat-info h3');
    var emojiEl = card.querySelector('.cat-emoji');
    if (titleEl && emojiEl) {
      var name = titleEl.textContent.trim();
      var imgUrl = imageLookup[name];
      if (preferImages && imgUrl) {
        if (!emojiEl.dataset.originalEmoji) {
          emojiEl.dataset.originalEmoji = emojiEl.textContent.trim();
        }
        emojiEl.innerHTML = '<img src="' + imgUrl + '" alt="' + name + '" />';
      } else {
        var originalEmoji = emojiEl.dataset.originalEmoji;
        if (originalEmoji) {
          emojiEl.textContent = originalEmoji;
        }
      }
    }
  });

  // 3. Tarjetas destacadas en la página principal
  var featCards = document.querySelectorAll('.feat-card');
  featCards.forEach(function (card) {
    var titleEl = card.querySelector('.feat-content h3');
    var bgEl = card.querySelector('.feat-bg');
    if (titleEl && bgEl) {
      var name = titleEl.textContent.trim();
      var imgUrl = imageLookup[name];
      if (preferImages && imgUrl) {
        if (!bgEl.dataset.originalBg) {
          bgEl.dataset.originalBg = bgEl.style.background || bgEl.style.backgroundColor || '';
        }
        bgEl.style.background = 'url("' + imgUrl + '") center/cover no-repeat';
        bgEl.classList.add('has-img');
      } else {
        var originalBg = bgEl.dataset.originalBg || '';
        bgEl.style.background = originalBg;
        bgEl.classList.remove('has-img');
      }
    }
  });

  // 4. Ventana emergente (Modal) si está abierta
  var overlay = document.getElementById('modalOverlay');
  if (overlay && overlay.classList.contains('open')) {
    var mTitle = document.getElementById('mTitle');
    var mEmoji = document.getElementById('mEmoji');
    if (mTitle && mEmoji) {
      var name = mTitle.textContent.trim();
      var imgUrl = imageLookup[name];
      if (preferImages && imgUrl) {
        mEmoji.classList.add('has-img');
        mEmoji.innerHTML = '<img src="' + imgUrl + '" alt="' + name + '" />';
      } else {
        mEmoji.classList.remove('has-img');
        var originalEmoji = mEmoji.dataset.originalEmoji || '';
        mEmoji.textContent = originalEmoji;
      }
    }
  }
}

// Inyección dinámica del interruptor
(function () {
  function injectToggle() {
    var navInner = document.querySelector('.nav-inner');
    if (!navInner) return;

    if (document.getElementById('emojiToggle')) return;

    var toggleContainer = document.createElement('div');
    toggleContainer.className = 'theme-toggle-container';
    toggleContainer.innerHTML =
      '<span class="toggle-icon" title="Emojis">🎭</span>' +
      '<label class="theme-switch" for="emojiToggle">' +
      '<input type="checkbox" id="emojiToggle" />' +
      '<span class="slider round"></span>' +
      '</label>' +
      '<span class="toggle-icon" title="Imágenes">🖼️</span>';

    var hamburger = document.getElementById('hamburger');
    if (hamburger) {
      navInner.insertBefore(toggleContainer, hamburger);
    } else {
      navInner.appendChild(toggleContainer);
    }

    var toggleInput = document.getElementById('emojiToggle');
    var preferImages = localStorage.getItem('preferImages') === 'true';
    toggleInput.checked = preferImages;

    toggleInput.addEventListener('change', function () {
      localStorage.setItem('preferImages', this.checked ? 'true' : 'false');
      applyEmojiImagePreference();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectToggle();
      applyEmojiImagePreference();
    });
  } else {
    injectToggle();
    applyEmojiImagePreference();
  }
})();

