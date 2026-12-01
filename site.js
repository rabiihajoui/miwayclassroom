// Fill these in when ready. Empty = hidden or "coming soon".
const CONFIG = {
  windowsUrl: 'https://github.com/rabiihajoui/miwayclassroom/releases/latest/download/MI-WAY-Classroom-Setup.exe',
  releaseApi: 'https://api.github.com/repos/rabiihajoui/miwayclassroom/releases/latest',
  donateUrl: '',
  contactEmail: '',
  teacherPhoto: '/img/creator.png',
  // Teacher stories: the Google Apps Script web app link (see scripts/stories.gs). Empty = section hidden.
  storiesUrl: 'https://script.google.com/macros/s/AKfycbzds4d-KsP-LtuNuhBcqG3ZQGLf2Cqbzwt1Qq0Klfn7gugJ1lGXNwD-YiLscNY37HGQeA/exec',
  play: { en: 'en', fr: 'fr', ar: 'ar', tr: 'tr' },
  // Real class videos: put the file in website/videos/, then add { file: 'videos/class-1.mp4', poster: 'videos/class-1.jpg', caption: { en: '', fr: '', ar: '', tr: '' } }
  classClips: [],
  // Social accounts: shown in the top menu, Follow section, teacher section and footer.
  social: [
    { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@miwayclassroom' },
    { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/miwayclassroom' },
    { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595855607514' },
    { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@RabiiHajoui' },
  ],
};

const ICONS = {
  tiktok: '<path fill="currentColor" d="M16.6 3c.3 2.4 1.8 4 4.4 4.2v3.2c-1.6.1-3-.4-4.4-1.3v6.3c0 3.4-2.6 5.6-5.7 5.6S5.2 18.7 5.2 15.6c0-3.4 3-5.8 6.4-5.3v3.4c-1.6-.5-3.1.5-3.1 2 0 1.3 1 2.3 2.3 2.3 1.4 0 2.4-1 2.4-2.6V3h3.4z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.3" fill="currentColor"/>',
  facebook: '<path fill="currentColor" d="M13.5 22v-8.2h2.8l.4-3.3h-3.2V8.4c0-.9.3-1.6 1.6-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.3h2.8V22h3.4z"/>',
  youtube: '<path fill="currentColor" d="M22 8.2c-.2-1.6-1-2.7-2.6-2.9C17 5 12 5 12 5s-5 0-7.4.3C3 5.5 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.7 2.6 2.9C7 19 12 19 12 19s5 0 7.4-.3c1.6-.2 2.4-1.3 2.6-2.9.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8zM10 15V9l5.2 3L10 15z"/>',
};

document.querySelectorAll('[data-social]').forEach(box => {
  box.innerHTML = CONFIG.social.map(s => `<a class="soc soc-${s.id}" href="${s.url}" target="_blank" rel="noopener" title="${s.name}" aria-label="${s.name}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${ICONS[s.id]}</svg><span>${s.name}</span></a>`).join('');
});

const T = {
  fr: {
    nav_how: 'Comment ça marche', nav_features: 'Fonctions', nav_teacher: 'Le professeur', nav_faq: 'Questions',
    hero_h: 'Même les élèves timides <em>répondent</em>',
    hero_p: 'Chaque élève répond en direct sur son téléphone, et vous voyez qui a compris. Sans internet, sans compte, sans publicité. Gratuit pour tous les professeurs.',
    get_on: 'Disponible sur', for_laptop: 'Pour votre ordinateur',
    hero_made: 'Créée par un professeur d\'anglais au Maroc, pour les professeurs du monde entier.',
    pain1_h: 'Pas de Wi-Fi à l\'école ?', pain1_p: 'Votre téléphone ou votre ordinateur crée le réseau. Rien ne passe par internet.',
    pain2_h: 'Pas de budget ?', pain2_p: 'Gratuit pour toujours. Pas de compte, pas de pub, pas de limite d\'élèves.',
    pain3_h: 'Pas le temps ?', pain3_p: 'Des leçons prêtes pour votre manuel, ou tapez votre quiz en quelques minutes.',
    how_h: 'Prêt en 1 minute',
    s1_h: 'Activez votre point d\'accès', s1_p: 'Ou le Wi-Fi de l\'école. Internet n\'est pas nécessaire.',
    s2_h: 'Les élèves scannent un QR code', s2_p: 'Ils touchent leur nom. Rien à installer, pas de compte.',
    s3_h: 'Lancez le quiz', how_tut: '▶ Voir les tutoriels vidéo', s3_p: 'Les réponses arrivent en direct sur votre écran ou le projecteur.',
    video_cap: 'À voir : MI WAY en 30 secondes', nav_tut: 'Tutoriels',
    tut_h: 'Tutoriels vidéo', tut_p: 'Apprenez toute l\'application, pas à pas. Voix en anglais, sous-titres en anglais, français, arabe et turc.',
    tut_g1: 'Pour commencer', tut_g2: 'En classe', tut_g3: 'Avant et après la classe', tut_g4: 'Pour les élèves', tut_new: 'Nouveau', tut_laptop: '💻 Ordinateur', tut_phone: '📱 Téléphone', tut_students: 'Élèves', tut_min: 'min',
    tut_prev: 'Précédente', tut_next: 'Suivante', tut_of: 'sur', tut_vid: 'Vidéo', tut_upnext: 'Vidéo suivante', tut_play: 'Lire', tut_cancel: 'Annuler', tut_auto: 'Lire la vidéo suivante automatiquement', cls_h: 'Dans de vraies classes',
    ttt_k: 'Test · Teach · Test', ttt_h: 'Voyez qui a compris, tout de suite',
    ttt_p1: 'Le test 1 montre ce que la classe sait déjà. L\'application montre les points manqués : vous n\'enseignez que ceux-là. Le test 2 montre les progrès.',
    ttt_proof: 'En 3 semaines, une classe est passée de 42 % à 58 % sur la même compétence.',
    feat_h: 'Tout ce qu\'il faut pour un cours d\'anglais',
    f1_h: 'Prêt pour votre manuel', f1_p: 'Spotlight 1AC–3AC, Outlook, Ticket to English, Gateway et Insights. Ou créez vos leçons pour n\'importe quel manuel.',
    f2_h: 'Les élèves adorent', f2_p: 'Points, podium, sons et confettis. Chaque question existe en 4 versions : impossible de copier.',
    f3_h: 'L\'écoute et l\'oral pour tous les niveaux', f3_p: 'Une écoute pour chaque leçon et chaque unité, avec des voix naturelles, et des activités d\'oral. 3 niveaux d\'aide 🌱🌿🌳 : chaque élève participe.',
    f4_h: 'Le vocabulaire en images', f4_p: 'Des jeux de mots en classe, des fiches de mots à lire et à écouter, et des listes envoyées sur les téléphones pour réviser à la maison.',
    f5_h: 'Tous vos outils de classe', f5_p: 'Choisir un élève, absences, plan de classe, points de comportement, notes sur 20, export Excel.',
    f6_h: 'Privé par conception', f6_p: 'Tout reste sur votre appareil. Pas de cloud, pas de suivi, pas de compte élève.',
    cmp_h: 'Faite pour les vraies classes', cmp_other: 'La plupart des applis de quiz en ligne',
    cmp_r1: 'Fonctionne sans internet', cmp_r2: 'Gratuite, sans limite', cmp_limited: 'Version gratuite limitée',
    cmp_r3: 'Leçons prêtes pour les manuels marocains', cmp_r4: 'Test, teach, test avec progrès par élève', cmp_some: 'Parfois',
    cmp_r5: 'Les données restent dans votre classe',
    get_h: 'Obtenir MI WAY Classroom',
    get_android_h: 'Téléphone ou tablette Android', get_android_p: 'Votre téléphone gère la classe. Avec un projecteur ou une télé si vous en avez.', get_android_b: 'Ouvrir Google Play',
    get_win_h: 'Ordinateur Windows', get_win_p: 'Idéal avec un projecteur. Windows 10 et 11.', get_win_soon: 'Très bientôt', get_win_b: 'Télécharger pour Windows', win_ver: 'Version',
    win_help_h: 'Windows peut afficher un avertissement bleu', win_help_1: 'Cliquez sur <b>Informations complémentaires</b> (More info).', win_help_2: 'Cliquez sur <b>Exécuter quand même</b> (Run anyway).', win_help_p: 'C\'est normal pour une nouvelle appli gratuite. MI WAY Classroom est sûre.',
    get_stu_h: 'Élèves', get_stu_p: 'Rien à installer. Ils scannent le QR code en classe. Sur Android, ils peuvent aussi recevoir l\'appli gratuite MI WAY Student depuis l\'appli du professeur.',
    t_k: 'Créée par un professeur', t_h: 'Bonjour, je suis Rabii Hajoui',
    t_p1: 'Je suis professeur d\'anglais au Maroc. Mes élèves adorent les jeux de quiz, mais notre école n\'a pas de Wi-Fi. Alors j\'ai créé ma propre application, qui marche sans internet.',
    t_p2: 'Je l\'utilise chaque semaine avec mes classes, et je l\'améliore grâce aux idées des professeurs. Elle est gratuite et le restera.',
    sup_h: 'Aidez MI WAY à rester gratuite', sup_p: 'MI WAY n\'a ni publicité ni version payante. Si elle aide votre classe, un petit don l\'aide à grandir.', sup_b: 'Soutenir MI WAY',
    faq_h: 'Questions',
    q1: 'Ça marche vraiment sans internet ?', a1: 'Oui. Le point d\'accès de votre téléphone ou votre ordinateur crée un petit réseau local. Les élèves s\'y connectent. Aucune donnée mobile n\'est utilisée.',
    q2: 'C\'est vraiment gratuit ?', a2: 'Oui. Pas de pub, pas de version payante, pas de limite d\'élèves. Une seule option, la création de quiz par IA, demande votre propre clé Claude payante.',
    q3: 'De quoi les élèves ont-ils besoin ?', a3: 'D\'un téléphone avec un navigateur : Android ou iPhone. Ni appli ni compte.',
    q4: 'Je n\'utilise pas les manuels marocains. Puis-je l\'utiliser ?', a4: 'Oui. Vous pouvez taper vos propres leçons pour n\'importe quel manuel et niveau.',
    q5: 'Les données de mes élèves sont-elles protégées ?', a5: 'Tout reste sur votre appareil. Rien n\'est envoyé dans un cloud. <a href="https://sites.google.com/view/miway-classroom-privacy/home" target="_blank" rel="noopener">Politique de confidentialité</a>',
    q6: 'Ça marche sur Mac ou iPhone pour le professeur ?', a6: 'Pas encore. Le professeur a besoin d\'un téléphone Android ou d\'un ordinateur Windows. Les élèves peuvent utiliser n\'importe quel téléphone.',
    nav_stories: 'Témoignages', nav_app: 'Obtenir l\'appli',
    nav_new: 'Nouveautés', new_k: 'Nouveautés', new_ver: "Version 1.0.61 · décembre 2026", n19_h: "🔊 Trop de bruit ? La classe perd un point", n19_p: "Allumez le sonomètre depuis MI WAY Remote et activez « Retirer -1 si trop fort ». Si la classe reste au-dessus de la ligne pendant 3 secondes, chaque élève présent perd 1 point bonus. Chaque téléphone affiche un avertissement, puis un grand -1 rouge. Calme à temps ? Aucun point perdu. Au maximum 3 par jour, et vous pouvez annuler.", n17_h: "📘 Comment animer chaque jeu", n17_p: "Chaque activité et chaque jeu a une fiche pour le professeur : le but, la durée, vos étapes, les phrases à dire aux élèves, les problèmes et leurs solutions, et des idées pour les classes faibles, fortes, nombreuses ou sans téléphones. Vous hésitez ? 🤔 Quel jeu choisir ? propose des jeux selon votre temps, les téléphones et votre objectif.", n18_h: "🤖 Entraînez-vous seul, avec des conseils", n18_p: "Essayez n'importe quel jeu sur votre PC avant la classe avec 6 élèves robots : un rapide, un lent, un qui se trompe souvent, un qui ne répond jamais. Rien n'est enregistré. En classe, les premières fois, une petite ligne vous dit quoi faire maintenant, sur le PC ou sur MI WAY Remote.", n16_h: "📱 MI WAY Remote : toute la classe dans votre poche", n16_p: "Circulez dans la classe et pilotez tout depuis votre téléphone Android : tests et activités, écran noir, grands messages, minuteur, présences et points. Montrez un cahier en direct au vidéoprojecteur avec la caméra du téléphone. Les boutons de volume servent de télécommande.", n12_h: "🚫 Taboo : décrire sans les mots interdits", n12_p: "Les équipes jouent à tour de rôle. Un élève voit sur son téléphone un mot de la leçon et ses mots interdits, et le décrit ; son équipe devine à voix haute. Un élève de l'autre équipe écoute et appuie sur 🚫 Buzz. Des cartes prêtes pour chaque unité des 9 manuels.", n13_h: "🗳️ Échange d'opinions : faire changer d'avis", n13_p: "Chacun vote sur une affirmation, puis parle avec le camarade le plus proche qui a voté autrement. On vote à nouveau et on écrit sa meilleure raison. Le tableau montre qui a changé d'avis, et les meilleurs à convaincre gagnent une ⭐.", n14_h: "🤖 Parler avec Owl : un jeu de rôle avec l’IA", n14_p: "Owl, une IA sur le grand écran, joue un vendeur, un médecin ou un guichetier et parle à voix haute. Un élève à la fois lui parle avec son téléphone. À la fin, Owl donne des étoiles, un point fort et une phrase corrigée. Fonctionne aussi hors ligne.", n15_h: "🎙️ Mur des voix : écouter à la maison", n15_p: "Les élèves s'enregistrent en classe pendant 30 à 60 secondes. À la maison, chacun écoute 2 camarades et donne 👏 et un commentaire gentil et utile. Au cours suivant, le tableau montre les meilleurs commentaires.", m14: "🗣️ 4 autres activités orales : 🔎 Trouve quelqu'un qui, 🧩 Info manquante, ⏱️ Une minute et 📖 Histoire en chaîne", new_h: 'Du nouveau dans MI WAY', new_tag: 'Nouveau',
    new_lead: 'Mises à jour gratuites pour tous les professeurs. L\'appli vous propose la mise à jour toute seule.',
    n1_h: '🎧 Une écoute pour chaque leçon', n1_p: 'Une écoute pour chaque leçon et chaque unité des 9 manuels, avec des voix naturelles (voix jeunes pour les élèves). Les élèves répondent sur leur téléphone, avec l\'aide 🌱🌿🌳. Cartes de mots : touchez un mot clé pour lire et entendre son sens.',
    n10_h: '🎯 Objectifs « Je sais… » et un Test 1 au calme', n10_p: 'Les téléphones affichent l\'objectif de la leçon avant le Test 1 et après le Test 2 ; les élèves répondent 😟 🙂 😃 et le tableau montre le progrès. Le Test 1 n\'a ni points de vitesse ni podium : les élèves réfléchissent au lieu de deviner. Après le Test 2, chaque téléphone affiche « 🎉 Tu as battu ton Test 1 ! »',
    n11_h: '📖 77 histoires en 3 niveaux', n11_p: 'Une histoire prête pour chaque unité des 9 manuels : 🌱 facile, 🌿 moyen et 🌳 difficile, avec des questions. Chaque téléphone reçoit le niveau qui convient à l\'élève, et l\'appli Student la garde pour la relire à la maison, avec lecture à voix haute.',
    n8_h: '💡 Pourquoi ?, 😎 Sûr ? et 🗣 Discutez et répondez encore', n8_p: 'Après chaque réponse, le tableau montre la bonne phrase et une règle courte. Les élèves disent s\'ils étaient sûrs : vous voyez qui était sûr mais s\'est trompé. Quand la classe est partagée, chaque élève discute 1 minute avec son voisin de table, puis répond encore.',
    n9_h: '🔁 Échauffement : vous vous souvenez ?', n9_p: 'Commencez le cours par 5 questions rapides des leçons d\'il y a une semaine et de 2 semaines ou plus, surtout les points faibles de la classe, dans de nouvelles versions. Le tableau montre ce que les élèves ont retenu : « 75 % maintenant, 64 % la dernière fois ».',
    n7_h: '📝 Les contrôles continus en un clic', n7_p: 'Après chaque 2 unités, imprimez le contrôle de chaque classe : 2 pages pleines /20 (compréhension, langue, production écrite), Test A et Test B, et une page de corrigé avec un modèle de production écrite. Il teste seulement les leçons faites par la classe. Imprimez-le ou ouvrez-le dans Word.',
    n2_h: '🎮 8 nouveaux jeux de classe', n2_p: 'Imposteur, Dessine et devine, Fausse réponse, Course en équipe, Hot seat, Speed chat, Deux vérités et un mensonge, Enquête policière. Avant chaque jeu, un hibou 🦉 explique les règles, avec un tour d\'essai.',
    n3_h: '🧠 Carte des compétences', n3_p: 'Voyez chaque compétence de chaque élève sur l\'année : 🟢 acquis, 🟡 presque, 🔴 à revoir. Chaque téléphone travaille ses propres points faibles à la maison.',
    n4_h: '📱 Des mots à apprendre à la maison', n4_p: 'Envoyez à chaque élève les mots de son niveau. Il les étudie sur son téléphone, même sans internet. Avec 80 %, il monte de niveau : 🌱 → 🌿 → 🌳 → 🏆.',
    n5_h: '📒 Cahier de textes et fiches de cours', n5_p: 'L\'appli écrit chaque séance pour vous : objectifs, déroulement, notes /20, absences et remarques. Imprimez-le ou exportez-le vers Excel. Des fiches de cours avec des activités prêtes à lancer.',
    n6_h: '👨‍👩‍👧 Bulletins pour les parents', n6_p: 'Un bulletin par élève : présence, progrès, notes, compétences et conseils pour aider à la maison, en arabe. Envoyez-le sur WhatsApp en un clic, imprimez-le ou montrez-le sur le téléphone de l\'élève.',
    new_more: 'Et aussi',
    m1: '✍️ Correction de l\'écrit : l\'ordinateur trouve les fautes, vous envoyez des indices, puis une note /20',
    m2: '🗣️ Contrôle de l\'oral : les élèves lisent à voix haute, l\'ordinateur écoute (sans internet)',
    m3: '📲 Appli MI WAY Student pour Android : on l\'associe une fois, elle trouve le professeur sur n\'importe quel Wi-Fi',
    m4: 'Aa Aide à la lecture : gros texte, police pour dyslexiques, lecture à voix haute, temps en plus',
    m5: '🖨️ À imprimer : fiches, bingo, mots croisés, flashcards et diplômes avec votre signature',
    m6: '📱 MI WAY Remote pour Android : lancez les tests, pilotez le quiz, faites l\'appel et tirez un élève au sort depuis votre téléphone',
    m7: '📱 Des mots à apprendre à la maison',
    m8: '📒 Cahier de textes et fiches de cours',
    m9: '🌱 Un deuxième essai avec un indice pour les élèves en difficulté (tests à leur rythme et entraînement sur téléphone)',
    m10: '⏱ Discussions 4-3-2 : la même carte avec 3 partenaires, en 4, 3 puis 2 minutes',
    m11: '🎮 8 nouveaux jeux de classe',
    m18: '🛠 La lecture à niveaux et l’écoute continuent quand un téléphone quitte MI WAY. 🙋 Les élèves peuvent réécouter une phrase ou un mot', m17: '📌 Les élèves restent dans MI WAY : le téléphone est épinglé ou en plein écran. Un élève qui sort est bloqué jusqu’à ce que vous touchiez ✓ Laisser revenir', m12: '🧠 Carte des compétences', m13: '🔒 Comptage anonyme des utilisateurs : seulement le pays et la version, jamais de noms ni de données de classe', m15: '📱 MI WAY Remote : appairage plus facile avec 🔧 Réparer l’appairage', m16: '🔑 Le code PIN marche tant que la fenêtre est ouverte, avec 🔧 Nouveau PIN', mg1: '🏫 En classe', mg2: '🗣️ Écouter, parler, lire, écrire', mg3: '📒 Outils du professeur',
    st_k: 'Les professeurs racontent', st_h: 'Des histoires de vraies classes', st_p: 'Vous utilisez MI WAY avec vos élèves ? Racontez aux autres professeurs comment ça s\'est passé.',
    st_more: 'Voir plus de témoignages', st_less: 'Voir moins', st_open: 'Partager votre expérience', st_fh: 'Partager votre expérience',
    st_name: 'Votre nom', st_country: 'Pays', st_level: 'J\'enseigne en', st_email: 'E-mail (seulement pour répondre, jamais affiché)',
    lv1: 'Primaire', lv2: 'Collège', lv3: 'Lycée', lv4: 'Université', lv5: 'Centre de langues', lv6: 'Autre',
    st_rate: 'Votre note', st_story: 'Votre histoire', st_story_ph: 'Qu\'avez-vous fait avec MI WAY ? Comment vos élèves ont-ils réagi ?',
    st_photo: 'Photo de votre classe (facultatif)', st_photo_ok: 'J\'ai la permission de partager cette photo, et aucun enfant n\'y est reconnaissable.',
    st_note: 'Rabii lit chaque histoire avant qu\'elle apparaisse ici. Votre e-mail n\'est jamais affiché.', st_send: 'Envoyer mon histoire',
    st_sending: 'Envoi…', st_thanks: 'Merci ! Votre histoire apparaîtra ici après lecture.', st_err: 'L\'envoi n\'a pas marché. Vérifiez votre internet et réessayez.',
    st_need: 'Écrivez votre nom et une histoire (au moins 20 lettres).', st_need_ok: 'Cochez la case pour la photo, ou retirez la photo.',
    foot_made: 'Créée par', foot_articles: 'Articles pour les professeurs', foot_privacy: 'Confidentialité', foot_contact: 'Contact',
    nav_articles: 'Articles', art_k: 'Articles pour les professeurs', art_h: 'Idées et guides tirés de ma classe', art_lead: "Une aide pratique pour les professeurs d'anglais : quiz en direct sans internet, plans de cours, jeux et quiz prêts pour votre manuel.", art_books: 'Quiz gratuits pour votre manuel :', art_all: 'Voir tous les articles →',
    fol_h: 'Suivez MI WAY', fol_p: 'Une nouvelle petite vidéo chaque jour : jeux, idées et astuces pour votre classe.', t_follow: 'Suivez-moi :',
    // Pages, menu and download (Nov 2026)
    nav_home: 'Accueil',
    nav_about: 'À propos & questions',
    home_new: '🎬 21 tutoriels vidéo · 📖 Histoires en 3 niveaux · 🎯 Objectifs « Je sais… » · 🔁 Échauffement · 💡 Pourquoi ?',
    home_new_b: 'Voir les nouveautés →',
    feat_all: 'Voir toutes les fonctions →',
    cta_h: 'Gratuit pour tous les professeurs',
    cta_p: 'Sans publicité, sans compte, sans internet. Prêt en 1 minute.',
    cta_b: 'Obtenir l\'application',
    fp_p: 'Quiz en direct, jeux, écoute, expression orale, vocabulaire et tous vos outils de classe. Gratuit, et ça marche sans internet.',
    fp_gal: 'Ce que les élèves voient sur leur téléphone',
    ab_h: 'À propos de MI WAY',
    ab_p: 'Qui l\'a créée, et les réponses aux questions des professeurs.',
    dl_p: 'Gratuit, sans compte. Il vous faut un seul appareil : un ordinateur Windows ou un téléphone Android. Les élèves n\'installent rien.',
    dl_you: 'Le meilleur pour cet appareil',
    dl_tk: 'Pour le professeur',
    dl_sk: 'Pour les élèves',
    dl1_1: 'Téléchargez le fichier et ouvrez-le.',
    dl1_2: 'Suivez les étapes d\'installation. Cela prend 1 minute.',
    dl1_3: 'Activez votre point d\'accès ou le Wi-Fi et commencez la classe.',
    dl2_1: 'Installez MI WAY Classroom depuis Google Play.',
    dl2_2: 'Activez le point d\'accès de votre téléphone.',
    dl2_3: 'Les élèves scannent le QR code sur votre téléphone.',
    dl2_note: 'Vous enseignez avec un ordinateur ? <b>MI WAY Remote</b> est une application gratuite pour votre téléphone : dirigez la classe en marchant. Obtenez-la avec le QR code dans l\'application de l\'ordinateur.',
    dl3_1: 'Rejoindre le point d\'accès ou le Wi-Fi du professeur.',
    dl3_2: 'Scanner le QR code au tableau.',
    dl3_3: 'Toucher son nom et répondre.',
    dl3_b: '▶ Voir comment ça marche',
    foot_p: 'Quiz d\'anglais gratuits en direct sur les téléphones des élèves. Sans internet.',
    foot_app: 'L\'application',
    foot_help: 'Aide',
    pill_new: "21 tutoriels vidéo et des histoires à 3 niveaux",
    inst_free: "Téléchargement gratuit",
    for_phone: "Pour votre téléphone",
    get_play: "Google Play",
    inst_stu: "Les élèves n'installent rien : ils scannent un code QR.",
    inst_help: "Aide pour installer →",
    tick1: "Gratuit pour toujours",
    tick2: "Marche sans internet",
    tick3: "Sans compte, sans pub",
    chip1: "28 sur 30 ont répondu",
    chip2: "Le podium !",
    chip2s: "Points, sons, confettis",
    chip3: "Sans internet",
    chip3s: "Votre partage de connexion suffit",
    num1: "manuels prêts",
    num2: "tutoriels vidéo",
    num3: "versions de chaque question",
    num4: "internet nécessaire",
    vid_k: "En action",
    vid_h: "MI WAY en 50 secondes",
    pain_k: "Pensée pour les vraies classes",
    pain_h: "Pas de Wi-Fi, pas de budget, pas le temps ? Pas de problème.",
    how_k: "Comment ça marche",
    feat_k: "Fonctions",
    cr_role: "Professeur d'anglais au Maroc · Créateur de MI WAY Classroom",
    cr_more: "En savoir plus sur moi →",
    cta_tut: "▶ Voir comment ça marche",
  },
  ar: {
    nav_how: 'كيف يعمل', nav_features: 'المميزات', nav_teacher: 'الأستاذ', nav_faq: 'أسئلة',
    hero_h: 'حتى التلاميذ الخجولون <em>يجيبون</em>',
    hero_p: 'يجيب كل تلميذ مباشرة من هاتفه، وترى من فهم. بدون إنترنت، بدون حساب، بدون إعلانات. مجاني لكل الأساتذة.',
    get_on: 'متوفر على', for_laptop: 'لحاسوبك',
    hero_made: 'صمّمه أستاذ للغة الإنجليزية في المغرب، لأساتذة العالم.',
    pain1_h: 'لا يوجد Wi-Fi في المؤسسة؟', pain1_p: 'هاتفك أو حاسوبك يصنع الشبكة. لا شيء يمر عبر الإنترنت.',
    pain2_h: 'لا توجد ميزانية؟', pain2_p: 'مجاني دائماً. بدون حساب، بدون إعلانات، بدون حدّ لعدد التلاميذ.',
    pain3_h: 'لا يوجد وقت؟', pain3_p: 'دروس جاهزة لكتابك المدرسي، أو اكتب اختبارك في دقائق.',
    how_h: 'جاهز في دقيقة واحدة',
    s1_h: 'شغّل نقطة الاتصال', s1_p: 'أو Wi-Fi المؤسسة. لا حاجة إلى الإنترنت.',
    s2_h: 'يمسح التلاميذ رمز QR واحداً', s2_p: 'يختارون أسماءهم. بدون تثبيت تطبيق، بدون حساب.',
    s3_h: 'ابدأ الاختبار', how_tut: '▶ شاهد دروس الفيديو', s3_p: 'تصل الأجوبة مباشرة إلى شاشتك أو جهاز العرض.',
    video_cap: 'شاهد: MI WAY في 30 ثانية', nav_tut: 'دروس الفيديو',
    tut_h: 'دروس بالفيديو', tut_p: 'تعلّم التطبيق كله خطوة بخطوة. الصوت بالإنجليزية، مع ترجمة بالإنجليزية والفرنسية والعربية والتركية.',
    tut_g1: 'للبدء', tut_g2: 'في القسم', tut_g3: 'قبل الحصة وبعدها', tut_g4: 'للتلاميذ', tut_new: 'جديد', tut_laptop: '💻 حاسوب', tut_phone: '📱 هاتف', tut_students: 'للتلاميذ', tut_min: 'د',
    tut_prev: 'السابق', tut_next: 'التالي', tut_of: 'من', tut_vid: 'فيديو', tut_upnext: 'الفيديو التالي', tut_play: 'شغّل', tut_cancel: 'إلغاء', tut_auto: 'شغّل الفيديو التالي تلقائيًا', cls_h: 'في أقسام حقيقية',
    ttt_k: 'اختبار · تدريس · اختبار', ttt_h: 'اعرف من فهم، فوراً',
    ttt_p1: 'الاختبار الأول يُظهر ما يعرفه القسم. يُظهر التطبيق النقاط التي لم يفهمها التلاميذ، فتدرّسها وحدها. الاختبار الثاني يُظهر التقدّم.',
    ttt_proof: 'في 3 أسابيع، انتقل أحد الأقسام من 42% إلى 58% في نفس المهارة.',
    feat_h: 'كل ما يحتاجه درس اللغة الإنجليزية',
    f1_h: 'جاهز لكتابك المدرسي', f1_p: 'Spotlight للإعدادي، Outlook، Ticket to English، Gateway وInsights. أو أنشئ دروسك لأي كتاب.',
    f2_h: 'التلاميذ يحبّونه', f2_p: 'نقاط ومنصّة تتويج وأصوات واحتفالات. لكل سؤال 4 نسخ، فلا يمكن النقل من الجار.',
    f3_h: 'الاستماع والتعبير الشفهي لكل المستويات', f3_p: 'نشاط استماع لكل درس ولكل وحدة بأصوات طبيعية، وأنشطة شفهية. ثلاثة مستويات مساعدة 🌱🌿🌳 ليشارك كل تلميذ.',
    f4_h: 'المفردات بالصور', f4_p: 'ألعاب كلمات في القسم، وبطاقات كلمات للقراءة والاستماع، ولوائح كلمات تُرسل إلى الهواتف للمراجعة في البيت.',
    f5_h: 'كل أدوات القسم', f5_p: 'اختيار تلميذ، الغياب، خريطة الجلوس، نقاط السلوك، النقط على 20، التصدير إلى Excel.',
    f6_h: 'خصوصيتك أولاً', f6_p: 'كل شيء يبقى على جهازك. بدون سحابة، بدون تتبّع، بدون حسابات للتلاميذ.',
    cmp_h: 'مصمّم للأقسام الحقيقية', cmp_other: 'أغلب تطبيقات الاختبارات على الإنترنت',
    cmp_r1: 'يعمل بدون إنترنت', cmp_r2: 'مجاني بدون حدود', cmp_limited: 'نسخة مجانية محدودة',
    cmp_r3: 'دروس جاهزة للكتب المغربية', cmp_r4: 'اختبار، تدريس، اختبار مع تقدّم كل تلميذ', cmp_some: 'أحياناً',
    cmp_r5: 'بيانات التلاميذ تبقى في قسمك',
    get_h: 'احصل على MI WAY Classroom',
    get_android_h: 'هاتف أو لوحة أندرويد', get_android_p: 'هاتفك يدير القسم. مع جهاز عرض أو تلفاز إن وُجد.', get_android_b: 'افتح Google Play',
    get_win_h: 'حاسوب Windows', get_win_p: 'الأفضل مع جهاز عرض. Windows 10 و 11.', get_win_soon: 'قريباً جداً', get_win_b: 'تحميل لـ Windows', win_ver: 'الإصدار',
    win_help_h: 'قد يُظهر Windows تحذيراً أزرق', win_help_1: 'اضغط على <b>مزيد من المعلومات</b> (More info).', win_help_2: 'اضغط على <b>تشغيل على أي حال</b> (Run anyway).', win_help_p: 'هذا عادي بالنسبة لتطبيق مجاني جديد. MI WAY Classroom آمن.',
    get_stu_h: 'التلاميذ', get_stu_p: 'لا شيء للتثبيت. يمسحون رمز QR في القسم. يمكن لتلاميذ أندرويد أيضاً الحصول على تطبيق MI WAY Student المجاني من تطبيق الأستاذ.',
    t_k: 'من إنجاز أستاذ', t_h: 'مرحباً، أنا ربيع حجوي',
    t_p1: 'أنا أستاذ للغة الإنجليزية في المغرب. تلاميذي يحبّون ألعاب الاختبارات، لكن مؤسستنا ليس فيها Wi-Fi. فصنعت تطبيقي الخاص الذي يعمل بدون إنترنت.',
    t_p2: 'أستعمله كل أسبوع مع أقسامي، وأطوّره بأفكار الأساتذة. إنه مجاني وسيبقى مجانياً.',
    sup_h: 'ساعد MI WAY ليبقى مجانياً', sup_p: 'لا إعلانات في MI WAY ولا نسخة مدفوعة. إن ساعد قسمك، فهدية صغيرة تساعده على النمو.', sup_b: 'ادعم MI WAY',
    faq_h: 'أسئلة',
    q1: 'هل يعمل فعلاً بدون إنترنت؟', a1: 'نعم. نقطة اتصال هاتفك أو حاسوبك تصنع شبكة محلية صغيرة يتصل بها التلاميذ. لا تُستهلك بيانات الهاتف.',
    q2: 'هل هو مجاني فعلاً؟', a2: 'نعم. بدون إعلانات، بدون نسخة مدفوعة، بدون حدّ لعدد التلاميذ. خاصية اختيارية واحدة، إنشاء الاختبارات بالذكاء الاصطناعي، تحتاج مفتاح Claude مدفوعاً خاصاً بك.',
    q3: 'ماذا يحتاج التلاميذ؟', a3: 'أي هاتف فيه متصفح: أندرويد أو آيفون. بدون تطبيق وبدون حساب.',
    q4: 'لا أستعمل الكتب المغربية. هل يمكنني استعماله؟', a4: 'نعم. يمكنك كتابة دروسك لأي كتاب وأي مستوى.',
    q5: 'هل بيانات تلاميذي آمنة؟', a5: 'كل شيء يبقى على جهازك. لا شيء يُرسل إلى سحابة. <a href="https://sites.google.com/view/miway-classroom-privacy/home" target="_blank" rel="noopener">سياسة الخصوصية</a>',
    q6: 'هل يعمل على Mac أو آيفون للأستاذ؟', a6: 'ليس بعد. يحتاج الأستاذ هاتف أندرويد أو حاسوب Windows. يمكن للتلاميذ استعمال أي هاتف.',
    nav_stories: 'شهادات', nav_app: 'حمّل التطبيق',
    nav_new: 'الجديد', new_k: 'الجديد', new_ver: "الإصدار 1.0.61 · دجنبر 2026", n19_h: "🔊 ضجيج كثير؟ القسم يخسر نقطة", n19_p: "شغّل مقياس الضجيج من MI WAY Remote وفعّل «خصم نقطة عند الضجيج». إذا بقي القسم فوق الخط 3 ثوان، يخسر كل تلميذ حاضر نقطة إضافية واحدة. يظهر تنبيه على كل هاتف، ثم -1 كبيرة باللون الأحمر. هدأ القسم في الوقت؟ لا نقطة تضيع. 3 نقاط على الأكثر في اليوم، ويمكنك الإلغاء.", n17_h: "📘 كيف تنشّط كل لعبة", n17_p: "لكل نشاط ولعبة بطاقة للأستاذ: الهدف، المدة، خطواتك، الجمل التي تقولها للتلاميذ، المشاكل وحلولها، وأفكار للأقسام الضعيفة والقوية والمكتظة أو بدون هواتف. لست متأكداً؟ 🤔 أي لعبة أختار؟ يقترح ألعاباً حسب وقتك والهواتف وهدفك.", n18_h: "🤖 تدرّب وحدك، مع نصائح أثناء اللعب", n18_p: "جرّب أي لعبة على حاسوبك قبل الحصة مع 6 تلاميذ روبوت: واحد سريع، وواحد بطيء، وواحد يخطئ كثيراً، وواحد لا يجيب أبداً. لا يُحفظ أي شيء. في القسم، في المرات الأولى، يخبرك سطر قصير بما تفعله الآن، على الحاسوب أو على MI WAY Remote.", n16_h: "📱 MI WAY Remote: القسم كله في جيبك", n16_p: "تجوّل في القسم وتحكّم في كل شيء من هاتفك الأندرويد: الاختبارات والأنشطة، شاشة سوداء، رسائل كبيرة، مؤقّت، الحضور والنقاط. اعرض دفترًا مباشرة على جهاز العرض بكاميرا الهاتف. أزرار الصوت تعمل كجهاز تحكّم.", n12_h: "🚫 تابو: صِف دون الكلمات الممنوعة", n12_p: "تتناوب الفرق. يرى تلميذ على هاتفه كلمة من الدرس وكلماتها الممنوعة ويصفها، وفريقه يخمّن بصوت عالٍ. تلميذ من الفريق الآخر يستمع ويضغط 🚫 Buzz. بطاقات جاهزة لكل وحدة من الكتب التسعة.", n13_h: "🗳️ تبادل الآراء: غيّر رأي زميلك", n13_p: "يصوّت الجميع على عبارة، ثم يتحدث كل تلميذ مع أقرب زميل صوّت بشكل مختلف. يصوّتون مرة أخرى ويكتبون أفضل سبب. تُظهر السبورة من غيّر رأيه، ويفوز أفضل المقنعين بـ ⭐.", n14_h: "🤖 تحدّث مع Owl: لعب أدوار مع الذكاء الاصطناعي", n14_p: "Owl ذكاء اصطناعي على الشاشة الكبيرة، يلعب دور بائع أو طبيب أو بائع تذاكر ويتكلم بصوت مسموع. يتحدث معه تلميذ واحد في كل مرة عبر هاتفه. في النهاية يعطي Owl نجومًا ونقطة قوة وجملة مصحّحة. يعمل أيضًا دون إنترنت.", n15_h: "🎙️ جدار الأصوات: الاستماع في البيت", n15_p: "يسجّل التلاميذ أنفسهم في القسم لمدة 30 إلى 60 ثانية. في البيت، يستمع كل واحد إلى زميلين ويعطي 👏 وتعليقًا لطيفًا ومفيدًا. في الحصة التالية تعرض السبورة أفضل التعليقات.", m14: "🗣️ 4 أنشطة شفهية أخرى: 🔎 ابحث عن شخص، 🧩 فجوة المعلومات، ⏱️ دقيقة واحدة و📖 سلسلة القصة", new_h: 'جديد MI WAY', new_tag: 'جديد',
    new_lead: 'تحديثات مجانية لكل الأساتذة. التطبيق يقترح عليك التحديث تلقائياً.',
    n1_h: '🎧 نشاط استماع لكل درس', n1_p: 'نشاط استماع لكل درس ولكل وحدة في الكتب التسعة، بأصوات طبيعية (أصوات شابة للتلاميذ). يجيب التلاميذ على هواتفهم مع مساعدة 🌱🌿🌳. بطاقات الكلمات: المس كلمة مهمة لتقرأ معناها وتسمعه.',
    n10_h: '🎯 أهداف «أستطيع…» واختبار أول هادئ', n10_p: 'تعرض الهواتف هدف الدرس قبل الاختبار الأول وبعد الاختبار الثاني؛ يقيّمه التلاميذ 😟 🙂 😃 وتعرض السبورة التقدم. الاختبار الأول بلا نقاط سرعة ولا منصة تتويج، فيفكر التلاميذ بدل التخمين. بعد الاختبار الثاني، يعرض كل هاتف «🎉 تفوقت على اختبارك الأول!»',
    n11_h: '📖 77 قصة بثلاثة مستويات', n11_p: 'قصة جاهزة لكل وحدة في الكتب التسعة: 🌱 سهل، 🌿 متوسط و🌳 صعب، مع أسئلة. يحصل كل هاتف على المستوى المناسب للتلميذ، ويحتفظ بها تطبيق Student لإعادة قراءتها في البيت، مع القراءة بصوت عالٍ.',
    n8_h: '💡 لماذا؟ و😎 هل أنت متأكد؟ و🗣 ناقش وأجب مرة أخرى', n8_p: 'بعد كل جواب، تعرض السبورة الجملة الصحيحة وقاعدة قصيرة. يقول التلاميذ هل كانوا متأكدين، فترى من كان متأكدًا لكنه أخطأ. وعندما تنقسم أجوبة القسم، يناقش كل تلميذ زميله في الطاولة لمدة دقيقة ثم يجيب مرة أخرى.',
    n9_h: '🔁 تسخين: هل تتذكرون؟', n9_p: 'ابدأ الحصة بـ5 أسئلة سريعة من دروس الأسبوع الماضي ومن أسبوعين أو أكثر، خاصة نقاط ضعف القسم، بصيغ جديدة. تعرض السبورة ما تذكّره التلاميذ: «75% الآن، كانت 64% في المرة السابقة».',
    n7_h: '📝 فروض المراقبة المستمرة بنقرة واحدة', n7_p: 'بعد كل وحدتين، اطبع فرض كل قسم: صفحتان كاملتان على 20 (الفهم، اللغة، التعبير الكتابي)، نسخة A ونسخة B، وصفحة تصحيح مع نموذج للتعبير الكتابي. يختبر فقط الدروس التي أنجزها القسم. اطبعه أو افتحه في Word.',
    n2_h: '🎮 8 ألعاب جديدة للقسم', n2_p: 'المحتال، ارسم وخمّن، الجواب المزيف، سباق الفرق، الكرسي الساخن، المحادثة السريعة، حقيقتان وكذبة، لغز المحقق. قبل كل لعبة، تشرح البومة 🦉 طريقة اللعب مع جولة تجريبية.',
    n3_h: '🧠 خريطة المهارات', n3_p: 'شاهد كل مهارة لكل تلميذ خلال السنة: 🟢 جيد، 🟡 تقريباً، 🔴 يحتاج مساعدة. كل هاتف يتمرن على نقاط ضعفه في البيت.',
    n4_h: '📱 كلمات للتعلم في البيت', n4_p: 'أرسل لكل تلميذ كلمات مستواه. يتعلمها على هاتفه حتى بدون إنترنت. عند 80% يرتقي: 🌱 ← 🌿 ← 🌳 ← 🏆.',
    n5_h: '📒 دفتر النصوص وجذاذات الدروس', n5_p: 'التطبيق يكتب كل حصة بدلاً عنك: الأهداف، ما أُنجز، النقط على 20، الغياب والملاحظات. اطبعه أو صدّره إلى Excel. جذاذات ذكية بأنشطة جاهزة للانطلاق.',
    n6_h: '👨‍👩‍👧 تقارير لأولياء الأمور', n6_p: 'تقرير لكل تلميذ: الحضور، التقدم، النقط، المهارات وكيفية المساعدة في البيت، بالعربية. أرسله على واتساب بنقرة، أو اطبعه، أو اعرضه على هاتف التلميذ.',
    new_more: 'وأيضاً',
    m1: '✍️ تصحيح التعبير الكتابي: الحاسوب يجد الأخطاء، ترسل تلميحات، ثم نقطة على 20',
    m2: '🗣️ تقييم النطق: يقرأ التلاميذ بصوت عالٍ والحاسوب يستمع (بدون إنترنت)',
    m3: '📲 تطبيق MI WAY Student لأندرويد: اربطه مرة واحدة فيجد الأستاذ على أي شبكة Wi-Fi',
    m4: 'Aa مساعدة القراءة: خط كبير، خط لعسر القراءة، قراءة بصوت عالٍ، وقت إضافي',
    m5: '🖨️ للطباعة: أوراق عمل، بينغو، كلمات متقاطعة، بطاقات وشهادات بتوقيعك',
    m6: '📱 تطبيق MI WAY Remote لأندرويد: ابدأ الاختبارات، تحكّم في سير الاختبار، سجّل الحضور واختر تلميذًا عشوائيًا من هاتفك',
    m7: '📱 كلمات للتعلم في البيت',
    m8: '📒 دفتر النصوص وجذاذات الدروس',
    m9: '🌱 محاولة ثانية مع تلميح للتلاميذ الذين يحتاجون إلى مساعدة (اختبارات بإيقاعهم والتدريب على الهاتف)',
    m10: '⏱ محادثات 4-3-2: نفس البطاقة مع 3 شركاء، في 4 ثم 3 ثم دقيقتين',
    m11: '🎮 8 ألعاب جديدة للقسم',
    m18: '🛠 القراءة بالمستويات والاستماع يستمران عندما يغادر هاتف MI WAY. 🙋 يمكن للتلاميذ طلب سماع جملة أو كلمة مرة أخرى', m17: '📌 يبقى التلاميذ داخل MI WAY: الهاتف مثبّت أو بملء الشاشة. التلميذ الذي يخرج يُقفل هاتفه حتى تضغط ✓ السماح بالعودة', m12: '🧠 خريطة المهارات', m13: '🔒 عدّ مجهول للمستخدمين: البلد والإصدار فقط، بدون أسماء أو بيانات القسم', m15: '📱 MI WAY Remote: ربط أسهل للهاتف مع 🔧 إصلاح الربط', m16: '🔑 الرمز PIN يعمل ما دامت النافذة مفتوحة، مع زر 🔧 رمز جديد', mg1: '🏫 في القسم', mg2: '🗣️ الاستماع والتحدث والقراءة والكتابة', mg3: '📒 أدوات الأستاذ',
    st_k: 'الأساتذة يحكون', st_h: 'قصص من أقسام حقيقية', st_p: 'هل تستعمل MI WAY مع تلاميذك؟ احكِ للأساتذة الآخرين كيف كانت التجربة.',
    st_more: 'عرض قصص أخرى', st_less: 'عرض أقل', st_open: 'شارك تجربتك', st_fh: 'شارك تجربتك',
    st_name: 'اسمك', st_country: 'البلد', st_level: 'أدرّس في', st_email: 'البريد الإلكتروني (للرد فقط، لا يُعرض أبداً)',
    lv1: 'الابتدائي', lv2: 'الإعدادي', lv3: 'الثانوي', lv4: 'الجامعة', lv5: 'مركز لغات', lv6: 'آخر',
    st_rate: 'تقييمك', st_story: 'قصتك', st_story_ph: 'ماذا فعلت بـ MI WAY؟ كيف كان تفاعل تلاميذك؟',
    st_photo: 'صورة قسمك (اختياري)', st_photo_ok: 'لدي إذن بمشاركة هذه الصورة، ولا يمكن التعرف على أي طفل فيها.',
    st_note: 'يقرأ ربيع كل قصة قبل ظهورها هنا. بريدك الإلكتروني لا يُعرض أبداً.', st_send: 'أرسل قصتي',
    st_sending: 'جارٍ الإرسال…', st_thanks: 'شكراً! ستظهر قصتك هنا بعد قراءتها.', st_err: 'لم ينجح الإرسال. تحقق من الإنترنت وحاول مجدداً.',
    st_need: 'اكتب اسمك وقصة (20 حرفاً على الأقل).', st_need_ok: 'ضع علامة في خانة الصورة، أو احذف الصورة.',
    foot_made: 'من إنجاز', foot_articles: 'مقالات للأساتذة', foot_privacy: 'الخصوصية', foot_contact: 'اتصل بنا',
    nav_articles: 'مقالات', art_k: 'مقالات للأساتذة', art_h: 'أفكار وأدلة من قسمي', art_lead: 'مساعدة عملية لأساتذة الإنجليزية: اختبارات مباشرة بدون إنترنت، جذاذات، ألعاب، واختبارات جاهزة لكتابك المدرسي.', art_books: 'اختبارات مجانية لكتابك المدرسي:', art_all: 'كل المقالات ←',
    fol_h: 'تابعوا MI WAY', fol_p: 'فيديو قصير جديد كل يوم: ألعاب وأفكار ونصائح لقسمك.', t_follow: 'تابعوني:',
    // Pages, menu and download (Nov 2026)
    nav_home: 'الرئيسية',
    nav_about: 'من نحن وأسئلة',
    home_new: '🎬 21 درس فيديو · 📖 قصص بثلاثة مستويات · 🎯 أهداف «أستطيع…» · 🔁 تسخين · 💡 لماذا؟',
    home_new_b: 'شاهد الجديد ←',
    feat_all: 'كل المميزات ←',
    cta_h: 'مجاني لكل الأساتذة',
    cta_p: 'بدون إعلانات، بدون حسابات، بدون إنترنت. جاهز في دقيقة واحدة.',
    cta_b: 'حمّل التطبيق',
    fp_p: 'اختبارات مباشرة، ألعاب، استماع، تعبير شفهي، مفردات وكل أدوات القسم. مجاني ويعمل بدون إنترنت.',
    fp_gal: 'ما يراه التلاميذ على هواتفهم',
    ab_h: 'عن MI WAY',
    ab_p: 'من صنعه، وأجوبة على أسئلة الأساتذة.',
    dl_p: 'مجاني وبدون حساب. تحتاج جهازًا واحدًا فقط: حاسوب Windows أو هاتف Android. التلاميذ لا يثبّتون أي شيء.',
    dl_you: 'الأنسب لهذا الجهاز',
    dl_tk: 'للأستاذ',
    dl_sk: 'للتلاميذ',
    dl1_1: 'حمّل الملف وافتحه.',
    dl1_2: 'اتبع خطوات التثبيت. يستغرق ذلك دقيقة واحدة.',
    dl1_3: 'شغّل نقطة الاتصال أو الـ Wi-Fi وابدأ الحصة.',
    dl2_1: 'ثبّت MI WAY Classroom من Google Play.',
    dl2_2: 'شغّل نقطة الاتصال في هاتفك.',
    dl2_3: 'التلاميذ يمسحون رمز QR على هاتفك.',
    dl2_note: 'تدرّس بالحاسوب؟ <b>MI WAY Remote</b> تطبيق مجاني لهاتفك: سيّر الحصة وأنت تتجول في القسم. حمّله من رمز QR داخل تطبيق الحاسوب.',
    dl3_1: 'الاتصال بنقطة اتصال الأستاذ أو الـ Wi-Fi.',
    dl3_2: 'مسح رمز QR على السبورة.',
    dl3_3: 'الضغط على الاسم والإجابة.',
    dl3_b: '▶ شاهد كيف يعمل',
    foot_p: 'اختبارات إنجليزية مجانية ومباشرة على هواتف التلاميذ. بدون إنترنت.',
    foot_app: 'التطبيق',
    foot_help: 'مساعدة',
    pill_new: "21 درسًا بالفيديو وقصص بثلاثة مستويات",
    inst_free: "تحميل مجاني",
    for_phone: "لهاتفك",
    get_play: "Google Play",
    inst_stu: "التلاميذ لا يثبّتون شيئًا: يمسحون رمز QR فقط.",
    inst_help: "مساعدة في التثبيت ←",
    tick1: "مجاني للأبد",
    tick2: "يعمل بدون إنترنت",
    tick3: "بدون حسابات ولا إعلانات",
    chip1: "أجاب 28 من 30",
    chip2: "وقت المنصّة!",
    chip2s: "نقاط، أصوات، احتفال",
    chip3: "بدون إنترنت",
    chip3s: "نقطة اتصال هاتفك تكفي",
    num1: "كتب مدرسية جاهزة",
    num2: "دروس بالفيديو",
    num3: "نسخ لكل سؤال",
    num4: "إنترنت مطلوب",
    vid_k: "شاهده يعمل",
    vid_h: "MI WAY في 50 ثانية",
    pain_k: "مصمَّم للأقسام الحقيقية",
    pain_h: "لا Wi-Fi، لا ميزانية، لا وقت؟ لا مشكلة.",
    how_k: "كيف يعمل",
    feat_k: "المميزات",
    cr_role: "أستاذ اللغة الإنجليزية في المغرب · مُنشئ MI WAY Classroom",
    cr_more: "المزيد عني ←",
    cta_tut: "▶ شاهد كيف يعمل",
  },
  tr: {
    nav_how: 'Nasıl çalışır', nav_features: 'Özellikler', nav_teacher: 'Öğretmen', nav_faq: 'Sorular',
    hero_h: 'Sessiz öğrenciler bile <em>cevap veriyor</em>',
    hero_p: 'Her öğrenci kendi telefonundan canlı cevap verir, kimin anladığını görürsünüz. İnternet yok, hesap yok, reklam yok. Tüm öğretmenler için ücretsiz.',
    get_on: 'Şuradan edinin:', for_laptop: 'Bilgisayarınız için',
    hero_made: 'Fas\'ta bir İngilizce öğretmeni tarafından, dünyanın her yerindeki öğretmenler için yapıldı.',
    app_lang: 'Uygulama İngilizcedir ve İngilizce dersleri için yapılmıştır.',
    pain1_h: 'Okulda Wi-Fi yok mu?', pain1_p: 'Ağı telefonunuz veya bilgisayarınız kurar. Hiçbir şey internetten geçmez.',
    pain2_h: 'Bütçe yok mu?', pain2_p: 'Sonsuza dek ücretsiz. Hesap yok, reklam yok, öğrenci sınırı yok.',
    pain3_h: 'Zaman yok mu?', pain3_p: 'Ders kitabınız için hazır dersler. Ya da kendi testinizi birkaç dakikada yazın.',
    how_h: '1 dakikada hazır',
    s1_h: 'Mobil erişim noktanızı açın', s1_p: 'Ya da okulun Wi-Fi\'ını kullanın. İnternet gerekmez.',
    s2_h: 'Öğrenciler QR kodu okutur', s2_p: 'Adlarına dokunurlar. Kurulacak bir şey yok, hesap yok.',
    s3_h: 'Testi başlatın', how_tut: '▶ Eğitim videolarını izleyin', s3_p: 'Cevaplar ekranınıza veya projeksiyona canlı olarak gelir.',
    video_cap: 'İzleyin: 30 saniyede MI WAY', nav_tut: 'Eğitim videoları',
    tut_h: 'Eğitim videoları', tut_p: 'Tüm uygulamayı adım adım öğrenin. Ses İngilizce; İngilizce, Fransızca, Arapça ve Türkçe altyazılı.',
    tut_g1: 'Buradan başlayın', tut_g2: 'Sınıfta', tut_g3: 'Dersten önce ve sonra', tut_g4: 'Öğrenciler için', tut_new: 'Yeni', tut_laptop: '💻 Bilgisayar', tut_phone: '📱 Telefon', tut_students: 'Öğrenciler', tut_min: 'dk',
    tut_prev: 'Önceki', tut_next: 'Sonraki', tut_of: '/', tut_vid: 'Video', tut_upnext: 'Sıradaki video', tut_play: 'Şimdi oynat', tut_cancel: 'İptal', tut_auto: 'Sıradaki videoyu otomatik oynat', cls_h: 'Gerçek sınıflarda',
    ttt_k: 'Test · Teach · Test', ttt_h: 'Kimin anladığını hemen görün',
    ttt_p1: '1. test, sınıfın neyi zaten bildiğini gösterir. Uygulama kaçırılan noktaları gösterir: sadece onları öğretirsiniz. 2. test ilerlemeyi gösterir.',
    ttt_proof: 'Bir sınıf, aynı beceride 3 haftada %42\'den %58\'e çıktı.',
    feat_h: 'Bir İngilizce dersi için gereken her şey',
    f1_h: 'Ders kitabınıza hazır', f1_p: 'Spotlight 1AC–3AC, Outlook, Ticket to English, Gateway ve Insights. Ya da herhangi bir ders kitabı için kendi derslerinizi oluşturun.',
    f2_h: 'Öğrenciler çok seviyor', f2_p: 'Puanlar, kürsü, sesler ve konfeti. Her sorunun 4 farklı hâli var: kopya çekmek imkânsız.',
    f3_h: 'Her seviyeye dinleme ve konuşma', f3_p: 'Her ders ve her ünite için doğal seslerle bir dinleme ve konuşma etkinlikleri. 3 yardım seviyesi 🌱🌿🌳: her öğrenci katılır.',
    f4_h: 'Resimlerle kelime', f4_p: 'Sınıfta kelime oyunları, okunup dinlenebilen kelime kartları ve evde tekrar için telefonlara gönderilen listeler.',
    f5_h: 'Tüm sınıf araçlarınız', f5_p: 'Rastgele öğrenci seçme, yoklama, oturma planı, davranış puanları, 20 üzerinden notlar, Excel\'e aktarma.',
    f6_h: 'Baştan gizlilik odaklı', f6_p: 'Her şey cihazınızda kalır. Bulut yok, takip yok, öğrenci hesabı yok.',
    cmp_h: 'Gerçek sınıflar için yapıldı', cmp_other: 'Çoğu çevrim içi test uygulaması',
    cmp_r1: 'İnternetsiz çalışır', cmp_r2: 'Ücretsiz, sınırsız', cmp_limited: 'Sınırlı ücretsiz sürüm',
    cmp_r3: 'Fas ders kitapları için hazır dersler', cmp_r4: 'Test, teach, test ve öğrenci başına ilerleme', cmp_some: 'Bazen',
    cmp_r5: 'Veriler sınıfınızda kalır',
    get_h: 'MI WAY Classroom\'u edinin',
    get_android_h: 'Android telefon veya tablet', get_android_p: 'Sınıfı telefonunuz yönetir. Varsa projeksiyon veya televizyonla.', get_android_b: 'Google Play\'i aç',
    get_win_h: 'Windows bilgisayar', get_win_p: 'Projeksiyonla en iyisi. Windows 10 ve 11.', get_win_soon: 'Çok yakında', get_win_b: 'Windows için indir', win_ver: 'Sürüm',
    win_help_h: 'Windows mavi bir uyarı gösterebilir', win_help_1: '<b>Ek bilgi</b> (More info) düğmesine tıklayın.', win_help_2: '<b>Yine de çalıştır</b> (Run anyway) düğmesine tıklayın.', win_help_p: 'Yeni ve ücretsiz bir uygulama için bu normaldir. MI WAY Classroom güvenlidir.',
    get_stu_h: 'Öğrenciler', get_stu_p: 'Kurulacak bir şey yok. Sınıfta QR kodu okuturlar. Android kullanan öğrenciler ücretsiz MI WAY Student uygulamasını öğretmenin uygulamasından da alabilir.',
    t_k: 'Bir öğretmen tarafından yapıldı', t_h: 'Merhaba, ben Rabii Hajoui',
    t_p1: 'Fas\'ta İngilizce öğretmeniyim. Öğrencilerim test oyunlarını çok seviyor ama okulumuzda Wi-Fi yok. Ben de internetsiz çalışan kendi uygulamamı yaptım.',
    t_p2: 'Onu her hafta sınıflarımla kullanıyorum ve öğretmenlerin fikirleriyle geliştiriyorum. Ücretsizdir ve hep öyle kalacak.',
    sup_h: 'MI WAY\'in ücretsiz kalmasına yardım edin', sup_p: 'MI WAY\'de reklam ve ücretli sürüm yok. Sınıfınıza yardımcı oluyorsa, küçük bir bağış büyümesine yardım eder.', sup_b: 'MI WAY\'i destekle',
    faq_h: 'Sorular',
    q1: 'Gerçekten internetsiz çalışıyor mu?', a1: 'Evet. Telefonunuzun mobil erişim noktası veya bilgisayarınız küçük bir yerel ağ kurar. Öğrenciler ona bağlanır. Mobil veri kullanılmaz.',
    q2: 'Gerçekten ücretsiz mi?', a2: 'Evet. Reklam yok, ücretli sürüm yok, öğrenci sınırı yok. Sadece bir seçenek, yapay zekâ ile test hazırlama, size ait ücretli bir Claude anahtarı ister.',
    q3: 'Öğrencilerin neye ihtiyacı var?', a3: 'Tarayıcısı olan bir telefona: Android veya iPhone. Uygulama ya da hesap gerekmez.',
    q4: 'Fas ders kitaplarını kullanmıyorum. Yine de kullanabilir miyim?', a4: 'Evet. Herhangi bir ders kitabı ve seviye için kendi derslerinizi yazabilirsiniz.',
    q5: 'Öğrencilerimin verileri güvende mi?', a5: 'Her şey cihazınızda kalır. Hiçbir şey buluta gönderilmez. <a href="https://sites.google.com/view/miway-classroom-privacy/home" target="_blank" rel="noopener">Gizlilik politikası</a>',
    q6: 'Öğretmen için Mac veya iPhone\'da çalışıyor mu?', a6: 'Henüz değil. Öğretmenin bir Android telefona veya Windows bilgisayara ihtiyacı var. Öğrenciler her telefonu kullanabilir.',
    nav_stories: 'Öğretmen hikâyeleri', nav_app: 'Uygulamayı edinin',
    nav_new: 'Yenilikler', new_k: 'Yenilikler', new_ver: "Sürüm 1.0.61 · Aralık 2026", n19_h: "🔊 Çok mu gürültü? Sınıf bir puan kaybeder", n19_p: "Gürültü ölçeri MI WAY Remote'tan açın ve “Çok gürültüde -1 al” anahtarını açın. Sınıf 3 saniye çizginin üstünde kalırsa, gelen her öğrenci 1 bonus puan kaybeder. Her telefonda önce bir uyarı, sonra büyük kırmızı bir -1 çıkar. Zamanında sustular mı? Puan gitmez. Günde en fazla 3, ve geri alabilirsiniz.", n17_h: "📘 Her oyun nasıl yönetilir", n17_p: "Her etkinlik ve oyunun öğretmen için bir kartı var: amaç, süre, adımlarınız, öğrencilere söyleyeceğiniz cümleler, sorunlar ve çözümleri, zayıf, güçlü, kalabalık veya telefonsuz sınıflar için fikirler. Emin değil misiniz? 🤔 Hangi oyunu oynamalıyım? zamanınıza, telefonlara ve hedefinize göre oyun önerir.", n18_h: "🤖 Tek başınıza deneyin, oyun ipuçlarıyla", n18_p: "Dersten önce herhangi bir oyunu dizüstü bilgisayarınızda 6 robot öğrenciyle deneyin: biri hızlı, biri yavaş, biri sık yanılır, biri hiç cevap vermez. Hiçbir şey kaydedilmez. Sınıfta, ilk seferlerde kısa bir satır şimdi ne yapacağınızı söyler: bilgisayarda veya MI WAY Remote'ta.", n16_h: "📱 MI WAY Remote: tüm sınıf cebinizde", n16_p: "Sınıfta dolaşın ve her şeyi Android telefonunuzdan yönetin: testler ve etkinlikler, siyah ekran, büyük mesajlar, zamanlayıcı, yoklama ve puanlar. Telefon kamerasıyla bir defteri projeksiyonda canlı gösterin. Ses tuşları kumanda olur.", n12_h: "🚫 Tabu: yasak kelimeleri söylemeden anlat", n12_p: "Takımlar sırayla oynar. Bir öğrenci telefonunda dersten bir kelimeyi ve yasak kelimelerini görür ve anlatır; takımı yüksek sesle tahmin eder. Diğer takımdan bir öğrenci dinler ve 🚫 Buzz’a basar. 9 kitabın her ünitesi için hazır kartlar.", n13_h: "🗳️ Fikir değiş tokuşu: bir fikri değiştir", n13_p: "Herkes bir ifade için oy verir, sonra farklı oy veren en yakın sınıf arkadaşıyla konuşur. Tekrar oy verir ve en iyi gerekçesini yazar. Tahta kimin fikrini değiştirdiğini gösterir; en iyi ikna edenler ⭐ kazanır.", n14_h: "🤖 Owl ile konuş: yapay zekâyla rol yapma", n14_p: "Büyük ekrandaki yapay zekâ Owl; satıcı, doktor ya da gişe görevlisi olur ve sesli konuşur. Her seferinde bir öğrenci telefonuyla konuşur. Sonunda Owl yıldız, iyi yapılan bir şey ve düzeltilmiş bir cümle verir. İnternetsiz de çalışır.", n15_h: "🎙️ Ses duvarı: evde dinle", n15_p: "Öğrenciler sınıfta 30–60 saniye kendilerini kaydeder. Evde her biri 2 arkadaşını dinler ve 👏 ile nazik, faydalı bir yorum yapar. Sonraki derste tahta en iyi yorumları gösterir.", m14: "🗣️ 4 konuşma etkinliği daha: 🔎 Şunu yapan birini bul, 🧩 Bilgi boşluğu, ⏱️ Bir dakika ve 📖 Hikâye zinciri", new_h: 'MI WAY\'de yeni neler var', new_tag: 'Yeni',
    new_lead: 'Tüm öğretmenler için ücretsiz güncellemeler. Uygulama güncellemeyi size kendisi önerir.',
    n1_h: '🎧 Her ders için bir dinleme', n1_p: '9 ders kitabının her dersi ve ünitesi için doğal seslerle bir dinleme (öğrenci karakterleri için genç sesler). Öğrenciler telefonlarından, 🌱🌿🌳 yardımıyla cevaplar. Kelime kartları: anlamını okumak ve duymak için bir anahtar kelimeye dokunun.',
    n10_h: '🎯 "Yapabilirim…" hedefleri ve sakin bir Test 1', n10_p: 'Telefonlar dersin hedefini Test 1\'den önce ve Test 2\'den sonra gösterir; öğrenciler 😟 🙂 😃 ile değerlendirir ve tahta değişimi gösterir. Test 1\'de hız puanı ve kürsü yoktur; öğrenciler tahmin etmek yerine düşünür. Test 2\'den sonra her telefon "🎉 Test 1\'ini geçtin!" der.',
    n11_h: '📖 3 seviyede 77 hikâye', n11_p: '9 kitabın her ünitesi için hazır bir hikâye: 🌱 kolay, 🌿 orta ve 🌳 zor, sorularıyla. Her telefon öğrenciye uygun seviyeyi alır; Student uygulaması evde tekrar okumak için sesli okumayla saklar.',
    n8_h: '💡 Neden?, 😎 Ne kadar eminsin? ve 🗣 Konuş ve tekrar cevapla', n8_p: 'Her cevaptan sonra tahtada doğru cümle ve kısa bir kural görünür. Öğrenciler ne kadar emin olduklarını söyler; emin olup yanılanları görürsünüz. Cevaplar bölündüğünde öğrenciler 1 dakika sıra arkadaşıyla konuşur ve tekrar cevaplar.',
    n9_h: '🔁 Isınma: hatırlıyor musunuz?', n9_p: 'Derse 1 hafta ve 2 hafta veya daha önceki derslerden 5 hızlı soruyla başlayın: çoğunlukla sınıfın zayıf becerileri, yeni sürümlerle. Tahta öğrencilerin neyi hatırladığını gösterir: "Şimdi %75, geçen sefer %64".',
    n7_h: '📝 Tek tıkla dönem sınavları', n7_p: 'Her 2 üniteden sonra her sınıfın sınavını yazdırın: 20 üzerinden tam 2 sayfa (okuduğunu anlama, dil, yazma), A ve B kitapçığı ve örnek bir yazma içeren cevap sayfası. Yalnızca sınıfın oynadığı dersleri sorar. Yazdırın veya Word\'de açın.',
    n2_h: '🎮 8 yeni sınıf oyunu', n2_p: 'Sahtekâr, Çiz ve tahmin et, Yanlış cevap, Takım yarışı, Sıcak sandalye, Hızlı sohbet, İki doğru bir yalan, Polis soruşturması. Her oyundan önce bir baykuş 🦉 kuralları anlatır ve bir deneme turu yapılır.',
    n3_h: '🧠 Beceri haritası', n3_p: 'Her öğrencinin her becerisini yıl boyunca görün: 🟢 tamam, 🟡 neredeyse, 🔴 tekrar gerekli. Her telefon evde kendi zayıf noktalarına çalışır.',
    n4_h: '📱 Evde öğrenilecek kelimeler', n4_p: 'Her öğrenciye kendi seviyesindeki kelimeleri gönderin. İnternet olmasa bile telefonunda çalışır. %80 ile seviye atlar: 🌱 → 🌿 → 🌳 → 🏆.',
    n5_h: '📒 Ders defteri ve ders planları', n5_p: 'Uygulama her dersi sizin için yazar: hedefler, adımlar, 20 üzerinden notlar, yoklama ve notlar. Yazdırın ya da Excel\'e aktarın. Hazır başlatılabilir etkinlikli ders planları.',
    n6_h: '👨‍👩‍👧 Veliler için karneler', n6_p: 'Her öğrenci için bir karne: devam, ilerleme, notlar, beceriler ve evde yardım için öneriler, Arapça. Tek tıkla WhatsApp\'tan gönderin, yazdırın ya da öğrencinin telefonunda gösterin.',
    new_more: 'Ayrıca',
    m1: '✍️ Yazma değerlendirmesi: bilgisayar hataları bulur, siz ipucu gönderirsiniz, sonra 20 üzerinden bir not',
    m2: '🗣️ Konuşma kontrolü: öğrenciler sesli okur, bilgisayar dinler (internetsiz)',
    m3: '📲 Android için MI WAY Student uygulaması: bir kez eşleştirin, öğretmeni her Wi-Fi\'da bulur',
    m4: 'Aa Okuma yardımı: büyük yazı, disleksi dostu yazı tipi, sesli okuma, ek süre',
    m5: '🖨️ Yazdırılabilir: çalışma kâğıtları, tombala, bulmaca, kelime kartları ve imzanızla sertifikalar',
    m6: '📱 Android için MI WAY Remote: telefonunuzdan testleri başlatın, sınavı yönetin, yoklama alın ve rastgele öğrenci seçin',
    m7: '📱 Evde öğrenilecek kelimeler',
    m8: '📒 Ders defteri ve ders planları',
    m9: '🌱 Yardıma ihtiyacı olan öğrencilere ipucuyla ikinci deneme (kendi hızında testler ve telefonda alıştırma)',
    m10: '⏱ 4-3-2 konuşmaları: aynı kart 3 partnerle, 4, 3, sonra 2 dakikada',
    m11: '🎮 8 yeni sınıf oyunu',
    m18: '🛠 Seviyeli okuma ve dinleme, bir telefon MI WAY’den çıkınca da devam eder. 🙋 Öğrenciler bir cümleyi veya kelimeyi tekrar dinlemek isteyebilir', m17: '📌 Öğrenciler MI WAY içinde kalır: telefon sabitlenir veya tam ekran olur. Çıkan öğrenci, siz ✓ Geri al düğmesine basana kadar kilitli kalır', m12: '🧠 Beceri haritası', m13: '🔒 Anonim kullanıcı sayımı: yalnızca ülke ve sürüm, asla isim veya sınıf verisi yok', m15: '📱 MI WAY Remote: 🔧 Eşleştirmeyi düzelt ile daha kolay eşleştirme', m16: '🔑 PIN, pencere açık kaldıkça çalışır; ayrıca 🔧 Yeni PIN düğmesi', mg1: '🏫 Sınıfta', mg2: '🗣️ Dinleme, konuşma, okuma, yazma', mg3: '📒 Öğretmen araçları',
    st_k: 'Öğretmenler anlatıyor', st_h: 'Gerçek sınıflardan hikâyeler', st_p: 'MI WAY\'i öğrencilerinizle kullanıyor musunuz? Nasıl geçtiğini diğer öğretmenlere anlatın.',
    st_more: 'Daha fazla hikâye gör', st_less: 'Daha az gör', st_open: 'Deneyiminizi paylaşın', st_fh: 'Deneyiminizi paylaşın',
    st_name: 'Adınız', st_country: 'Ülke', st_level: 'Öğrettiğim kademe', st_email: 'E-posta (sadece cevap vermek için, asla gösterilmez)',
    lv1: 'İlkokul', lv2: 'Ortaokul', lv3: 'Lise', lv4: 'Üniversite', lv5: 'Dil kursu', lv6: 'Diğer',
    st_rate: 'Puanınız', st_story: 'Hikâyeniz', st_story_ph: 'MI WAY ile ne yaptınız? Öğrencileriniz nasıl tepki verdi?',
    st_photo: 'Sınıfınızın fotoğrafı (isteğe bağlı)', st_photo_ok: 'Bu fotoğrafı paylaşma iznim var ve fotoğrafta hiçbir çocuk tanınmıyor.',
    st_note: 'Rabii her hikâyeyi burada görünmeden önce okur. E-postanız asla gösterilmez.', st_send: 'Hikâyemi gönder',
    st_sending: 'Gönderiliyor…', st_thanks: 'Teşekkürler! Hikâyeniz Rabii okuduktan sonra burada görünecek.', st_err: 'Gönderilemedi. İnternetinizi kontrol edip tekrar deneyin.',
    st_need: 'Adınızı ve bir hikâye yazın (en az 20 harf).', st_need_ok: 'Fotoğraf için kutuyu işaretleyin ya da fotoğrafı kaldırın.',
    foot_made: 'Yapan', foot_articles: 'Öğretmenler için yazılar (İngilizce)', foot_privacy: 'Gizlilik', foot_contact: 'İletişim',
    nav_articles: 'Yazılar', art_k: 'Öğretmenler için yazılar', art_h: 'Sınıfımdan fikirler ve rehberler', art_lead: 'İngilizce öğretmenleri için pratik yardım: internetsiz canlı sınavlar, ders planları ve oyunlar (yazılar İngilizce).', art_books: 'Fas ders kitapları için ücretsiz sınavlar:', art_all: 'Tüm yazılar →',
    fol_h: 'MI WAY\'i takip edin', fol_p: 'Her gün yeni kısa bir video: sınıfınız için oyunlar, fikirler ve ipuçları.', t_follow: 'Beni takip edin:',
    // Pages, menu and download (Nov 2026)
    nav_home: 'Ana sayfa',
    nav_about: 'Hakkında ve sorular',
    home_new: '🎬 21 eğitim videosu · 📖 3 seviyede hikâyeler · 🎯 "Yapabilirim…" hedefleri · 🔁 Isınma · 💡 Neden?',
    home_new_b: 'Yenilikleri gör →',
    feat_all: 'Tüm özellikleri gör →',
    cta_h: 'Her öğretmen için ücretsiz',
    cta_p: 'Reklam yok, hesap yok, internet gerekmez. 1 dakikada hazır.',
    cta_b: 'Uygulamayı edinin',
    fp_p: 'Canlı sınavlar, oyunlar, dinleme, konuşma, kelimeler ve tüm sınıf araçlarınız. Ücretsiz ve internetsiz çalışır.',
    fp_gal: 'Öğrenciler telefonlarında ne görür',
    ab_h: 'MI WAY hakkında',
    ab_p: 'Kim yaptı ve öğretmenlerin sorularına cevaplar.',
    dl_p: 'Ücretsiz, hesap yok. Sadece bir cihaz yeter: Windows dizüstü bilgisayar veya Android telefon. Öğrenciler hiçbir şey yüklemez.',
    dl_you: 'Bu cihaz için en iyisi',
    dl_tk: 'Öğretmen için',
    dl_sk: 'Öğrenciler için',
    dl1_1: 'Dosyayı indirin ve açın.',
    dl1_2: 'Kurulum adımlarını izleyin. 1 dakika sürer.',
    dl1_3: 'Hotspot veya Wi-Fi açın ve derse başlayın.',
    dl2_1: 'MI WAY Classroom\'u Google Play\'den yükleyin.',
    dl2_2: 'Telefonunuzun hotspotunu açın.',
    dl2_3: 'Öğrenciler telefonunuzdaki QR kodu tarar.',
    dl2_note: 'Dizüstü bilgisayarla mı ders veriyorsunuz? <b>MI WAY Remote</b> telefonunuz için ücretsiz bir uygulama: sınıfta dolaşırken dersi yönetin. Bilgisayar uygulamasındaki QR koddan edinin.',
    dl3_1: 'Öğretmenin hotspotuna veya Wi-Fi\'ye bağlan.',
    dl3_2: 'Tahtadaki QR kodu tara.',
    dl3_3: 'Adına dokun ve cevap ver.',
    dl3_b: '▶ Nasıl çalıştığını izleyin',
    foot_p: 'Öğrenci telefonlarında ücretsiz canlı İngilizce sınavlar. İnternet gerekmez.',
    foot_app: 'Uygulama',
    foot_help: 'Yardım',
    pill_new: "21 video eğitim ve 3 seviyeli hikâyeler",
    inst_free: "Ücretsiz indir",
    for_phone: "Telefonunuz için",
    get_play: "Google Play",
    inst_stu: "Öğrenciler hiçbir şey yüklemez: bir QR kodu okuturlar.",
    inst_help: "Kurulum yardımı →",
    tick1: "Sonsuza dek ücretsiz",
    tick2: "İnternetsiz çalışır",
    tick3: "Hesap yok, reklam yok",
    chip1: "30 kişiden 28i cevapladı",
    chip2: "Kürsü zamanı!",
    chip2s: "Puanlar, sesler, konfeti",
    chip3: "İnternet yok",
    chip3s: "Telefonunuzun hotspotu yeterli",
    num1: "hazır ders kitabı",
    num2: "video eğitim",
    num3: "her sorunun sürümü",
    num4: "internet gerekir",
    vid_k: "Uygulamada görün",
    vid_h: "50 saniyede MI WAY",
    pain_k: "Gerçek sınıflar için",
    pain_h: "Wi-Fi yok, bütçe yok, zaman yok mu? Sorun değil.",
    how_k: "Nasıl çalışır",
    feat_k: "Özellikler",
    cr_role: "Faslı İngilizce öğretmeni · MI WAY Classroom'un yaratıcısı",
    cr_more: "Hakkımda daha fazlası →",
    cta_tut: "▶ Nasıl çalıştığını izleyin",
  },
};

const en = {};
document.querySelectorAll('[data-t]').forEach(el => { en[el.dataset.t] = el.innerHTML; });
document.querySelectorAll('[data-t-ph]').forEach(el => { en[el.dataset.tPh] = el.placeholder; });
Object.assign(en, {
  st_less: 'See fewer', st_sending: 'Sending…', st_thanks: 'Thank you! Your story will appear here after Rabii reads it.',
  st_err: 'Sending did not work. Check your internet and try again.', st_need: 'Write your name and a story (at least 20 letters).',
  st_need_ok: 'Tick the box for the photo, or remove the photo.',
});
T.en = en;

function setLang(lang) {
  if (!T[lang]) lang = 'en';
  const d = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { const v = d[el.dataset.t]; if (v) el.innerHTML = v; });
  document.querySelectorAll('[data-t-ph]').forEach(el => { el.placeholder = d[el.dataset.tPh] || en[el.dataset.tPh]; });
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  const appLang = document.getElementById('app-lang');
  if (appLang) appLang.hidden = !d.app_lang;
  setPromo(lang);
  setHeroAd();
  renderTutorials();
  renderClips();
  renderStories();
  document.querySelectorAll('a[href*="play.google.com"]').forEach(a => { a.href = `https://play.google.com/store/apps/details?id=com.miway.classroom&hl=${CONFIG.play[lang]}`; });
  applyConfig(d);
}

// Version and size of the newest installer, read from GitHub.
let release;
async function showWinVersion(d) {
  try { release = release || await fetch(CONFIG.releaseApi).then(r => r.json()); } catch { return; }
  const exe = (release.assets || []).find(a => a.name.endsWith('.exe'));
  if (exe && document.getElementById('win-ver')) document.getElementById('win-ver').textContent = `${d.win_ver || 'Version'} ${release.tag_name.replace(/^v/, '')} · ${Math.round(exe.size / 1048576)} MB`;
}

function applyConfig(d) {
  const win = document.getElementById('win-btn');
  if (!win) {} else if (CONFIG.windowsUrl) {
    win.href = CONFIG.windowsUrl;
    win.textContent = d.get_win_b || 'Download for Windows';
    win.classList.remove('soon');
    document.getElementById('win-help').hidden = false;
    showWinVersion(d);
  } else win.classList.add('soon');
  if (CONFIG.donateUrl && document.getElementById('support')) { document.getElementById('support').hidden = false; document.getElementById('donate-btn').href = CONFIG.donateUrl; }
  if (CONFIG.contactEmail) { document.getElementById('contact-wrap').hidden = false; document.getElementById('contact-link').href = 'mailto:' + CONFIG.contactEmail; }
  if (CONFIG.teacherPhoto) document.querySelectorAll('[data-photo]').forEach(i => { i.src = CONFIG.teacherPhoto; });
}

// New look: things appear while scrolling, the top bar gets a line, the laptop picture follows the mouse.
document.documentElement.classList.add('js');
const rv = document.querySelectorAll('.rv');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach(el => io.observe(el));
} else rv.forEach(el => el.classList.add('in'));
const topBar = document.querySelector('.nav');
const onScroll = () => topBar.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const devs = document.getElementById('devices');
if (devs && matchMedia('(hover: hover) and (min-width: 901px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const st = devs.parentElement, rtl = () => document.documentElement.dir === 'rtl' ? -1 : 1;
  st.addEventListener('mousemove', (e) => {
    const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    devs.style.transform = `rotateY(${-9 * rtl() + x * 10}deg) rotateX(${4 - y * 8}deg)`;
  });
  st.addEventListener('mouseleave', () => { devs.style.transform = ''; });
}
// Home: the big blue button is the one for this device (Google Play on Android phones).
if (/Android/i.test(navigator.userAgent)) {
  const w = document.getElementById('win-link'), p = document.getElementById('play-link');
  if (w && p) { w.classList.remove('main'); p.classList.add('main'); p.parentElement.prepend(p); }
}

// Each language has its own address (/fr/, /ar/, /tr/) so Google can find it. Switching keeps the same page.
const page = () => location.pathname.replace(/^\/(fr|ar|tr)(\/|$)/, '/');
const home = (l) => (l === 'en' ? '' : '/' + l) + page();

// The menu shows which page is open.
const here = document.body.dataset.page;
document.querySelectorAll('#nav-links [data-page]').forEach(a => { if (a.dataset.page === here) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); } });

// Old links to parts of the long page go to their new page.
const MOVED = { windows: 'download/', get: 'download/', tutorials: 'tutorials/', faq: 'about/#faq', teacher: 'about/', follow: 'about/#follow', new: 'features/#new' };
const moving = here === 'home' && !!MOVED[location.hash.slice(1)];
if (moving) {
  const l = document.documentElement.lang;
  location.replace((l === 'en' ? '/' : `/${l}/`) + MOVED[location.hash.slice(1)]);
}

// Download page: mark the card for this device (phone first on phones).
const dev = /Android/i.test(navigator.userAgent) ? 'android' : /Windows/i.test(navigator.userAgent) ? 'win' : '';
document.querySelectorAll(`.dl-card[data-dev="${dev}"]`).forEach(c => c.classList.add('you'));
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
  try { localStorage.setItem('lang', b.dataset.lang); } catch {}
  if (location.protocol === 'file:') setLang(b.dataset.lang);
  else if (b.dataset.lang !== document.documentElement.lang) location.href = home(b.dataset.lang) + location.search + location.hash;
}));

// Phone menu: ☰ opens the links under the top bar; a link or Escape closes it.
const nav = document.querySelector('.nav'), menuBtn = document.getElementById('menu-btn');
const openMenu = (on) => { nav.classList.toggle('open', on); menuBtn.setAttribute('aria-expanded', on); };
menuBtn.addEventListener('click', () => openMenu(!nav.classList.contains('open')));
document.querySelectorAll('#nav-links a').forEach(a => a.addEventListener('click', () => openMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') openMenu(false); });

// Laptop top bar: if the words don't fit on one line (French is longer), hide the icons, then use ☰.
const navIn = nav.querySelector('.nav-in');
function navFull() {
  const cs = getComputedStyle(navIn), kids = [...navIn.children].filter(k => k.offsetWidth);
  const need = kids.reduce((w, k) => w + k.offsetWidth, 0) + parseFloat(cs.columnGap) * (kids.length - 1);
  return need + 8 > navIn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
}
function fitNav() {
  nav.classList.remove('tight', 'no-soc', 'compact');
  if (innerWidth > 900) {
    for (const step of ['tight', 'no-soc', 'compact']) { if (!navFull()) break; nav.classList.add(step); }
  }
  if (!nav.classList.contains('compact') && innerWidth > 900) openMenu(false);
}
addEventListener('resize', fitNav);
fitNav();
document.fonts?.ready.then(fitNav);
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setTimeout(fitNav)));
document.addEventListener('click', (e) => { if (!nav.contains(e.target)) openMenu(false); });

const lang = () => document.documentElement.lang;
const word = (k) => (T[lang()] || T.en)[k] || T.en[k] || '';

const promo = document.getElementById('promo-video');
function setPromo(l) {
  if (!promo) return;
  const src = `/videos/promo-${l}.mp4`;
  if (promo.querySelector('source').getAttribute('src') === src) return;
  promo.pause();
  promo.querySelector('source').src = src;
  promo.poster = `/videos/promo-${l}.jpg`;
  promo.load();
  document.getElementById('promo').classList.remove('playing');
}
document.querySelector('.video-play')?.addEventListener('click', () => promo.play());

// Hero ad (in English, for English teachers, on every page language): plays silently by itself; 🔊 or a tap turns the sound on.
const ad = document.getElementById('hero-ad'), adv = document.getElementById('hero-ad-video'), snd = document.getElementById('hero-sound');
const adShape = () => (matchMedia('(max-width: 760px)').matches ? 'feed' : 'wide');
function setHeroAd() {
  if (!adv) return;
  ad.hidden = false;
  ad.parentElement.classList.add('ad');
  const s = adShape(), src = `/videos/intro-${s}.mp4`;
  if (adv.getAttribute('src') !== src) { adv.poster = `/videos/intro-${s}.jpg`; adv.src = src; }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) adv.autoplay = false;
  else adv.play().catch(() => {});
}
function adSound() {
  adv.muted = !adv.muted;
  if (!adv.muted) { adv.currentTime = 0; adv.play().catch(() => {}); }
  snd.classList.toggle('on', !adv.muted);
  snd.firstChild.textContent = adv.muted ? '🔊 ' : '🔇 ';
}
snd?.addEventListener('click', adSound);
adv?.addEventListener('click', adSound);
promo?.addEventListener('play', () => document.getElementById('promo').classList.add('playing'));

const tutorials = window.TUTORIALS || [];
const tv = document.getElementById('tut-video');
let kind = matchMedia('(max-width: 760px)').matches ? 'phone' : 'laptop';
let current = tutorials[0];

function showTutorial(c, play) {
  current = c;
  const k = kind === 'phone' && c.phone ? 'phone' : 'laptop';
  const base = `/tutorials/${k}/${c.id}`;
  tv.pause();
  tv.innerHTML = ['en', 'fr', 'ar', 'tr'].map((l) => `<track kind="subtitles" srclang="${l}" label="${{ en: 'English', fr: 'Français', ar: 'العربية', tr: 'Türkçe' }[l]}" src="${base}.${l}.vtt"${l === lang() && l !== 'en' ? ' default' : ''}>`).join('');
  tv.src = `${base}.mp4`;
  tv.poster = `${base}.jpg`;
  document.getElementById('tut-frame').classList.toggle('tall', k === 'phone');
  document.getElementById('tut-title').textContent = c.title[lang()] || c.title.en;
  document.getElementById('tut-sub').textContent = c.sub[lang()] || c.sub.en;
  document.querySelectorAll('#tut-groups .tut-card').forEach((b) => b.classList.toggle('on', b.dataset.id === c.id));
  const i = tutorials.indexOf(c);
  document.getElementById('tut-pos').textContent = `${word('tut_vid') || 'Video'} ${i + 1} ${word('tut_of') || 'of'} ${tutorials.length}`;
  document.getElementById('tut-prev').disabled = i <= 0;
  document.getElementById('tut-next').disabled = i >= tutorials.length - 1;
  hideUpNext();
  if (play) tv.play().catch(() => {});
}

// Previous / Next, the "Next video" card, keyboard arrows and phone swipes.
const up = document.getElementById('tut-up');
const auto = document.getElementById('tut-auto');
let upTimer = null;
if (tv) {
try { auto.checked = localStorage.getItem('tutAuto') !== 'off'; } catch { auto.checked = true; }
auto.addEventListener('change', () => { try { localStorage.setItem('tutAuto', auto.checked ? 'on' : 'off'); } catch {} });
function step(d) {
  const c = tutorials[tutorials.indexOf(current) + d];
  if (c) showTutorial(c, true);
}
function hideUpNext() { clearInterval(upTimer); up.hidden = true; }
tv.addEventListener('ended', () => {
  const c = tutorials[tutorials.indexOf(current) + 1];
  if (!c) return;
  document.getElementById('tut-up-title').textContent = c.title[lang()] || c.title.en;
  const n = document.getElementById('tut-up-n');
  let left = 5;
  n.textContent = auto.checked ? `(${left})` : '';
  up.hidden = false;
  if (auto.checked) upTimer = setInterval(() => { left -= 1; n.textContent = `(${left})`; if (left <= 0) step(1); }, 1000);
});
document.getElementById('tut-up-go').addEventListener('click', () => step(1));
document.getElementById('tut-up-x').addEventListener('click', hideUpNext);
document.getElementById('tut-prev').addEventListener('click', () => step(-1));
document.getElementById('tut-next').addEventListener('click', () => step(1));
document.addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest?.('input, textarea, select, video')) return;
  const r = document.getElementById('tutorials').getBoundingClientRect();
  if (r.bottom < 100 || r.top > innerHeight - 100) return;
  const fwd = (e.key === 'ArrowRight') !== (document.documentElement.dir === 'rtl');
  step(fwd ? 1 : -1);
});
let touch = null;
const frame = document.getElementById('tut-frame');
frame.addEventListener('touchstart', (e) => {
  const t = e.touches[0];
  const r = frame.getBoundingClientRect();
  touch = e.touches.length === 1 && t.clientY < r.bottom - 60 ? { x: t.clientX, y: t.clientY } : null;
}, { passive: true });
frame.addEventListener('touchend', (e) => {
  if (!touch) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touch.x;
  const dy = t.clientY - touch.y;
  touch = null;
  if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
  step((dx < 0) !== (document.documentElement.dir === 'rtl') ? 1 : -1);
});
}

// Videos in groups, each as a picture card. The numbers stay 1–21 (the videos say "Video 3 of 21").
const TUT_GROUPS = [
  ['tut_g1', 'Start here', ['01-setup', '02-connect', '19-find', '04-lessons']],
  ['tut_g2', 'In class', ['05-live', '20-test2', '06-plans', '08-activities', '09-attendance', '17-listening', '12-speaking', '21-remote']],
  ['tut_g3', 'Before and after class', ['07-lesson-tabs', '10-results', '11-writing', '13-parents', '14-students', '15-more']],
  ['tut_g4', 'For students', ['03-students', '16-students-home', '18-students-listen']],
];
const TUT_NEW = ['19-find', '20-test2', '21-remote'];
function renderTutorials() {
  if (!tv) return;
  if (!tutorials.length) { document.getElementById('tutorials').hidden = true; return; }
  document.querySelectorAll('[data-kind]').forEach((b) => b.classList.toggle('on', b.dataset.kind === kind));
  const box = document.getElementById('tut-groups');
  box.innerHTML = '';
  const used = new Set();
  const groups = TUT_GROUPS.map(([key, en, ids]) => [word(key) || en, ids.map((id) => tutorials.find((c) => c.id === id)).filter(Boolean)]);
  const rest = tutorials.filter((c) => !TUT_GROUPS.some((g) => g[2].includes(c.id)));
  if (rest.length) groups[groups.length - 1][1].push(...rest);
  groups.forEach(([name, list]) => {
    if (!list.length) return;
    const g = document.createElement('section');
    g.className = 'tut-g';
    g.innerHTML = '<h3></h3><div class="tut-cards"></div>';
    g.querySelector('h3').textContent = name;
    const cards = g.querySelector('.tut-cards');
    list.forEach((c) => {
      if (used.has(c.id)) return;
      used.add(c.id);
      const b = document.createElement('button');
      b.className = 'tut-card';
      b.dataset.id = c.id;
      b.innerHTML = `<span class="tut-pic"><img loading="lazy" alt="" src="/tutorials/laptop/${c.id}.jpg"><span class="tut-n">${tutorials.indexOf(c) + 1}</span><span class="tut-len">${Math.round(c.seconds / 60)} ${word('tut_min') || 'min'}</span></span><span class="tut-t"></span>`;
      const t = b.querySelector('.tut-t');
      t.textContent = c.title[lang()] || c.title.en;
      if (TUT_NEW.includes(c.id)) t.insertAdjacentHTML('afterbegin', `<span class="badge new">${word('tut_new') || 'New'}</span> `);
      b.addEventListener('click', () => { showTutorial(c, true); document.getElementById('tut-frame').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
      cards.appendChild(b);
    });
    box.appendChild(g);
  });
  showTutorial(current, false);
}
document.querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => { kind = b.dataset.kind; renderTutorials(); }));

function renderClips() {
  const box = document.getElementById('clips');
  if (!box) return;
  document.getElementById('classes').hidden = !CONFIG.classClips.length;
  box.innerHTML = '';
  CONFIG.classClips.forEach((c) => {
    const f = document.createElement('figure');
    f.innerHTML = `<video controls playsinline preload="none"${c.poster ? ` poster="${c.poster}"` : ''} src="${c.file}"></video><figcaption></figcaption>`;
    f.querySelector('figcaption').textContent = (c.caption && (c.caption[lang()] || c.caption.en)) || '';
    box.appendChild(f);
  });
}

// Teacher stories: approved ones come from the Google sheet (scripts/stories.gs); new ones go there too.
const LEVELS = ['Primary school', 'Middle school', 'High school', 'University', 'Language centre', 'Other'];
const SHOW = 6;
let stories = [], allStories = false;
const form = document.getElementById('share');

function renderStories() {
  const wall = document.getElementById('st-wall');
  if (!wall) return;
  wall.innerHTML = '';
  (allStories ? stories : stories.slice(0, SHOW)).forEach((s) => {
    const f = document.createElement('figure');
    f.className = 'st-card';
    const photo = /^https:\/\/drive\.google\.com\//.test(s.photo || '');
    f.innerHTML = `${photo ? '<img loading="lazy" alt="">' : ''}<div class="st-rating"></div><blockquote dir="auto"></blockquote><figcaption><b dir="auto"></b><span></span></figcaption>`;
    if (photo) Object.assign(f.querySelector('img'), { src: s.photo, onerror() { this.remove(); } });
    const n = Math.min(5, Number(s.stars) || 0);
    f.querySelector('.st-rating').textContent = n ? '★'.repeat(n) + '☆'.repeat(5 - n) : '';
    f.querySelector('blockquote').textContent = s.story;
    f.querySelector('b').textContent = s.name;
    const lv = LEVELS.indexOf(s.level);
    f.querySelector('span').textContent = [s.country, lv >= 0 ? word('lv' + (lv + 1)) : s.level].filter(Boolean).join(' · ');
    wall.appendChild(f);
  });
  const more = document.getElementById('st-more');
  more.hidden = stories.length <= SHOW;
  more.textContent = word(allStories ? 'st_less' : 'st_more');
  const msg = document.getElementById('st-msg');
  if (msg.dataset.k) msg.textContent = word(msg.dataset.k);
}

async function loadStories() {
  if (!CONFIG.storiesUrl || !form) return;
  try { stories = (await fetch(CONFIG.storiesUrl).then(r => r.json())).stories || []; } catch { stories = []; }
  // Shown only when there are stories, or when someone follows a link to share one.
  if (!stories.length && location.hash !== '#share') return;
  document.getElementById('stories').hidden = false;
  renderStories();
  if (location.hash === '#share') openShare();
}

function openShare() {
  form.hidden = false;
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  form.elements.name.focus({ preventScroll: true });
}

// Phone photos are big: make them at most 1000 px before sending.
function shrink(file) {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1000 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      ok(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = no;
    img.src = URL.createObjectURL(file);
  });
}

const say = (k) => { document.getElementById('st-msg').textContent = word(k); document.getElementById('st-msg').dataset.k = k; };
if (form) {
document.getElementById('st-open').addEventListener('click', openShare);
document.getElementById('st-more').addEventListener('click', () => { allStories = !allStories; renderStories(); });
addEventListener('hashchange', () => { if (location.hash === '#share' && CONFIG.storiesUrl) openShare(); });
form.elements.photo.addEventListener('change', () => { document.getElementById('st-photo-ok').hidden = !form.elements.photo.files.length; });
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = form.elements, file = f.photo.files[0];
  if (!f.name.value.trim() || f.story.value.trim().length < 20) return say('st_need');
  if (file && !f.photoOk.checked) return say('st_need_ok');
  const send = document.getElementById('st-send');
  send.disabled = true;
  say('st_sending');
  try {
    const d = { name: f.name.value, country: f.country.value, level: f.level.value, email: f.email.value, stars: f.stars.value, story: f.story.value, website: f.website.value, lang: lang() };
    if (file) { d.photo = await shrink(file); d.photoOk = true; }
    const r = await fetch(CONFIG.storiesUrl, { method: 'POST', body: JSON.stringify(d) }).then(x => x.json());
    if (!r.ok) throw new Error('refused');
    form.reset();
    document.getElementById('st-photo-ok').hidden = true;
    say('st_thanks');
  } catch { say('st_err'); }
  send.disabled = false;
});
}

// The English page sends visitors to their own language once (saved choice, else the browser's).
let start = document.documentElement.lang;
if (start === 'en' && !moving) {
  try { start = localStorage.getItem('lang') || ''; } catch {}
  if (!start) { const n = (navigator.language || 'en').slice(0, 2); start = T[n] ? n : 'en'; }
  if (start !== 'en' && T[start] && location.protocol !== 'file:') location.replace(home(start) + location.search + location.hash);
}
setLang(start);
loadStories();
