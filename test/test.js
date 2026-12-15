// Tu carta lectora · lógica del test. No guarda nada: todo pasa en el navegador de quien lo hace.
(function () {
  'use strict';
  const EJES = window.EJES;
  const PREGUNTAS = window.PREGUNTAS;
  const TIPOS = window.TIPOS;
  // Puntos máximos por eje: suma de la opción más alta de cada pregunta de ese eje
  const MAX = {};
  EJES.forEach((e) => (MAX[e.id] = PREGUNTAS.filter((p) => p.eje === e.id).reduce((s, p) => s + Math.max(...p.o.map((o) => o[1])), 0)));
  const PLAY = 'https://play.google.com/store/apps/details?id=com.astroreader.app';
  // Abierto desde la app (botón «Hacer el test» del perfil): al terminar, regresa solo a la app con el resultado.
  const DESDE_APP = new URLSearchParams(location.search).get('desde') === 'app';
  const $ = (s, r = document) => r.querySelector(s);
  const ns = 'http://www.w3.org/2000/svg';

  // ---------- Utilidades ----------
  function semilla(texto) {
    let h = 1779033703 ^ texto.length;
    for (let i = 0; i < texto.length; i++) {
      h = Math.imul(h ^ texto.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  // Estrella de cuatro puntas (la del logo), centrada en x, y con radio r.
  function estrella(x, y, r) {
    const k = r * 0.12;
    return `M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}Z`;
  }
  function el(tag, attrs, padre) {
    const e = document.createElementNS(ns, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (padre) padre.appendChild(e);
    return e;
  }
  // Puntos de la constelación de un tipo (siempre los mismos para el mismo tipo).
  function puntosConstelacion(codigo, ancho, alto, n) {
    const r = semilla('constelacion-' + codigo);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const x = ancho * (0.08 + (0.84 * (i + r() * 0.8)) / n);
      const y = alto * (0.15 + r() * 0.6);
      pts.push([x, y, 5 + r() * 6]);
    }
    return pts;
  }
  function dibujarConstelacion(svg, pts, color) {
    svg.innerHTML = '';
    el('polyline', {points: pts.map((p) => p[0] + ',' + p[1]).join(' '), fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-dasharray': '2 8', 'stroke-linecap': 'round', opacity: 0.8}, svg);
    pts.forEach((p) => el('path', {d: estrella(p[0], p[1], p[2] * 1.6), fill: '#FFF6E4'}, svg));
  }

  // ---------- Cielo de fondo ----------
  (function cielo() {
    const c = $('.cielo');
    const r = semilla('cielo');
    let html = '';
    for (let i = 0; i < 90; i++) {
      const t = 1 + r() * 2.4;
      html += `<i style="left:${(r() * 100).toFixed(2)}%;top:${(r() * 100).toFixed(2)}%;width:${t.toFixed(1)}px;height:${t.toFixed(1)}px;opacity:${(0.25 + r() * 0.6).toFixed(2)}"></i>`;
    }
    c.innerHTML = html;
  })();

  // ---------- Portada ----------
  const ADORNOS_PORTADA = ['plantita', 'gato', 'velas', 'buho', 'cafe', 'reloj', 'tocadiscos', 'cactus'];
  $('.fila-adornos').innerHTML = ADORNOS_PORTADA.map((a) => `<img src="img/adornos/${a}.svg" width="100" height="114" alt="">`).join('');
  dibujarConstelacion($('.constelacion-portada'), puntosConstelacion('portada', 600, 140, 8), '#E9C77E');

  $('.rejilla-tipos').innerHTML = Object.keys(TIPOS)
    .map((k) => {
      const t = TIPOS[k];
      return `<li class="tipo-ficha" style="--c:${t.color}"><img src="img/tipos/${k}.png" width="76" height="76" alt=""><strong>${t.nombre}</strong></li>`;
    })
    .join('');

  // ---------- Vistas ----------
  function ver(id) {
    for (const v of document.querySelectorAll('.vista')) v.hidden = v.id !== id;
    window.scrollTo({top: 0, behavior: 'auto'});
  }

  // ---------- Test ----------
  let respuestas = new Array(PREGUNTAS.length).fill(null);
  let actual = 0;

  function puntos() {
    const p = {};
    EJES.forEach((e) => (p[e.id] = 0));
    respuestas.forEach((r, i) => {
      if (r !== null) p[PREGUNTAS[i].eje] += PREGUNTAS[i].o[r][1];
    });
    return p;
  }
  // Porcentaje del primer polo de cada eje (50 = empate).
  function porcentajes() {
    const p = puntos();
    const out = {};
    EJES.forEach((e) => (out[e.id] = Math.max(0, Math.min(100, Math.round(50 + (50 * p[e.id]) / MAX[e.id])))));
    return out;
  }
  function codigoDe(pct) {
    return EJES.map((e) => {
      if (pct[e.id] !== 50) return pct[e.id] > 50 ? e.a : e.b;
      // Empate: decide la última respuesta de ese eje que no fue neutra.
      for (let i = respuestas.length - 1; i >= 0; i--) {
        const r = respuestas[i];
        if (r !== null && PREGUNTAS[i].eje === e.id) return PREGUNTAS[i].o[r][1] >= 0 ? e.a : e.b;
      }
      return e.a;
    }).join('');
  }

  // Constelación de avance: una estrella por pregunta.
  const avance = $('.constelacion-avance');
  const PUNTOS_AVANCE = PREGUNTAS.map((_, i) => [20 + (i * 920) / (PREGUNTAS.length - 1), 30 + Math.sin(i * 0.9) * 16]);
  function dibujarAvance() {
    avance.innerHTML = '';
    const hechas = respuestas.filter((r) => r !== null).length;
    const pts = PUNTOS_AVANCE.slice(0, Math.max(hechas, 1));
    el('polyline', {points: PUNTOS_AVANCE.map((p) => p.join(',')).join(' '), fill: 'none', stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 2}, avance);
    if (hechas > 1) el('polyline', {points: pts.map((p) => p.join(',')).join(' '), fill: 'none', stroke: '#E9C77E', 'stroke-width': 2.5, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round'}, avance);
    PUNTOS_AVANCE.forEach((p, i) => {
      const lista = respuestas[i] !== null;
      const ahora = i === actual;
      el('path', {d: estrella(p[0], p[1], ahora ? 13 : lista ? 9 : 5), fill: ahora ? '#FFFFFF' : lista ? '#E9C77E' : 'rgba(255,255,255,0.3)'}, avance);
    });
  }

  function dibujarMedidores() {
    const pct = porcentajes();
    $('.medidores').innerHTML = EJES.map((e) => {
      const v = pct[e.id];
      return `<div class="medidor"><div class="medidor-extremos"><span class="${v > 50 ? 'gana' : ''}">${e.a}<i> · ${e.nombreA}</i></span><span class="${v < 50 ? 'gana' : ''}"><i>${e.nombreB} · </i>${e.b}</span></div>
        <div class="medidor-riel"><svg class="medidor-punto" viewBox="0 0 22 22" style="left:${100 - v}%"><path d="${estrella(11, 11, 11)}" fill="#E9C77E"/></svg></div></div>`;
    }).join('');
    const hechas = respuestas.some((r) => r !== null);
    const codigo = codigoDe(pct);
    const t = TIPOS[codigo];
    const img = $('.por-ahora-adorno');
    if (hechas && !img.src.endsWith(codigo + '.png')) {
      img.src = `img/tipos/${codigo}.png`;
      img.style.transform = 'scale(1.15)';
      setTimeout(() => (img.style.transform = ''), 250);
    }
    $('.por-ahora-nombre').textContent = hechas ? t.nombre : '…';
  }

  function mostrarPregunta() {
    const p = PREGUNTAS[actual];
    const eje = EJES.find((e) => e.id === p.eje);
    $('.contador').textContent = `Pregunta ${actual + 1} de ${PREGUNTAS.length}`;
    $('.eje-actual').textContent = eje.pregunta;
    $('.pregunta').textContent = p.t;
    $('.opciones').innerHTML = p.o
      .map((o, i) => `<button class="opcion${respuestas[actual] === i ? ' elegida' : ''}" type="button" data-i="${i}"><span class="letra">${'ABC'[i]}</span><span>${o[0]}</span></button>`)
      .join('');
    $('.atras').disabled = actual === 0;
    dibujarAvance();
    dibujarMedidores();
  }

  let esperando = false;
  $('.opciones').addEventListener('click', (ev) => {
    const b = ev.target.closest('.opcion');
    if (!b || esperando) return;
    respuestas[actual] = Number(b.dataset.i);
    for (const o of document.querySelectorAll('.opcion')) o.classList.toggle('elegida', o === b);
    dibujarMedidores();
    dibujarAvance();
    esperando = true;
    setTimeout(() => {
      esperando = false;
      if (actual < PREGUNTAS.length - 1) {
        actual++;
        mostrarPregunta();
        $('.pregunta').focus({preventScroll: true});
      } else {
        const pct = porcentajes();
        mostrarResultado(codigoDe(pct), pct);
      }
    }, 380);
  });
  $('.atras').addEventListener('click', () => {
    if (actual > 0) {
      actual--;
      mostrarPregunta();
    }
  });

  function empezar() {
    respuestas = new Array(PREGUNTAS.length).fill(null);
    actual = 0;
    history.replaceState(null, '', location.pathname);
    ver('test');
    mostrarPregunta();
    $('.pregunta').focus({preventScroll: true});
  }
  $('#empezar').addEventListener('click', empezar);
  $('#repetir').addEventListener('click', empezar);
  $('#ver-todos').addEventListener('click', () => {
    ver('inicio');
    history.replaceState(null, '', location.pathname);
    requestAnimationFrame(() => $('#t-tipos').scrollIntoView({behavior: 'auto'}));
  });

  // ---------- Resultado ----------
  let imagenActual = null;

  // Portada del libro: propia (dominio público) o de Open Library; si no carga, un librito con el título.
  function portadaHTML(l) {
    const p = l[3];
    const src = typeof p === 'string' && p.startsWith('local:') ? '../img/portadas/' + p.slice(6) : 'https://covers.openlibrary.org/b/id/' + p + '-M.jpg';
    return '<img src="' + src + '" alt="Portada de ' + l[0] + '" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:this.alt.replace(\'Portada de \',\'\')}))">';
  }
  // Cada libro tiene un perfil (% de Maratón, Compartida, Emoción y Plan). Se ordenan del más parecido
  // a tus porcentajes al menos parecido: el primero es tu libro y los 3 siguientes, las recomendaciones.
  function librosOrdenados(codigo, pct) {
    const libros = window.LIBROS[codigo];
    if (!pct) return libros.slice();
    const distancia = (l) => EJES.reduce((s, e, i) => s + Math.abs(pct[e.id] - l[4][i]), 0);
    return libros.map((l, i) => [l, distancia(l), i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).map((x) => x[0]);
  }

  function mostrarResultado(codigo, pct) {
    const t = TIPOS[codigo];
    const sec = $('#resultado');
    sec.style.setProperty('--tipo', t.color);
    sec.style.setProperty('--tipo-claro', t.claro);
    dibujarConstelacion($('.constelacion-resultado'), puntosConstelacion(codigo, 400, 200, 7), '#E9C77E');
    $('.carta-adorno').src = `img/tipos/${codigo}.png`;
    $('.carta-eres').textContent = pct ? 'Eres' : 'Tipo ' + codigo;
    $('.carta-nombre').textContent = t.nombre;
    $('.carta-lema').textContent = t.lema;
    $('.carta-letras').innerHTML = EJES.map((e, i) => {
      const letra = codigo[i];
      return `<li><b>${letra}</b>${letra === e.a ? e.nombreA : e.nombreB}</li>`;
    }).join('');
    const med = $('.carta-medidores');
    med.hidden = !pct;
    if (pct) {
      med.innerHTML = EJES.map((e) => {
        const v = pct[e.id];
        const ganaA = codigo.includes(e.a);
        const ancho = ganaA ? v : 100 - v;
        return `<div><div class="barra-eje-nombres"><span class="${ganaA ? 'gana' : ''}">${e.nombreA}</span><span class="barra-eje-pct">${ancho} %</span><span class="${ganaA ? '' : 'gana'}">${e.nombreB}</span></div>
          <div class="barra-eje-riel"><div class="barra-eje-relleno" style="${ganaA ? 'left:0' : 'right:0'};width:${ancho}%"></div></div></div>`;
      }).join('');
    }
    $('.porque-titulo').textContent = '¿Por qué ' + t.nombre + '?';
    $('.porque-texto').textContent = t.porque;
    const detalle = $('.carta-detalle');
    detalle.hidden = !pct;
    if (pct) {
      $('.detalle-lista').innerHTML = EJES.map((e) => {
        const v = pct[e.id];
        const i = v >= 75 ? 0 : v >= 58 ? 1 : v > 42 ? 2 : v > 25 ? 3 : 4;
        return '<li><strong>' + e.pregunta + ':</strong> ' + window.MATICES[e.id][i] + '</li>';
      }).join('');
    }
    $('.carta-texto').textContent = t.texto;
    $('.carta-fuerzas').innerHTML = t.fuerzas.map((f) => `<li>${f}</li>`).join('');
    $('.carta-reto').textContent = t.reto;
    const libros = librosOrdenados(codigo, pct);
    const libro = libros[0];
    $('.portada-libro').innerHTML = portadaHTML(libro);
    $('.libro-titulo').textContent = libro[0];
    $('.libro-autor').textContent = libro[1];
    $('.libro-porque').textContent = libro[2];
    $('.mas-libros-lista').innerHTML = libros
      .slice(1, 4)
      .map((l) => `<li><div class="mini-portada">${portadaHTML(l)}</div><strong>${l[0]}</strong><span>${l[1]}</span></li>`)
      .join('');
    const afin = TIPOS[t.afin];
    $('.afin-adorno').src = `img/tipos/${t.afin}.png`;
    $('.afin-nombre').textContent = afin.nombre;
    $('.carta-funcion').textContent = t.funcion;
    // Enlace a la app: astroreader://personalidad/CODIGO (en Android, con regreso a Google Play si no está instalada).
    $('#poner-perfil').href = 'intent://personalidad/' + codigo + '#Intent;scheme=astroreader;package=com.astroreader.app;S.browser_fallback_url=' + encodeURIComponent(PLAY) + ';end';
    if (DESDE_APP) {
      $('#poner-perfil').textContent = 'Volver a Astro Reader con mi resultado';
      // Justo después de la última respuesta (el navegador aún cuenta el toque) se abre la app sola.
      if (pct) setTimeout(() => (location.href = $('#poner-perfil').href), 1600);
    }
    $('.compartir-titulo').textContent = pct ? 'Tu carta, lista para tus historias' : 'La carta de ' + t.nombre;
    ver('resultado');
    imagenActual = null;
    const poner = (canvas) => {
      imagenActual = {canvas, codigo};
      $('.vista-imagen').src = canvas.toDataURL('image/png');
    };
    hacerImagen(codigo, pct)
      .then(poner)
      .catch(() => hacerImagen(codigo, pct, false).then(poner));
  }

  // ---------- Imagen para compartir (1080 × 1920, con zonas libres arriba y abajo) ----------
  function cargar(src) {
    return new Promise((ok, mal) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = mal;
      i.src = src;
    });
  }
  function envolver(ctx, texto, max) {
    const palabras = texto.split(' ');
    const lineas = [];
    let l = '';
    for (const p of palabras) {
      const prueba = l ? l + ' ' + p : p;
      if (ctx.measureText(prueba).width > max && l) {
        lineas.push(l);
        l = p;
      } else l = prueba;
    }
    if (l) lineas.push(l);
    return lineas;
  }
  function trazarEstrella(ctx, x, y, r) {
    ctx.beginPath();
    const k = r * 0.12;
    ctx.moveTo(x, y - r);
    ctx.bezierCurveTo(x + k, y - k, x + k, y - k, x + r, y);
    ctx.bezierCurveTo(x + k, y + k, x + k, y + k, x, y + r);
    ctx.bezierCurveTo(x - k, y + k, x - k, y + k, x - r, y);
    ctx.bezierCurveTo(x - k, y - k, x - k, y - k, x, y - r);
    ctx.fill();
  }

  // La portada viene de Open Library: se pide con permiso para poder dibujarla; si falla, se omite.
  function cargarPortada(p) {
    return new Promise((ok) => {
      const i = new Image();
      const local = typeof p === 'string' && p.startsWith('local:');
      if (!local) i.crossOrigin = 'anonymous';
      i.onload = () => ok(i);
      i.onerror = () => ok(null);
      i.src = local ? '../img/portadas/' + p.slice(6) : 'https://covers.openlibrary.org/b/id/' + p + '-M.jpg';
    });
  }
  // Texto con saltos de línea; regresa la y de la última línea.
  function parrafo(ctx, texto, x, y, ancho, alto) {
    const lineas = envolver(ctx, texto, ancho);
    lineas.forEach((l, i) => ctx.fillText(l, x, y + i * alto));
    return y + (lineas.length - 1) * alto;
  }
  function tarjeta(ctx, x, y, w, h) {
    ctx.fillStyle = 'rgba(40,41,88,0.78)';
    ctx.strokeStyle = 'rgba(233,199,126,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 26);
    ctx.fill();
    ctx.stroke();
  }
  function tituloSeccion(ctx, texto, x, y) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#E9C77E';
    ctx.font = '600 25px Outfit';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
    ctx.fillText(texto, x, y);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }

  async function hacerImagen(codigo, pct, conPortada = true) {
    const t = TIPOS[codigo];
    await Promise.all([document.fonts.load('700 100px Outfit'), document.fonts.load('600 40px Outfit'), document.fonts.load('400 40px Inter')]);
    const libro = librosOrdenados(codigo, pct)[0];
    const [adorno, logo, portada] = await Promise.all([
      cargar(`img/tipos/${codigo}.png`),
      cargar('../img/logo.webp'),
      conPortada ? cargarPortada(libro[3]) : Promise.resolve(null),
    ]);
    const W = 1080, H = 1920;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    ctx.textAlign = 'center';
    // Si el color del tipo es muy oscuro, sobre la noche se usa su versión clara
    const hex = t.color.slice(1);
    const lum = (0.299 * parseInt(hex.slice(0, 2), 16) + 0.587 * parseInt(hex.slice(2, 4), 16) + 0.114 * parseInt(hex.slice(4, 6), 16)) / 255;
    const acento = lum < 0.45 ? t.claro : t.color;
    const letraAcento = lum < 0.45 ? t.color : '#FFFFFF';

    // Fondo: noche índigo con un brillo del color del tipo
    let g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1E1F45');
    g.addColorStop(0.55, '#2B2D5B');
    g.addColorStop(1, '#17183A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(540, 430, 0, 540, 430, 560);
    g.addColorStop(0, t.color + 'AA');
    g.addColorStop(1, t.color + '00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const r = semilla('img-' + codigo);
    ctx.fillStyle = '#FFF6E4';
    for (let i = 0; i < 160; i++) {
      ctx.globalAlpha = 0.25 + r() * 0.6;
      const sx = r() * W, sy = r() * H, st = 1 + r() * 2.6;
      if (sy > 530 && sy < 1720 && sx > 60 && sx < 1020) continue; // sin estrellitas detrás del texto
      ctx.beginPath();
      ctx.arc(sx, sy, st, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Constelación del tipo (arriba, detrás de la imagen)
    const pts = puntosConstelacion(codigo, 960, 220, 7).map((p) => [p[0] + 60, p[1] + 300, p[2]]);
    ctx.strokeStyle = '#E9C77E';
    ctx.lineWidth = 3;
    ctx.setLineDash([3, 14]);
    ctx.lineCap = 'round';
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#FFF6E4';
    pts.forEach((p) => trazarEstrella(ctx, p[0], p[1], p[2] * 2.2));

    // Encabezado
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E9C77E';
    ctx.font = '600 30px Outfit';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '9px';
    ctx.fillText('MI CARTA LECTORA', W / 2, 292);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    // Imagen del tipo con halo
    g = ctx.createRadialGradient(540, 425, 0, 540, 425, 170);
    g.addColorStop(0, t.claro + 'CC');
    g.addColorStop(1, t.claro + '00');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(540, 425, 170, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(adorno, 540 - 95, 330, 190, 190);

    // Nombre y lema
    ctx.fillStyle = '#CFC7E0';
    ctx.font = '600 30px Outfit';
    ctx.fillText('SOY', W / 2, 572);
    let tam = 104;
    ctx.font = `700 ${tam}px Outfit`;
    while (ctx.measureText(t.nombre).width > 940 && tam > 60) ctx.font = `700 ${(tam -= 4)}px Outfit`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(t.nombre, W / 2, 662);
    ctx.font = '400 30px Inter';
    ctx.fillStyle = '#E9C77E';
    let y = parrafo(ctx, t.lema, W / 2, 712, 880, 40);

    // Mi carta en detalle (una frase por eje)
    const X = 80, ANCHO = 920;
    const yDet = y + 34;
    ctx.font = '400 27px Inter';
    const frases = pct
      ? EJES.map((e) => {
          const v = pct[e.id];
          return window.MATICES[e.id][v >= 75 ? 0 : v >= 58 ? 1 : v > 42 ? 2 : v > 25 ? 3 : 4];
        })
      : [];
    const lineasDet = frases.map((f) => envolver(ctx, f, ANCHO - 100));
    const altoDet = 72 + lineasDet.reduce((s, l) => s + l.length * 35 + 12, 0) + 8;
    tarjeta(ctx, X, yDet, ANCHO, altoDet);
    tituloSeccion(ctx, 'MI CARTA EN DETALLE', X + 34, yDet + 50);
    y = yDet + 94;
    ctx.font = '400 27px Inter';
    lineasDet.forEach((ls) => {
      ctx.fillStyle = acento;
      trazarEstrella(ctx, X + 44, y - 9, 11);
      ctx.fillStyle = '#EDE7F3';
      ls.forEach((l, i) => ctx.fillText(l, X + 70, y + i * 35));
      y += ls.length * 35 + 12;
    });

    // Superpoderes y talón de Aquiles, lado a lado
    const yDos = yDet + altoDet + 14;
    const wIzq = 500, wDer = ANCHO - wIzq - 18;
    ctx.font = '400 26px Inter';
    const lineasF = t.fuerzas.map((f) => envolver(ctx, f, wIzq - 90));
    const lineasR = envolver(ctx, t.reto, wDer - 60);
    const altoF = 72 + lineasF.reduce((s, l) => s + l.length * 33 + 8, 0) + 8;
    const altoR = 72 + lineasR.length * 33 + 16;
    const altoDos = Math.max(altoF, altoR);
    tarjeta(ctx, X, yDos, wIzq, altoDos);
    tarjeta(ctx, X + wIzq + 18, yDos, wDer, altoDos);
    tituloSeccion(ctx, 'MIS SUPERPODERES', X + 30, yDos + 48);
    tituloSeccion(ctx, 'TALÓN DE AQUILES', X + wIzq + 48, yDos + 48);
    ctx.font = '400 26px Inter';
    y = yDos + 90;
    lineasF.forEach((ls) => {
      ctx.fillStyle = acento;
      trazarEstrella(ctx, X + 40, y - 8, 10);
      ctx.fillStyle = '#EDE7F3';
      ls.forEach((l, i) => ctx.fillText(l, X + 64, y + i * 33));
      y += ls.length * 33 + 8;
    });
    ctx.fillStyle = '#EDE7F3';
    lineasR.forEach((l, i) => ctx.fillText(l, X + wIzq + 48, yDos + 90 + i * 33));

    // Mi libro, con su portada si se pudo cargar
    const yLib = yDos + altoDos + 14;
    const altoLib = 160;
    tarjeta(ctx, X, yLib, ANCHO, altoLib);
    let xTexto = X + 34;
    if (portada) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(X + 30, yLib + 18, 83, 124, 8);
      ctx.clip();
      ctx.drawImage(portada, X + 30, yLib + 18, 83, 124);
      ctx.restore();
      xTexto = X + 145;
    }
    tituloSeccion(ctx, 'MI LIBRO', xTexto, yLib + 52);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px Outfit';
    const lineasL = envolver(ctx, libro[0], X + ANCHO - xTexto - 30).slice(0, 2);
    lineasL.forEach((l, i) => ctx.fillText(l, xTexto, yLib + 96 + i * 38));
    ctx.fillStyle = '#CFC7E0';
    ctx.font = '400 24px Inter';
    ctx.fillText(libro[1], xTexto, yLib + 96 + lineasL.length * 38 + 2);
    ctx.textAlign = 'center';
    window.__finContenido = yLib + altoLib;

    // Pie con la marca (dentro de la zona segura)
    const yPie = Math.max(1585, yLib + altoLib + 28);
    ctx.drawImage(logo, 540 - 150, yPie, 60, 60);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 40px Outfit';
    ctx.fillText('Astro Reader', 540 - 74, yPie + 43);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#A9A2C2';
    ctx.font = '400 28px Inter';
    ctx.fillText('¿Y tú? Haz tu test: astroreaderapp.github.io/test', W / 2, yPie + 100);
    return c;
  }

  function nombreArchivo(codigo) {
    return 'mi-carta-lectora-' + TIPOS[codigo].nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-') + '.png';
  }
  $('#guardar').addEventListener('click', () => {
    if (!imagenActual) return;
    imagenActual.canvas.toBlob((b) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = nombreArchivo(imagenActual.codigo);
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
  });
  const btnCompartir = $('#compartir');
  if (navigator.canShare) btnCompartir.hidden = false;
  btnCompartir.addEventListener('click', () => {
    if (!imagenActual) return;
    imagenActual.canvas.toBlob(async (b) => {
      const archivo = new File([b], nombreArchivo(imagenActual.codigo), {type: 'image/png'});
      const t = TIPOS[imagenActual.codigo];
      const datos = {files: [archivo], title: 'Mi carta lectora', text: `Soy ${t.nombre} (${imagenActual.codigo}). ¿Y tú? https://astroreaderapp.github.io/test/`};
      try {
        if (navigator.canShare(datos)) await navigator.share(datos);
        else await navigator.share({title: datos.title, text: datos.text});
      } catch (e) {
        /* la persona cerró el menú de compartir */
      }
    }, 'image/png');
  });

  // ---------- Abrir un tipo directo desde el enlace (?tipo=MCEP) ----------
  // Ya no se puede abrir un tipo desde el enlace: el resultado es sorpresa hasta hacer el test.
  void PLAY;
})();
