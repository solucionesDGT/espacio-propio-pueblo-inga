/* ==========================================================================
   Ambi Waska · script de la maqueta de campaña (versión 4)
   JavaScript puro, sin dependencias.

   1. Configuración editable  ← lo único que se necesita cambiar
   2. Imágenes (portada y galería)
   3. Versión en inglés
   4. Utilidades
   5. Componentes: panel, carrusel, donar, compartir, textos para copiar
   6. Arranque
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     1. CONFIGURACIÓN EDITABLE
     ======================================================================== */
  const CONFIG = {
    // Enlace real de la campaña. Mientras esté vacío, «Donar ahora» muestra un aviso.
    GOFUNDME_URL: '',   // ej.: 'https://www.gofundme.com/f/nombre-de-la-campana'

    // Dirección pública de esta página (para compartir).
    PUBLIC_URL: 'https://solucionesdgt.github.io/ambi_tambu/',

    // Meta: presupuesto completo en pesos y su equivalente en dólares.
    goalCOP: 2564656710,
    copPerUsd: 3630.89,        // 1 USD = 3.630,89 COP (27 de noviembre de 2026)
    goalUSD: 706344,

    // Cifras reales de la campaña. Actualícelas con las de GoFundMe.
    raisedUSD: 0,
    donors: 0,

    // Donaciones recientes REALES copiadas de GoFundMe (máx. 5). Nunca invente datos.
    // Formato: { name: 'Anónimo', amountUSD: 25, when: 'hace 5 minutos' }
    recentDonations: [],

    defaultLang: 'es'
  };

  /* ========================================================================
     2. IMÁGENES: portada (la primera) y galería, en el orden de subida
     ======================================================================== */
  const GALLERY = [
    { src: 'assets/images/render-perspectiva.jpg', file: '01-portada-render-perspectiva.jpg',
      es: 'Representación arquitectónica preliminar del Ambi Waska', en: 'Preliminary architectural rendering of the Ambi Waska' },
    { src: 'assets/images/render-fachada.jpg', file: '02-render-fachada.jpg',
      es: 'Representación preliminar: fachada principal', en: 'Preliminary rendering: main front' },
    { src: 'assets/images/render-vista-aerea.jpg', file: '03-render-vista-aerea.jpg',
      es: 'Representación preliminar: vista aérea', en: 'Preliminary rendering: aerial view' },
    { src: 'assets/images/render-interior.jpg', file: '04-render-interior.jpg',
      es: 'Representación preliminar: interior', en: 'Preliminary rendering: interior' },
    { src: 'assets/images/territorio-fuente-de-agua.jpg', file: '05-territorio-agua-y-monte.jpg',
      es: 'Territorio: agua y monte', en: 'Territory: water and forest' }
  ];

  /* ========================================================================
     3. VERSIÓN EN INGLÉS
     ======================================================================== */
  const I18N_EN = {
    'skip': 'Skip to content',
    'banner': '<strong>Independent mockup, not GoFundMe.</strong> It shows how the published campaign will look. It is not the official platform and does not accept donations.',
    'guide.bannerBtn': 'Copy texts for GoFundMe',
    'btn.share': 'Share',
    'btn.shareFull': 'Share',
    'btn.donate': 'Donate now',
    'btn.seeAll': 'See all',
    'btn.seeTop': '☆ See top',
    'title': 'Help Build the Ambi Waska: Preserving the Spiritual and Healing Heritage of the Inga People',
    'orgLine': '<strong>Trusted ally in the United States</strong> for <strong>Asociación Indígena "Suma Ñambi" (ASOINSUÑA)</strong>',
    'panel.raised': 'Raised',
    'story.body': "<p>Help us build a space of our own where the Inga people can live their spirituality, strengthen their ancestral medicine and root their knowledge in the next generations.</p>\n<h3>WHO WE ARE</h3>\n<p>We are the Inga people of Guineo, in Villagarzón, Putumayo (Colombia), organized as the Asociación Indígena \"Suma Ñambi\" (ASOINSUÑA). We want to build the Ambi Waska: a dignified home of our own where we can live our spirituality and ancestral medicine, and teach it to our children and grandchildren.</p>\n<h3>WHY WE NEED IT</h3>\n<p>For generations, our elders, women and men of knowledge, have kept the wisdom of plants, songs and the ways of living in balance with life. This knowledge is passed on by word and by practice, from elders to young people.</p>\n<p>Today we gather in makeshift, small and exposed places, without the silence, privacy and respect this medicine requires. In Guineo there is no space dedicated only to it.</p>\n<p>Many of our knowledge keepers are elderly. Families have scattered, young people are drifting from their roots, and we have lost sacred places. Without a place to teach, part of this knowledge may leave with those who keep it today.</p>\n<p>Our territory has lived through violence and division. We want this house to also be a place of gathering, reconciliation and collective healing.</p>\n<h3>WHAT IS THE AMBI WASKA (YAGÉ-CHAGRO)?</h3>\n<p>For the Inga people, Yagé-Chagro is not just a plant or just a place. It is a system of medicine and spirituality that cares for body, mind and spirit, and seeks good living, sumak kawsay, in balance with nature.</p>\n<p>It comes from plants the community grows and tends in its own garden, the chagra: the yagé vine, which the Inga call ambi waska, the chagro leaf and other plants for cleansing and harmony. It is guided by the taitas and mamas (respected elders) and knowledge keepers, who learned from their own elders by word and practice.</p>\n<p>Around this medicine the community heals, teaches its young people, resolves conflicts and comes together. It does not replace Western medicine: it complements it, from the community's own understanding of health.</p>\n<p>Practicing and passing on this medicine is a right recognized by Colombia's Constitution, ILO Convention 169 and the United Nations Declaration on the Rights of Indigenous Peoples.</p>\n<h3>WHAT WE WILL BUILD</h3>\n<p>The main medicine house (ambi tambú), our ceremonial space. Spaces to prepare medicinal plants, rest, cook, meet and store sacred materials. Cared-for surroundings: a sacred fence, a garden of medicinal and native plants, paths and signs in our language. Furniture and tools for our practices.</p>\n<p>Everything is designed together with our elders, knowledge keepers and community, following our own customs. The images of the house in this campaign are preliminary architectural renderings, not the final design.</p>\n<h3>PROJECT OBJECTIVES</h3>\n<p>Our goal is to build and operate the Ambi Waska (Yagé-Chagro) as a center for preserving, practicing and passing on the cultural and medicinal legacy of the Inga people of Guineo, strengthening our identity, our own health system and respect for our territory.</p>\n<p>Recover and preserve the knowledge and practices of Inga ancestral medicine and spirituality, documenting the legacy of the community's wise women and men.</p>\n<p>Build and equip the Yagé-Chagro as a sacred and functional space for ceremonies, ancestral medical care and community gatherings.</p>\n<p>Strengthen the passing of knowledge between generations through workshops, meetings and activities for the girls, boys and young people of Guineo.</p>\n<p>Promote recognition and respect for the Inga people's own health and spiritual system, ending stigma and valuing cultural diversity.</p>\n<p>Strengthen the social fabric of the community, using the space for gathering, collective healing and peaceful conflict resolution.</p>\n<p>Establish practices of harmony with nature, linking the use of the space to caring for the territory, according to the Inga worldview.</p>\n<h3>HOW MUCH THE PROJECT COSTS</h3>\n<p>The goal of this campaign is the full project budget: COP 2,564,656,710, about US$706,344 at an exchange rate of 1 USD = 3,630.89 COP (November 27, 2026). The dollar amount is an estimate and may change with the exchange rate, platform fees and transfer costs.</p>\n<h3>HOW YOUR GIFT WILL BE USED</h3>\n<p>This is a single campaign with the full goal. The seven budget components are also the seven stages we will report on, each with the evidence that verifies it. No stage has been carried out yet.</p>\n<p>1. Land purchase: COP 450,000,000 (17.5%, about US$123,937). Three hectares in Guineo, where the space will be built. Evidence: title deed in the name of ASOINSUÑA.</p>\n<p>2. Design: COP 35,000,000 (1.4%, about US$9,640). Participatory design with elders, knowledge keepers and community, following Inga customs. Evidence: plans and design reports.</p>\n<p>3. Clearing and preparation: COP 60,000,000 (2.3%, about US$16,525). Clearing and leveling the land, following Inga customs. Evidence: photo record and delivery report.</p>\n<p>4. Construction of the main space, Ambi Tambú: COP 819,639,710 (32.0%, about US$225,741). The ceremonial house, the heart of Yagé-Chagro. Evidence: sequential photo record, construction log and handover report.</p>\n<p>5. Construction of complementary areas: COP 989,387,000 (38.6%, about US$272,492). Spaces to prepare medicinal plants, rest, cook, meet and store sacred materials. Evidence: sequential photo record, construction log and handover report.</p>\n<p>6. Preparing and caring for the surroundings: COP 135,000,000 (5.3%, about US$37,181). Sacred fence, medicinal and native plants, paths and cultural signage. Evidence: photo record and delivery report.</p>\n<p>7. Equipment: COP 75,630,000 (2.9%, about US$20,830). Furniture, tools and items for spiritual and medicinal practices. Evidence: delivery report and photo record.</p>\n<p>Total: COP 2,564,656,710 (about US$706,344).</p>\n<h3>WHO MANAGES THE FUNDS</h3>\n<p>This campaign is organized by a trusted ally who lives in the United States. The organizer creates and manages the campaign and receives the funds through GoFundMe, provided they meet all of the platform's requirements.</p>\n<p>ASOINSUÑA leads the project in Colombia together with its authorities, taitas and mamas. The association receives the funds, carries out spending with the approval of its assembly and reports on how the funds are used.</p>\n<h3>HOW DONATIONS WILL REACH COLOMBIA</h3>\n<p>GoFundMe does not send funds directly to a bank account in Colombia. That is why this campaign is run by a trusted ally in the United States.</p>\n<p>The organizer receives the funds through GoFundMe and transfers them to ASOINSUÑA through a documented route. Platform fees, transfer costs and exchange-rate differences are recorded for every transfer. ASOINSUÑA will report each transfer it receives and how the funds are used.</p>\n<h3>TRANSPARENCY</h3>\n<p>Funds pay for the land, design, construction, site preparation and equipment of the community space. No donation is a payment for ceremonies, for acquiring substances or for experiences related to yagé.</p>\n<p>The work will be followed through community evaluation gatherings (mingas) at the start, midpoint and end of construction, a weekly construction log and attendance lists. Each stage will be reported with invoices, receipts, photos and signed reports.</p>\n<h3>IMPORTANT INFORMATION</h3>\n<p>This is not a tourism or commercial campaign. It offers no ceremonies, retreats or visits in exchange for gifts, and it does not fund buying or selling medicine. We grow and care for our plants ourselves, in our own garden.</p>\n<h3>HOW YOU WILL SEE PROGRESS</h3>\n<p>Every two weeks we will post an update with a photo, our progress and the amount raised. With every transfer to Colombia, we will share the amount ASOINSUÑA received and the costs on record. At the close of each stage, we will share the evidence that verifies it.</p>\n<h3>EVERY GIFT COUNTS</h3>\n<p>It doesn't matter whether you can give $5, $10 or $20. Every gift brings us one step closer to building the Ambi Waska.</p>\n<p>And if you can't give, please share this campaign with three people who care about Indigenous peoples, nature or traditional medicine. You never know who might see it and decide to help.</p>\n<p>With your support, our elders will know they are not alone, and that their wisdom matters far beyond our territory.</p>\n<h3>THANK YOU</h3>\n<p>May good living, sumak kawsay, be with us all.</p>\n<p>With gratitude,<br>The Inga people of Guineo and ASOINSUÑA</p>",
    'org.title': 'Organizer',
    'org.organizerName': 'Trusted ally',
    'org.organizerRole': 'Organizer · United States',
    'org.beneficiaryRole': 'Beneficiary · Villagarzón, Putumayo, Colombia',
    'updates.title': 'Updates',
    'updates.empty': 'Updates will appear here once the campaign is published.',
    'support.title': 'Words of support',
    'support.empty': 'Messages from donors will appear here.',
    'footer.org': 'Asociación Indígena "Suma Ñambi" – ASOINSUÑA · Tax ID (NIT) 901959498-9 · Guineo, Villagarzón, Putumayo, Colombia · <a href="mailto:atunsamay@gmail.com">atunsamay@gmail.com</a>',
    'footer.mock': 'This page is an independent mockup: it is not GoFundMe and is not affiliated with any fundraising platform.',
    'guide.title': 'Texts and images for GoFundMe',
    'guide.lead': 'Copy each text and paste it into the field shown. Switch ES/EN at the top to copy the other version.',
    'modal.title': 'Donate to the Ambi Waska'
  };

  const UI = {
    es: {
      docTitle: 'Ayúdanos a construir el Ambi Waska · ASOINSUÑA · Pueblo Inga',
      goalOf: g => `de ${g} USD`,
      donations: n => `${n} ${n === '1' ? 'donación' : 'donaciones'}`,
      ringLabel: p => `${p} de la meta`,
      trendEmpty: 'Sé de las primeras personas en donar',
      trend: n => `${n} donaciones recientes`,
      donorsEmpty: 'Las donaciones aparecerán aquí cuando la campaña esté activa.',
      recent: 'Donación reciente',
      donateNone: '<p>La campaña todavía no está publicada en GoFundMe. Cuando se active, este botón llevará directamente a ella.</p><p>Mientras tanto, puedes compartir esta página o escribir a ASOINSUÑA: <a href="mailto:atunsamay@gmail.com">atunsamay@gmail.com</a>.</p>',
      shareCampaign: 'Compartir campaña',
      shareTitle: 'Ayúdanos a construir el Ambi Waska',
      shareText: 'Ayúdanos a construir un espacio propio donde el pueblo Inga pueda vivenciar su espiritualidad, fortalecer su medicina ancestral y enraizar sus conocimientos en las nuevas generaciones.',
      copied: 'Copiado', copiedLink: 'Enlace copiado',
      copyFail: 'No se pudo copiar. Selecciona el texto y cópialo a mano.',
      zoom: 'Ampliar imagen', copy: 'Copiar', download: 'Descargar',
      guide: d => [
        { t: 'Título (campo «Title»)', v: d.title },
        { t: 'Meta (campo «Goal»)', v: d.goal, p: 'Presupuesto completo de COP 2.564.656.710 con 1 USD = 3.630,89 COP (27 de noviembre de 2026). Revise la tasa el día en que publique.' },
        { t: 'Imágenes (portada y galería, en este orden)', images: true },
        { t: 'Historia (campo «Story»)', v: d.story, p: 'Solo títulos y párrafos.' },
        { t: 'Antes de publicar', p: 'Confirme por escrito con GoFundMe que la campaña cumple sus políticas, por su relación con la medicina ancestral y el Yagé-Chagro. Guarde la respuesta.' }
      ]
    },
    en: {
      docTitle: 'Help Build the Ambi Waska · ASOINSUÑA · Inga People',
      goalOf: g => `of ${g} USD goal`,
      donations: n => `${n} ${n === '1' ? 'donation' : 'donations'}`,
      ringLabel: p => `${p} of goal`,
      trendEmpty: 'Be one of the first to donate',
      trend: n => `${n} recent donations`,
      donorsEmpty: 'Donations will appear here once the campaign is live.',
      recent: 'Recent donation',
      donateNone: '<p>The campaign has not been published on GoFundMe yet. Once it is live, this button will take you straight to it.</p><p>Meanwhile, you can share this page or write to ASOINSUÑA: <a href="mailto:atunsamay@gmail.com">atunsamay@gmail.com</a>.</p>',
      shareCampaign: 'Share campaign',
      shareTitle: 'Help Build the Ambi Waska',
      shareText: 'Help us build a space of our own where the Inga people can live their spirituality, strengthen their ancestral medicine and root their knowledge in the next generations.',
      copied: 'Copied', copiedLink: 'Link copied',
      copyFail: 'Could not copy. Please select the text and copy it by hand.',
      zoom: 'Enlarge image', copy: 'Copy', download: 'Download',
      guide: d => [
        { t: 'Title (“Title” field)', v: d.title },
        { t: 'Goal (“Goal” field)', v: d.goal, p: 'Full budget of COP 2,564,656,710 at 1 USD = 3,630.89 COP (November 27, 2026). Check the rate on the day you publish.' },
        { t: 'Images (cover and gallery, in this order)', images: true },
        { t: 'Story (“Story” field)', v: d.story, p: 'Headings and paragraphs only.' },
        { t: 'Before publishing', p: 'Confirm in writing with GoFundMe that the campaign complies with its policies, given its connection to ancestral medicine and Yagé-Chagro. Keep their reply.' }
      ]
    }
  };

  /* ========================================================================
     4. UTILIDADES
     ======================================================================== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  let lang = 'es';
  const t = () => UI[lang];
  const fmtUSD = v => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);
  const fmtNum = v => new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-CO').format(v);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const storageGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const storageSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
  const pageUrl = () => CONFIG.PUBLIC_URL || location.href.split('#')[0];
  const openDialog = d => { if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', ''); };
  const closeDialog = d => { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); };

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* alternativa abajo */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  /* ========================================================================
     5. COMPONENTES
     ======================================================================== */
  const esCache = new Map();
  function applyLanguage(next) {
    lang = next === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    document.title = t().docTitle;
    $$('[data-i18n]').forEach(el => {
      if (!esCache.has(el)) esCache.set(el, el.innerHTML);
      const key = el.getAttribute('data-i18n');
      el.innerHTML = (lang === 'en' && I18N_EN[key] !== undefined) ? I18N_EN[key] : esCache.get(el);
    });
    $$('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    renderPanel();
    showSlide(slide, false);
    storageSet('aw-lang', lang);
  }

  /* Panel de donación */
  function renderPanel() {
    const goal = CONFIG.goalUSD;
    const pct = goal > 0 ? Math.min(100, CONFIG.raisedUSD / goal * 100) : 0;
    const pctTxt = Math.round(pct) + '%';
    $('#raised-amount').textContent = fmtUSD(CONFIG.raisedUSD);
    $('#raised-goal').textContent = t().goalOf(fmtUSD(goal));
    $('#raised-count').textContent = t().donations(fmtNum(CONFIG.donors));
    $('#ring-text').textContent = pctTxt;
    $('#ring').setAttribute('aria-label', t().ringLabel(pctTxt));
    const circ = 2 * Math.PI * 19;
    requestAnimationFrame(() => { $('#ring-fill').style.strokeDashoffset = String(circ * (1 - pct / 100)); });

    const recent = CONFIG.recentDonations.slice(0, 5);
    $('#trend-text').textContent = recent.length ? t().trend(fmtNum(CONFIG.donors)) : t().trendEmpty;
    $('#donor-list').innerHTML = recent.length
      ? recent.map(d => `<li><span class="avatar" aria-hidden="true">${esc((d.name || '?').charAt(0).toUpperCase())}</span>
          <p><span>${esc(d.name)}</span><br><strong>${fmtUSD(d.amountUSD)}</strong> · <span class="muted small">${esc(d.when || t().recent)}</span></p></li>`).join('')
      : `<li class="donor-empty">${t().donorsEmpty}</li>`;
  }

  /* Carrusel y visor */
  let slide = 0;
  function showSlide(i, fade = true) {
    slide = (i + GALLERY.length) % GALLERY.length;
    const g = GALLERY[slide];
    const img = $('#carousel-img');
    if (fade) img.classList.add('is-loading');
    img.onload = () => img.classList.remove('is-loading');
    img.src = g.src;
    img.alt = g[lang];
    if (img.complete) img.classList.remove('is-loading');
    $('#carousel-open').setAttribute('aria-label', t().zoom);
    $$('#carousel-dots button').forEach((b, k) => b.setAttribute('aria-current', String(k === slide)));
  }

  const lb = { el: null, i: 0 };
  function openLightbox(i) {
    lb.i = (i + GALLERY.length) % GALLERY.length;
    const g = GALLERY[lb.i];
    $('#lightbox-img').src = g.src;
    $('#lightbox-img').alt = g[lang];
    $('#lightbox-caption').textContent = g[lang];
    if (!lb.el.open) openDialog(lb.el);
  }

  function initCarousel() {
    $('#carousel-dots').innerHTML = GALLERY.map((g, i) =>
      `<button type="button" data-i="${i}" aria-label="${i + 1} / ${GALLERY.length}"></button>`).join('');
    $$('#carousel-dots button').forEach(b => b.addEventListener('click', () => showSlide(Number(b.dataset.i))));
    $$('.carousel-arrows .arrow').forEach(b => b.addEventListener('click', () => showSlide(slide + Number(b.dataset.step))));
    $('#carousel-open').addEventListener('click', () => openLightbox(slide));
    let x0 = null;
    const st = $('#carousel-open');
    st.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) showSlide(slide + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    lb.el = $('#lightbox');
    $('#lightbox-close').addEventListener('click', () => closeDialog(lb.el));
    $$('.lb-nav').forEach(b => b.addEventListener('click', () => openLightbox(lb.i + Number(b.dataset.step))));
    lb.el.addEventListener('click', e => { if (e.target === lb.el) closeDialog(lb.el); });
    document.addEventListener('keydown', e => {
      if (!lb.el.open) return;
      if (e.key === 'ArrowRight') openLightbox(lb.i + 1);
      if (e.key === 'ArrowLeft') openLightbox(lb.i - 1);
    });
  }

  /* Donar: lleva al enlace real de GoFundMe cuando exista */
  function openDonate() {
    if (CONFIG.GOFUNDME_URL) { window.open(CONFIG.GOFUNDME_URL, '_blank', 'noopener'); return; }
    $('#donate-body').innerHTML = t().donateNone + `<button type="button" class="btn btn-share" id="donate-share">${t().shareCampaign}</button>`;
    $('#donate-share').addEventListener('click', () => { closeDialog($('#donate-dialog')); shareCampaign(); });
    openDialog($('#donate-dialog'));
  }

  /* Compartir (API del navegador, con alternativa de copiar el enlace) */
  async function shareCampaign() {
    const url = pageUrl();
    if (navigator.share) {
      try { await navigator.share({ title: t().shareTitle, text: t().shareText, url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    toast((await copyText(url)) ? t().copiedLink : t().copyFail);
  }

  /* Historia como texto plano: títulos y párrafos separados por una línea en blanco */
  function storyText() {
    return $$('[data-i18n="story.body"] > h3, [data-i18n="story.body"] > p')
      .map(el => el.innerText.trim())
      .join('\n\n');
  }

  function openGuide() {
    const data = { title: $('.campaign-title').innerText.trim(), goal: String(CONFIG.goalUSD), story: storyText() };
    $('#guide-list').innerHTML = t().guide(data).map((it, i) => `<li>
        <h3>${esc(it.t)}</h3>
        ${it.p ? `<p>${esc(it.p)}</p>` : ''}
        ${it.v ? `<div class="guide-value" id="gv-${i}">${esc(it.v)}</div><button type="button" class="copy-btn" data-target="gv-${i}">${t().copy}</button>` : ''}
        ${it.images ? `<ol class="guide-images">${GALLERY.map(g =>
          `<li><img src="${g.src}" alt=""><a href="${g.src}" download="${g.file}">${esc(g.file)}</a></li>`).join('')}</ol>` : ''}
      </li>`).join('');
    $$('#guide-list .copy-btn').forEach(b => b.addEventListener('click', async () => {
      toast((await copyText(document.getElementById(b.dataset.target).textContent)) ? t().copied : t().copyFail);
    }));
    openDialog($('#guide'));
  }

  /* Barra fija en celulares */
  function initMobileCta() {
    const bar = $('#mobile-cta');
    const card = $('.donate-card');
    let ticking = false;
    const update = () => { ticking = false; bar.classList.toggle('is-visible', card.getBoundingClientRect().bottom < 0); };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ========================================================================
     6. ARRANQUE
     ======================================================================== */
  function init() {
    document.addEventListener('click', e => {
      if (e.target.closest('.js-donate')) { e.preventDefault(); openDonate(); return; }
      if (e.target.closest('.js-share')) { e.preventDefault(); shareCampaign(); }
    });
    $('#donate-close').addEventListener('click', () => closeDialog($('#donate-dialog')));
    $$('.js-guide').forEach(b => b.addEventListener('click', openGuide));
    $('#guide-close').addEventListener('click', () => closeDialog($('#guide')));
    [$('#donate-dialog'), $('#guide')].forEach(d => d.addEventListener('click', e => { if (e.target === d) closeDialog(d); }));
    $$('.lang-switch button').forEach(b => b.addEventListener('click', () => applyLanguage(b.dataset.lang)));

    initCarousel();
    initMobileCta();
    const urlLang = new URLSearchParams(location.search).get('lang');
    applyLanguage(urlLang || storageGet('aw-lang') || CONFIG.defaultLang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
