const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

// Mapa de comandos de voz para cambiar de página
const COMANDOS_PAGINAS = [
  { 
    comandos: ['murcia'], 
    pagina: 'murcia.html', 
    label: 'Murcia',
  },
  { 
    comandos: ['granada'], 
    pagina: 'granada.html', 
    label: 'Granada', 
  },
  {
    comandos: ['pagina principal', 'principal', 'inicio', 'home'],
    pagina: 'pagina_principal.html',
    label: 'Página Principal',
  },
  { 
    comandos: ['reserva', 'reservar', 'reservas'], 
    pagina: 'reserva.html', 
    label: 'Reserva',
  },
  { 
    comandos: ['perfil', 'mi perfil', 'cuenta'], 
    pagina: 'perfil.html', 
    label: 'Perfil', 
  },
  {
    comandos: ['quienes somos'],
    pagina: 'quienes_somos.html',
    label: 'Quiénes somos',
  },
];

// Acciones de botones / popups en la página actual
const COMANDOS_BOTONES = [
  {
    comandos: ['abrir registro', 'registrarse', 'registro'],
    objetivo: ['registro'],
    label: 'Botón Registro',
  },
  {
    comandos: ['crear cuenta'],
    objetivo: ['crear cuenta'],
    label: 'Crear cuenta',
  },
  {
    comandos: ['modificar datos', 'editar datos'],
    objetivo: ['modificar datos'],
    label: 'Modificar datos',
  },
  {
    comandos: ['cambiar correo', 'editar correo'],
    objetivo: ['cambiar correo'],
    label: 'Cambiar correo',
  },
  {
    comandos: ['cambiar contrasena', 'editar contrasena'],
    objetivo: ['cambiar contrasena'],
    label: 'Cambiar contraseña',
  },
  {
    comandos: ['eliminar cuenta', 'borrar cuenta'],
    objetivo: ['eliminar cuenta'],
    label: 'Eliminar cuenta',
  },
  {
    comandos: ['confirmar reserva'],
    objetivo: ['confirmar reserva'],
    label: 'Confirmar reserva',
  },
  {
    comandos: ['cancelar y regresar'],
    objetivo: ['cancelar y regresar'],
    label: 'Cancelar y regresar',
  },
  {
    comandos: ['ver perfil'],
    objetivo: ['ver perfil'],
    label: 'Ver Perfil',
  },
];

const PREFIJOS = [
  'haz clic en ',
  'clic en ',
  'pulsa ',
  'presiona ',
  'abre ',
  'abrir ',
];

// Regiones en reserva.html: checkbox + droplist (1-14 dias)
const REGIONES_RESERVA = [
  {
    comandos: ['levante'],
    checkboxId: 'u104_input',
    selectId: 'u110_input',
    label: 'Levante',
  },
  {
    comandos: ['norte'],
    checkboxId: 'u105_input',
    selectId: 'u117_input',
    label: 'Norte',
  },
  {
    comandos: ['sur'],
    checkboxId: 'u106_input',
    selectId: 'u118_input',
    label: 'Sur',
  },
  {
    comandos: ['asia orientas', 'asia oriental', 'asia'],
    checkboxId: 'u107_input',
    selectId: 'u119_input',
    label: 'Asia Oriental',
  },
  {
    comandos: ['n a costa este', 'na costa este', 'costa este', 'norteamerica'],
    checkboxId: 'u108_input',
    selectId: 'u120_input',
    label: 'N.A. Costa Este',
  },
  {
    comandos: ['europa del este', 'europa'],
    checkboxId: 'u109_input',
    selectId: 'u121_input',
    label: 'Europa del Este',
  },
];

const RESERVA_ESTRELLAS = [
  { 
    comandos: ['3 estrellas', 'tres estrellas'], 
    radioId: 'u124_input', 
    label: '3 Estrellas',
  },
  { 
    comandos: ['4 estrellas', 'cuatro estrellas'], 
    radioId: 'u125_input', 
    label: '4 Estrellas', 
  },
  { 
    comandos: ['5 estrellas', 'cinco estrellas'], 
    radioId: 'u126_input', 
    label: '5 Estrellas', 
  },
];

// Hoteles clicables en granada.html y murcia.html
const HOTELES = {
  'granada.html': [
    { 
      comandos: ['palacio de santa ines', 'santa ines'], 
      matchText: 'palacio de santa ines', 
      label: 'Palacio de Santa Inés', 
    },
    { 
      comandos: ['crisol guadalupe', 'guadalupe'], 
      matchText: 'crisol guadalupe', 
      label: 'Crisol Guadalupe', 
    },
    { 
      comandos: ['dwo urban granada', 'urban granada', 'dwo'], 
      matchText: 'dwo urban granada', 
      label: 'DWO Urban Granada', 
    },
    { 
      comandos: ['alhambra palace hotel', 'alhambra palace', 'alhambra'], 
      matchText: 'alhambra palace hotel', 
      label: 'Alhambra Palace Hotel', 
    },
  ],
  'murcia.html': [
    { 
      comandos: ['hotel cetina murcia', 'cetina murcia', 'cetina'], 
      matchText: 'hotel cetina murcia', 
      label: 'Hotel Cetina Murcia', 
    },
    { 
      comandos: ['barcelo murcia siete coronas', 'siete coronas', 'barcelo'], 
      matchText: 'barcelo murcia siete coronas', 
      label: 'Barceló Murcia Siete Coronas', 
    },
    { 
      comandos: ['palacio san juan', 'royal hideaway', 'san juan'], 
      matchText: 'palacio san juan', 
      label: 'Palacio San Juan, a Royal Hideaway', 
    },
    { 
      comandos: ['hotel rh murcia centro', 'rh murcia', 'murcia centro'], 
      matchText: 'hotel rh murcia centro', 
      label: 'Hotel RH Murcia Centro', 
    },
  ],
};

// Meses del calendario en reserva.html (junio, julio, agosto)
const MESES = [
  { mes: 'agosto', stateLabel: 'August', stateNumber: 1, label: 'Agosto' },
  { mes: 'julio', stateLabel: 'July', stateNumber: 2, label: 'Julio' },
  { mes: 'junio', stateLabel: 'June', stateNumber: 3, label: 'Junio' },
];

const PALABRAS_DIA_RESERVA = {
  un: 1,
  uno: 1,
  una: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6,
  siete: 7,
  ocho: 8,
  nueve: 9,
  diez: 10,
  once: 11,
  doce: 12,
  trece: 13,
  catorce: 14,
};

function normalizar(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?¡¿;:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getPageContext() {
  const frame = document.getElementById('mainFrame');
  if (frame && frame.contentDocument && frame.contentWindow) {
    return { doc: frame.contentDocument, win: frame.contentWindow };
  }
  return { doc: document, win: window };
}

function getCurrentPageUrl() {
  const { win } = getPageContext();
  const path = (win.location && win.location.pathname) || '';
  return path.split('/').pop().toLowerCase();
}

function isElementVisible(el, win) {
  if (!el || !el.getBoundingClientRect) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;

  let current = el;
  while (current && current.nodeType === 1) {
    const style = win.getComputedStyle(current);
    if (style.display === 'none' || style.visibility === 'hidden') {
      return false;
    }
    current = current.parentElement;
  }
  return true;
}

function triggerClick(el, win) {
  if (win.$) {
    // Restablece _canClick = true en AxureRP tras hacer scroll
    win.$(win).trigger('mousedown');
    if (el.id) {
      win.$('#' + el.id).click();
    } else {
      win.$(el).click();
    }
  } else {
    el.click();
  }
}

function clickAxureElement(targets, allowPartial = true) {
  const { doc, win } = getPageContext();
  const normalizedTargets = targets.map(normalizar).filter(Boolean);
  const buttonSelector =
    '.primary_button, .primary_button1, .button, .link_button, .link_button1, button, a, input[type="button"], input[type="submit"], [role="button"]';

  function getElementText(el) {
    if (el.tagName === 'INPUT') {
      return normalizar(el.value || '');
    }
    const textEl = el.querySelector(':scope > .text');
    return normalizar(textEl ? textEl.textContent : el.textContent || '');
  }

  function clickTarget(el) {
    // En tarjetas con foto + etiqueta (ej. Levante/Sur/Norte en pagina_principal),
    // priorizar el recuadro clicable (.box_1) hermano si existe dentro del mismo panel.
    const panelContent = el.closest('.panel_state_content');
    if (panelContent && el.classList.contains('label1')) {
      const box = panelContent.querySelector(':scope > .box_1');
      if (box && isElementVisible(box, win)) {
        triggerClick(box, win);
        return;
      }
    }
    triggerClick(el, win);
  }

  function findAndClickIn(container) {
    const buttons = Array.from(container.querySelectorAll(buttonSelector));
    const allWidgets = Array.from(container.querySelectorAll('.ax_default'));
    const groups = [buttons, allWidgets];

    for (const list of groups) {
      // Coincidencia exacta
      for (const target of normalizedTargets) {
        for (const el of list) {
          if (!isElementVisible(el, win)) continue;
          const text = getElementText(el);
          const label = normalizar(el.getAttribute('data-label') || '');
          if (text === target || label === target) {
            clickTarget(el);
            return true;
          }
        }
      }
      if (!allowPartial) continue;

      // Coincidencia parcial solo en widgets hoja
      for (const target of normalizedTargets) {
        for (const el of list) {
          if (!isElementVisible(el, win) || el.querySelector('.ax_default')) continue;
          const text = getElementText(el);
          const label = normalizar(el.getAttribute('data-label') || '');
          if ((text && text.includes(target)) || (label && label.includes(target))) {
            clickTarget(el);
            return true;
          }
        }
      }
    }
    return false;
  }

  // Buscar primero dentro de cualquier popup abierto
  const openPopups = Array.from(
    doc.querySelectorAll(
      '.ax_default_hidden, [data-label="Registro"], [data-label="Modificar datos"], [data-label="Cambiar correo"], [data-label="Cambiar contraseña"], [data-label="Confirmar eliminar"], #u266'
    )
  ).filter((p) => isElementVisible(p, win));

  for (const popup of openPopups) {
    if (findAndClickIn(popup)) return true;
  }

  // Si no está en un popup, buscar en el resto de la página
  return findAndClickIn(doc);
}

function closeVisiblePopup() {
  const { doc, win } = getPageContext();
  const popups = Array.from(
    doc.querySelectorAll(
      '.ax_default_hidden, [data-label="Registro"], [data-label="Modificar datos"], [data-label="Cambiar correo"], [data-label="Cambiar contraseña"], [data-label="Confirmar eliminar"]'
    )
  );

  for (const popup of popups) {
    if (!isElementVisible(popup, win)) continue;

    const closeIcon = popup.querySelector('.ax_default.icon');
    if (closeIcon && isElementVisible(closeIcon, win)) {
      triggerClick(closeIcon, win);
      return true;
    }

    if (win.$axure && popup.id) {
      win.$axure('#' + popup.id).hide();
      return true;
    }
    popup.style.display = 'none';
    popup.style.visibility = 'hidden';
    return true;
  }
  return false;
}

function extractDays(normalizado) {
  const digitMatch = normalizado.match(/\b(\d{1,3})\b/);
  if (digitMatch) {
    const val = parseInt(digitMatch[1], 10);
    if (val >= 1) {
      return { days: Math.min(val, 14), clamped: val > 14 };
    }
  }
  for (const [word, val] of Object.entries(PALABRAS_DIA_RESERVA)) {
    const re = new RegExp('\\b' + word + '\\b');
    if (re.test(normalizado)) return { days: val, clamped: false };
  }
  return null;
}

function setOriginCity(doc, win, cityRaw) {
  const transportCheckbox = doc.getElementById('u127_input');
  const originInput = doc.getElementById('u129_input');
  const originWrapper = doc.getElementById('u129');
  if (
    !transportCheckbox ||
    !transportCheckbox.checked ||
    !originInput ||
    !originWrapper ||
    !isElementVisible(originWrapper, win)
  ) {
    return null;
  }

  const formatted = cityRaw
    .trim()
    .replace(/[.,!?¡¿;:()]+$/g, '')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  if (!formatted) return null;

  originInput.value = formatted;
  if (win.$) {
    win.$(originInput).val(formatted).trigger('input').trigger('change');
  } else {
    originInput.dispatchEvent(new Event('input', { bubbles: true }));
    originInput.dispatchEvent(new Event('change', { bubbles: true }));
  }
  return `Ciudad de origen: "${formatted}"`;
}

function handleReservaForm(normalizado, rawTranscript) {
  if (getCurrentPageUrl() !== 'reserva.html') return null;
  const { doc, win } = getPageContext();

  // Casilla de reservar transporte (#u127_input)
  if (normalizado.includes('no reservar transporte') ||
      normalizado.includes('quitar reserva de transporte') ||
      normalizado.includes('quitar la reserva de transporte') ||
      normalizado.includes('quitar transporte') ||
      normalizado.includes('desmarcar transporte')) {
    const transportCheckbox = doc.getElementById('u127_input');
    if (transportCheckbox) {
      if (transportCheckbox.checked) {
        transportCheckbox.click();
      }
      return 'Reservar transporte: desmarcado';
    }
  }

  if (normalizado.includes('reservar transporte') || normalizado === 'transporte') {
    const transportCheckbox = doc.getElementById('u127_input');
    if (transportCheckbox) {
      if (!transportCheckbox.checked) {
        transportCheckbox.click();
      }
      return 'Reservar transporte: marcado';
    }
  }

  // Prefijo explícito para ciudad de origen ("ciudad de origen ...", "origen ...", "ciudad ...")
  const originPrefixes = ['ciudad de origen ', 'origen ', 'ciudad '];
  for (const prefix of originPrefixes) {
    if (normalizado.startsWith(prefix)) {
      const city = rawTranscript.slice(prefix.length).trim();
      const res = setOriginCity(doc, win, city);
      if (res) return res;
    }
  }

  // Estrellas de hotel (3, 4 o 5 estrellas)
  for (const star of RESERVA_ESTRELLAS) {
    for (const kw of star.comandos) {
      if (normalizado.includes(kw)) {
        const radio = doc.getElementById(star.radioId);
        if (radio) {
          if (!radio.checked) {
            radio.click();
          }
          return `Seleccionado: ${star.label}`;
        }
      }
    }
  }

  // Regiones + días (ej. "Levante 4 días")
  for (const region of REGIONES_RESERVA) {
    const matched = region.comandos.some((kw) => normalizado.includes(kw));
    if (!matched) continue;

    const checkbox = doc.getElementById(region.checkboxId);
    const select = doc.getElementById(region.selectId);
    const daysInfo = extractDays(normalizado);
    const days = daysInfo ? daysInfo.days : null;

    if (checkbox && !checkbox.checked) {
      checkbox.click();
    }
    if (select && days !== null) {
      select.value = String(days);
      if (win.$) {
        win.$(select).val(String(days)).trigger('change');
      } else {
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    if (checkbox || select) {
      if (days !== null) {
        return daysInfo.clamped
          ? `${region.label}: marcado (máx. 14 días)`
          : `${region.label}: marcado (${days} días)`;
      }
      return `${region.label}: marcado`;
    }
  }

  // Calendario en reserva.html (junio, julio, agosto)
  const matchedMonth = MESES.find((m) => normalizado.includes(m.mes));
  const dayMatch = normalizado.match(/\b(\d{1,2})\b/);
  let dayNum = dayMatch ? parseInt(dayMatch[1], 10) : null;
  if (dayNum === null) {
    for (const [word, val] of Object.entries(PALABRAS_DIA_RESERVA)) {
      if (new RegExp('\\b' + word + '\\b').test(normalizado)) {
        dayNum = val;
        break;
      }
    }
  }

  const isExplicitDay =
    matchedMonth ||
    /\bdia\s+\d{1,2}\b/.test(normalizado) ||
    /^\d{1,2}$/.test(normalizado);

  if (isExplicitDay && (matchedMonth || (dayNum !== null && dayNum >= 1 && dayNum <= 31))) {
    const calPane = doc.getElementById('u142');
    const calIcon = doc.getElementById('u141');
    if (!calPane) return null;

    // Abrir el calendario si está cerrado
    if (!isElementVisible(calPane, win)) {
      if (win.$axure) {
        win.$axure('#u142').show();
      } else if (calIcon) {
        triggerClick(calIcon, win);
      }
    }

    // Cambiar directamente al mes solicitado usando la API de Axure
    if (matchedMonth && win.$axure) {
      win.$axure('#u142').SetPanelState(matchedMonth.stateNumber, {}, undefined, true);
    }

    const selectDayInActiveState = function () {
      if (dayNum === null || dayNum < 1 || dayNum > 31) return;
      const states = Array.from(calPane.querySelectorAll(':scope > .panel_state'));
      const activeState = matchedMonth
        ? states.find((s) => s.getAttribute('data-label') === matchedMonth.stateLabel)
        : states.find((s) => isElementVisible(s, win));
      if (!activeState) return;
      const padded = String(dayNum).padStart(2, '0');
      const dayCells = Array.from(
        activeState.querySelectorAll('[selectiongroup="My Dates"]')
      );
      const targetCell = dayCells.find((cell) => {
        const t = normalizar(cell.textContent || '');
        return t === padded || t === String(dayNum);
      });
      if (targetCell) {
        triggerClick(targetCell, win);
      }
    };

    setTimeout(selectDayInActiveState, 80);

    if (dayNum !== null && dayNum >= 1 && dayNum <= 31 && matchedMonth) {
      return `Fecha: ${dayNum} de ${matchedMonth.label}`;
    }
    if (dayNum !== null && dayNum >= 1 && dayNum <= 31) {
      return `Día ${dayNum} marcado`;
    }
    return `Mes: ${matchedMonth.label}`;
  }

  return null;
}

function handleHotelClick(normalizado) {
  const currentUrl = getCurrentPageUrl();
  const hotels = HOTELES[currentUrl];
  if (!hotels) return null;

  const { doc, win } = getPageContext();
  const links = Array.from(doc.querySelectorAll('[selectiongroup="Hoteles"]'));

  for (const hotel of hotels) {
    if (!hotel.comandos.some((kw) => normalizado.includes(kw))) continue;

    for (const el of links) {
      if (!isElementVisible(el, win)) continue;
      const text = normalizar(el.textContent || '');
      if (text.includes(hotel.matchText)) {
        triggerClick(el, win);
        return hotel.label;
      }
    }
  }
  return null;
}

function scrollPage(direction) {
  const { win } = getPageContext();
  const amount = Math.round((win.innerHeight || 600) * 0.7);
  const delta = direction === 'abajo' ? amount : -amount;
  win.scrollBy({ top: delta, behavior: 'smooth' });
}

function findScrollDirection(transcript) {
  const normalizado = normalizar(transcript);
  if (normalizado.includes('bajar') ||
      normalizado === 'baja' ||
      normalizado.includes('abajo')) {
    return 'abajo';
  }
  if (normalizado.includes('subir') ||
      normalizado === 'sube' ||
      normalizado.includes('arriba')) {
    return 'arriba';
  }
  return null;
}

function findAction(transcript) {
  const normalizado = normalizar(transcript);

  for (const prefix of PREFIJOS) {
    if (normalizado.startsWith(prefix)) {
      const target = normalizado.slice(prefix.length).trim();
      if (target) {
        return { objetivo: [target], label: target };
      }
    }
  }

  for (const action of COMANDOS_BOTONES) {
    for (const keyword of action.comandos) {
      if (normalizado.includes(keyword)) {
        return action;
      }
    }
  }
  return null;
}

function navigateToPage(url) {
  if (
    window.$axure &&
    window.$axure.page &&
    typeof window.$axure.page.navigate === 'function'
  ) {
    window.$axure.page.navigate(url, true);
  } else if (window.$axure && typeof window.$axure.navigate === 'function') {
    window.$axure.navigate({ url: url, includeVariables: true });
  } else {
    window.location.href = url;
  }
}

function findRoute(transcript) {
  const normalizado = normalizar(transcript);
  const currentUrl = getCurrentPageUrl();
  for (const route of COMANDOS_PAGINAS) {
    if (route.pagina.toLowerCase() === currentUrl) {
      continue;
    }
    for (const keyword of route.comandos) {
      if (normalizado.includes(keyword)) {
        return route;
      }
    }
  }
  return null;
}

function createVoiceUI() {
  const container = document.createElement('div');
  container.id = 'voice-nav-widget';
  container.style.cssText = [
    'position: fixed',
    'bottom: 20px',
    'right: 20px',
    'z-index: 99999',
    'display: flex',
    'flex-direction: column',
    'align-items: flex-end',
    'gap: 8px',
    'font-family: Inter, "Source Sans Pro", Arial, sans-serif',
  ].join(';');

  const statusBadge = document.createElement('div');
  statusBadge.id = 'voice-nav-status';
  statusBadge.style.cssText = [
    'background: rgba(20, 20, 20, 0.88)',
    'color: #ffffff',
    'padding: 6px 12px',
    'border-radius: 8px',
    'font-size: 12px',
    'max-width: 280px',
    'box-shadow: 0 4px 12px rgba(0,0,0,0.2)',
    'display: none',
  ].join(';');

  const button = document.createElement('button');
  button.id = 'voice-nav-btn';
  button.type = 'button';
  button.textContent = 'Voz: OFF';
  button.style.cssText = [
    'background: #169BD5',
    'color: #ffffff',
    'border: none',
    'border-radius: 999px',
    'padding: 10px 16px',
    'font-size: 14px',
    'font-weight: 600',
    'cursor: pointer',
    'box-shadow: 0 4px 12px rgba(0,0,0,0.25)',
    'transition: background 0.2s ease',
  ].join(';');

  container.appendChild(statusBadge);
  container.appendChild(button);
  document.body.appendChild(container);

  return { button, statusBadge };
}

function initVoiceNavigation() {
  const { button, statusBadge } = createVoiceUI();

  function showStatus(msg) {
    statusBadge.textContent = msg;
    statusBadge.style.display = 'block';
  }

  if (window.location.protocol === 'file:') {
    showStatus(
      'Aviso: Estás abriendo el archivo con file://. Usa un servidor local (http://localhost) para que el micrófono funcione.'
    );
  }

  if (!SpeechRecognition) {
    button.disabled = true;
    button.textContent = 'No soportado';
    button.style.background = '#888888';
    button.style.cursor = 'not-allowed';
    showStatus('Tu navegador no soporta Web Speech API. Usa Google Chrome o Microsoft Edge.');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'es-ES';
  recognition.continuous = true;
  recognition.interimResults = true;

  let isListening = false;
  let networkErrors = 0;
  let restartTimer = null;

  recognition.onstart = function () {
    button.textContent = 'Escuchando...';
    button.style.background = '#D93025';
    showStatus('Escuchando...');
  };

  recognition.onaudiostart = function () {
    showStatus('Escuchando...');
  };

  recognition.onspeechstart = function () {
    showStatus('Escuchando...');
  };

  recognition.onresult = function (event) {
    networkErrors = 0;
    const lastResult = event.results[event.results.length - 1];
    if (!lastResult || !lastResult[0]) return;

    const transcript = lastResult[0].transcript.trim();

    if (!lastResult.isFinal) {
      showStatus(`Oyendo: "${transcript}"...`);
      return;
    }

    const normalizado = normalizar(transcript);

    // Scroll
    const scrollDir = findScrollDirection(transcript);
    if (scrollDir) {
      scrollPage(scrollDir);
      showStatus(`"${transcript}" → ${scrollDir === 'abajo' ? 'Bajar' : 'Subir'} página`);
      return;
    }

    // Cerrar popups abiertos
    if ( normalizado === 'cerrar' ||
         normalizado === 'cerrar registro' ||
         normalizado === 'cerrar popup') {
      if (closeVisiblePopup() || clickAxureElement(['cerrar', 'cancelar', 'x'], true)) {
        showStatus(`"${transcript}" → Popup cerrado`);
        return;
      }
    }

    // Rellenar formulario en reserva.html ("Levante 4 días", "3 estrellas", etc.)
    const reservaResult = handleReservaForm(normalizado, transcript);
    if (reservaResult) {
      showStatus(`"${transcript}" → ${reservaResult}`);
      return;
    }

    // Selección de hoteles en granada.html / murcia.html
    const hotelLabel = handleHotelClick(normalizado);
    if (hotelLabel) {
      showStatus(`"${transcript}" → Hotel: ${hotelLabel}`);
      return;
    }

    // Acciones explícitas (incluye "cancelar y regresar", "confirmar reserva", botones de perfil, etc.)
    const action = findAction(transcript);
    if (action) {
      const clicked = clickAxureElement(action.objetivo, true);
      if (clicked) {
        showStatus(`"${transcript}" → Clic en ${action.label}`);
        return;
      }
    }

    // Regresar / Volver (tras comprobar "cancelar y regresar" en COMANDOS_BOTONES)
    if (
      normalizado.includes('regresar') ||
      normalizado.includes('volver') ||
      normalizado === 'atras'
    ) {
      const beforeUrl = getCurrentPageUrl();
      const clicked = clickAxureElement(['regresar'], false);
      setTimeout(function () {
        if (getCurrentPageUrl() === beforeUrl) {
          const { win } = getPageContext();
          if (win.history.length > 1) {
            win.history.back();
          } else {
            navigateToPage('pagina_principal.html');
          }
        }
      }, 250);
      showStatus(`"${transcript}" → ${clicked ? 'Regresar' : 'Volviendo atrás'}`);
      return;
    }

    // Evitar que decir "Murcia" en murcia.html o "Granada" en granada.html haga clic en elementos de la página (como abrir reservas)
    const currentPage = getCurrentPageUrl();
    if (
      (currentPage === 'murcia.html' && normalizado === 'murcia') ||
      (currentPage === 'granada.html' && normalizado === 'granada')
    ) {
      showStatus(`"${transcript}" → Ya estás en ${currentPage === 'murcia.html' ? 'Murcia' : 'Granada'}`);
      return;
    }

    // Coincidencia exacta con cualquier botón/tarjeta visible en la página (ej. Levante, Sur, Norte)
    if (clickAxureElement([transcript], false)) {
      showStatus(`"${transcript}" → Clic en "${transcript}"`);
      return;
    }

    // Navegación entre páginas
    const route = findRoute(transcript);
    if (route) {
      showStatus(`"${transcript}" → ${route.label}`);
      navigateToPage(route.pagina);
    } else if (clickAxureElement([transcript], true)) {
      // Coincidencia parcial con algún botón visible
      showStatus(`"${transcript}" → Clic en "${transcript}"`);
    } else {
      // Si en reserva.html está marcada la casilla de transporte, poner cualquier ciudad en "Ciudad de origen"
      if (getCurrentPageUrl() === 'reserva.html') {
        const { doc, win } = getPageContext();
        const cityRes = setOriginCity(doc, win, transcript);
        if (cityRes) {
          showStatus(`"${transcript}" → ${cityRes}`);
          return;
        }
      }
      showStatus(`No reconocido: "${transcript}"`);
    }
  };

  recognition.onerror = function (event) {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      isListening = false;
      button.textContent = 'Voz: OFF';
      button.style.background = '#169BD5';
      showStatus(
        'Permiso denegado. Revisa el icono del candado/micrófono en la barra de direcciones y abre vía http://localhost.'
      );
    } else if (event.error === 'audio-capture') {
      isListening = false;
      button.textContent = 'Voz: OFF';
      button.style.background = '#169BD5';
      showStatus('No se detectó ningún micrófono conectado o disponible en Windows.');
    } else if (event.error === 'network') {
      networkErrors += 1;
      if (networkErrors <= 5) {
        showStatus('Reconectando servicio de voz...');
      } else {
        isListening = false;
        button.textContent = 'Voz: OFF';
        button.style.background = '#169BD5';
        showStatus(
          'Error de red persistente en Web Speech API. Comprueba tu conexión o vuelve a pulsar el botón.'
        );
      }
    } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
      showStatus(`Error de voz: ${event.error}`);
    }
  };

  recognition.onend = function () {
    if (restartTimer) {
      clearTimeout(restartTimer);
      restartTimer = null;
    }

    if (isListening) {
      const delay = networkErrors > 0 ? 800 : 250;
      restartTimer = setTimeout(function () {
        if (!isListening) return;
        try {
          recognition.start();
        } catch (err) {
          isListening = false;
          button.textContent = 'Voz: OFF';
          button.style.background = '#169BD5';
        }
      }, delay);
    } else {
      button.textContent = 'Voz: OFF';
      button.style.background = '#169BD5';
    }
  };

  button.addEventListener('click', async function () {
    if (restartTimer) {
      clearTimeout(restartTimer);
      restartTimer = null;
    }

    if (isListening) {
      isListening = false;
      recognition.stop();
      showStatus('Reconocimiento de voz detenido.');
      return;
    }

    networkErrors = 0;

    // Verificar permiso y disponibilidad del micrófono antes de iniciar SpeechRecognition
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (err) {
        showStatus(
          `No se pudo acceder al micrófono (${err.name}). Verifica permisos del navegador y Windows.`
        );
        return;
      }
    }

    isListening = true;
    try {
      recognition.start();
    } catch (err) {
      isListening = false;
      showStatus('No se pudo iniciar el reconocimiento de voz.');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initVoiceNavigation);
} else {
  initVoiceNavigation();
}
