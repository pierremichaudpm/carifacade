'use strict';
(() => {
  const modalData = {
    // Composantes Concept
    fenetres: {
      name: 'Fenêtres animées',
      origin: '',
      desc: '<h3>Objectifs</h3><ul><li>Contribuer à l\'animation et à la mise en valeur du trottoir et de la façade du CARI St‑Laurent, en créant un point d\'intérêt visuel dynamique qui améliore la lisibilité du lieu dans l\'espace public.</li><li>Améliorer l\'expérience des usagers et des passants en offrant une interface accueillante, lisible et interactive, qui favorise le sentiment de bienvenue et l\'appropriation positive du site.</li><li>Disposer d\'un outil de communication flexible permettant de diffuser des informations sur les services, ainsi que des contenus liés aux événements et campagnes du CARI, de manière visible et actualisable en continu.</li><li>Assurer une exploitation pérenne et maîtrisée.</li></ul><h3>Avantages</h3><ul><li>Contenus visibles de jour et de nuit — Visibilité 24/7 même lorsque le centre est fermé</li><li>Équipement technique à l\'intérieur à l\'abri des intempéries</li><li>Laisse la lumière naturelle passer à 85\u00A0% durant le jour</li><li>Découpe sur mesure selon les dimensions exactes des fenêtres</li><li>Déclenchement interactif au passage des passants et des clients sur le trottoir</li><li>Adaptabilité du temps de diffusion et du contenu selon les besoins du CARI St-Laurent (événement, saison, etc.)</li><li>Faible consommation énergétique et respectueux de l\'environnement</li></ul>',
      images: []
    },
    // Artists
    pilar: {
      name: 'Pilar Macias',
      origin: 'Mexique',
      desc: 'Pilar Macias est une artiste en arts visuels originaire du Mexique, immigrée au Québec, qui travaille principalement à partir de la photographie comme matière. Elle découpe, coud et assemble des images pour les décontextualiser, créer de nouvelles formes et explorer les liens entre lieux, corps et souvenirs. Dans ses projets récents, elle dépasse le simple support photographique pour utiliser aussi l\'aluminium (durable) et les feuilles d\'arbres (fragiles), jouant sur la tension entre ancrage et vulnérabilité.<br><br>Dans ses œuvres, les images sont fragmentées puis recomposées en nouvelles formes – cartographies sensibles, silhouettes, trames – qui évoquent les déplacements, les passages et les points d\'ancrage d\'une vie entre plusieurs lieux. Elle utilise parfois des matériaux durables (comme le métal ou l\'aluminium) en dialogue avec des éléments fragiles ou organiques, créant une tension entre solidité et vulnérabilité, permanence et effacement.<br><br>Son univers visuel est habité par des notions de mémoire, de traces et de couches : chaque pièce ressemble à un palimpseste où s\'inscrivent à la fois le souvenir du pays d\'origine, la découverte d\'un nouveau territoire et le vécu du quotidien. En choisissant de vivre hors des grandes villes, Pilar Macias accorde une place centrale au paysage, à la lumière et aux rythmes de la nature, qui deviennent des partenaires de création autant que des sujets.<br><br>Sa démarche peut se lire comme une exploration poétique de la manière dont on habite un lieu : comment les expériences, les voyages et les déplacements laissent des marques, comment elles se déposent en nous et dans le paysage. En reconfigurant les images, elle propose au regardeur de revisiter ses propres souvenirs et de reconnaître, dans ces assemblages, la complexité et la beauté des identités en mouvement.',
      video: 'https://player.vimeo.com/video/304261038',
      images: [
        'assets/images/artistes/pilar/Pilar_Marcias_Pic1.jpg',
        'assets/images/artistes/pilar/Pilar_Marcias_Pic3.jpg',
        'assets/images/artistes/pilar/Pilar_Marcias_Pic4.jpg',
      ]
    },
    eunki: {
      name: 'Eunki Kim',
      origin: 'Corée du Sud',
      desc: 'Eunki Kim est une artiste visuelle et illustratrice originaire de Corée du Sud, installée à Montréal, dont le travail est profondément marqué par les thèmes du déplacement, de l\'identité et du quotidien rêvé. Elle développe un univers graphique narratif où l\'on rencontre souvent des personnages en transition, en marche, en observation, en flottement, pris entre intériorité et monde extérieur.<br><br>Son art se caractérise par une ligne sensible et une palette qui donne à ses images une atmosphère à la fois délicate et accessible. Les compositions mêlent éléments urbains, fragments de nature et détails de la vie de tous les jours (objets, gestes, postures), comme pour montrer comment les personnes habitent les lieux et comment les lieux, en retour, façonnent les personnes.<br><br>Sur le plan thématique, Eunki Kim s\'intéresse aux émotions fines : la solitude, la curiosité, la nostalgie, mais aussi la tendresse et le réconfort que l\'on trouve dans de petites scènes ordinaires. Ses images fonctionnent souvent comme de petites histoires silencieuses, ouvertes à l\'interprétation, où chacun peut projeter sa propre expérience de déplacement, d\'adaptation ou de recherche de repères.<br><br>Sa mission artistique peut se lire comme la volonté de créer des espaces visuels d\'empathie : des images qui donnent à voir la vulnérabilité sans la dramatiser, qui rendent visibles des états intérieurs souvent invisibles et qui invitent le public à reconnaître sa propre sensibilité dans celle des autres. En combinant douceur formelle et profondeur émotionnelle, Eunki Kim cherche à offrir un langage visuel simple en apparence, mais chargé de nuances, où les frontières entre ici et ailleurs, entre rêve et réalité, deviennent des zones de rencontre plutôt que de séparation.',
      images: [
        'assets/images/artistes/eunki/Eunki_Kim_pic1.jpg',
        'assets/images/artistes/eunki/Eunki_Kim_pic2.jpg',
        'assets/images/artistes/eunki/Eunki_Kim_pic3.jpg',
        'assets/images/artistes/eunki/euniki%20KIm%205.jpg',
      ]
    },
    marwan: {
      name: 'Marwan Sekkat',
      origin: 'Maroc',
      desc: 'Marwan Sekkat est un artiste interdisciplinaire franco-marocain résidant au Québec. La simulation, le vivant, le détournement, l\'erreur et l\'absurde sont au cœur de ses préoccupations.<br><br>Ses œuvres prennent souvent la forme d\'installations spatiales où se mêlent projections, dispositifs automatisés, glitch, VJing, réalité virtuelle et éléments matériels, afin de créer des environnements immersifs qui rejouent ou « simulent » des fragments de réel. En parallèle, il intègre des techniques issues de l\'artisanat – ébénisterie, travail textile, botanique, broderie marocaine – pour dissimuler ou hybrider le numérique, comme si les circuits, les algorithmes et les pixels se matérialisaient dans des objets sensibles et faits main.<br><br>Une part importante de sa recherche porte sur la transmission et la mémoire : il met en scène et fige dans le temps des souvenirs, des gestes et des motifs liés à son histoire familiale et à ses identités culturelles multiples. Son travail interroge ainsi les relations entre mémoire individuelle et mémoire collective, entre héritage colonial (France-Maroc) et nouvelles expériences vécues au Québec, dans une perspective clairement décoloniale.<br><br>En développant une grammaire visuelle et matérielle qui combine expérimentation technologique et sensibilité artisanale, Marwan Sekkat cherche à offrir au public des moments de pause et de déplacement du regard, où l\'on peut ressentir autrement le temps, la nature, les objets et les récits qui nous entourent. Son œuvre invite à habiter l\'entre-deux : entre réel et simulacre, tradition et innovation, intime et politique.',
      video: 'https://www.youtube.com/embed/La8zsz3Zi8U',
      images: [
        'assets/images/artistes/marwan/marwan_sekkat_pic1.png',
        'assets/images/artistes/marwan/marwan_sekkat_pic2.png',
        'assets/images/artistes/marwan/marwan_sekkat_pic3.png',
      ]
    },
    khosro: {
      name: 'Khosro Berahmandi',
      origin: 'Iran',
      desc: 'Khosro Berahmandi est un artiste multidisciplinaire d\'origine iranienne, installé à Montréal depuis les années 1980, dont l\'œuvre déploie un univers foisonnant, proche d\'une mythologie personnelle.<br><br>Son travail s\'inspire de l\'iconographie des miniatures iraniennes et indo-iraniennes, qu\'il transpose dans une écriture résolument contemporaine. Ses tableaux et dessins sont peuplés de figures hybrides, anthropomorphes et organiques, rassemblées en un véritable « bestiary » semi-figuratif où humains, animaux et formes végétales semblent cohabiter dans un même cosmos. Les compositions sont denses, labyrinthiques, construites par couches de motifs, de lignes et de couleurs qui invitent le regard à se perdre dans le détail.<br><br>Son art explore une cosmologie intime : un monde intérieur où se mêlent mémoire, exil, spiritualité et quête de l\'invisible. L\'artiste travaille beaucoup sur la tension entre ombre et lumière, notamment par une recherche autour du noir et des strates cachées de la couleur pour faire émerger des formes de vie « invisibles » qui germent dans l\'obscurité. Chaque œuvre fonctionne comme une carte secrète, une cartographie cachée où se tissent des « fils éternels » entre différents temps, lieux et êtres.<br><br>Au fil de plus de cinquante expositions au Canada, en Europe et aux États-Unis, Khosro Berahmandi a développé une pratique où le geste minutieux, la répétition du motif et la richesse symbolique créent une expérience quasi méditative pour le regardeur. Son parcours en exil, son engagement de longue date au sein du Festival Accès Asie et sa reconnaissance (notamment le Prix Charles-Biddle en 2022) situent son travail au croisement de la création visuelle, du dialogue interculturel et de la transmission.',
      video: 'https://www.facebook.com/plugins/video.php?height=560&href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D770795905605889&show_text=false&width=314',
      videoReel: true,
      images: [
        'assets/images/artistes/khosro/Khosro_Berah_Pic1.jpg',
        'assets/images/artistes/khosro/Khosro_Berah_Pic2.jpg',
        'assets/images/artistes/khosro/Khosro_Berah_Pic3.jpg',
      ]
    }
  };

  const film = document.getElementById('film');
  const choices = document.querySelectorAll('[data-film]');
  choices.forEach(button => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') !== 'true') {
        const path = 'assets/videos/' + button.dataset.film;
        const version = button.dataset.version ? '?v=' + button.dataset.version : '';
        film.poster = path + '.jpg' + version;
        film.src = path + '.mp4' + version;
        film.setAttribute('aria-label', button.innerText.replace(/\s+/g, ' '));
        choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      }
      film.play().catch(() => { /* Native controls remain available if playback is interrupted. */ });
    });
  });

  const dialog = document.getElementById('modal');
  const content = document.getElementById('modalContent');
  document.querySelectorAll('[data-open-modal]').forEach(button => {
    button.addEventListener('click', () => {
      const data = modalData[button.dataset.openModal];
      film.pause();
      content.innerHTML = `<h2 id="detailTitle">${data.name}</h2><p>${data.origin}</p>
        <div class="modal__desc">${data.desc}</div>`;
      dialog.setAttribute('aria-labelledby', 'detailTitle');
      if (data.images.length || data.video) {
        const gallery = document.createElement('div');
        gallery.className = 'modal__gallery';
        data.images.forEach(src => {
          const img = document.createElement('img');
          img.src = src;
          img.alt = 'Œuvre de ' + data.name;
          gallery.append(img);
        });
        if (data.video) {
          const play = document.createElement('button');
          play.textContent = 'Voir la vidéo de ' + data.name;
          play.addEventListener('click', () => {
            const player = document.createElement('iframe');
            player.src = data.video;
            player.title = 'Vidéo de ' + data.name;
            player.allowFullscreen = true;
            if (data.videoReel) player.className = 'reel';
            play.replaceWith(player);
          });
          gallery.append(play);
        }
        content.append(gallery);
      }
      dialog.showModal();
    });
  });
  document.getElementById('modalClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => content.replaceChildren());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });

  const sections = [...document.querySelectorAll('main > section')];
  const links = [...document.querySelectorAll('.mast nav a')];
  const track = document.querySelector('main');
  const synthesis = document.getElementById('synthese');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const activeIndex = () => Math.round(track.scrollLeft / track.clientWidth);
  function goToSlide(index) {
    const section = sections[index];
    if (section) section.scrollIntoView({
      block: 'nearest', inline: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  }
  function updateLocation() {
    const current = sections[activeIndex()];
    links.forEach(link => {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  track.addEventListener('scroll', updateLocation, {passive:true});
  updateLocation();

  // Preserve native horizontal gestures. A vertical wheel gesture advances
  // one slide only after all of its content has been scrolled into view.
  let wheelTimer;
  let wheelLocked = false;
  track.addEventListener('wheel', event => {
    if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const index = activeIndex();
    const slide = sections[index];
    const direction = Math.sign(event.deltaY);
    if (!wheelLocked && (direction > 0
      ? slide.scrollTop + slide.clientHeight < slide.scrollHeight - 2
      : slide.scrollTop > 2)) return;
    event.preventDefault();
    if (!wheelLocked) goToSlide(index + direction);
    wheelLocked = true;
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => { wheelLocked = false; }, 250);
  }, {passive:false});
  document.addEventListener('keydown', event => {
    if (dialog.open || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest('video, input, textarea, select')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    goToSlide(activeIndex() + (event.key === 'ArrowRight' ? 1 : -1));
  });

  const visibility = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) target.pause();
      else if (target === synthesis && !reducedMotion.matches) {
        synthesis.play().catch(() => { /* The player also offers manual playback. */ });
      }
    });
  }, {threshold:0.4});
  visibility.observe(film);
  visibility.observe(synthesis);
})();
