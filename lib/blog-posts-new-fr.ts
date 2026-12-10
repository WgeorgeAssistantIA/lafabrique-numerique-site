import type { BlogPost } from "@/lib/blog";

// Nouveaux articles FR (01/10/2026). Les liens internes s'ecrivent
// [ancre](/blog/slug) dans les paragraphes ; BlogPostPage les transforme en liens.
export const newPostsFr: BlogPost[] = [
  {
    id: "seo-vs-geo-2026",
    slug: "seo-vs-geo-visibilite-internet-2026",
    title: "SEO vs GEO : comment évolue la visibilité sur Internet en 2026 ?",
    metaTitle: "SEO vs GEO : l'évolution de la visibilité web en 2026",
    metaDescription:
      "Le SEO est rejoint par le GEO : être cité par les IA plutôt que classé. Découvrez ce qui change en 2026 et comment adapter votre visibilité PME.",
    date: "2026-10-01",
    dateLabel: "1er octobre 2026",
    excerpt:
      "Le SEO ne disparaît pas, il est rejoint par le GEO : être cité dans la réponse d'une IA plutôt que simplement classé dans une liste. Ce qui change, ce qui reste, et par où commencer quand on est une PME.",
    tags: ["SEO", "GEO", "Visibilité"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Pendant vingt ans, être visible sur Internet voulait dire une chose : apparaître le plus haut possible dans la liste de liens de Google. En 2026, une part croissante des recherches se termine autrement : par une réponse rédigée, avec quelques sources citées, produite par Google AI Overviews, ChatGPT, Perplexity ou Gemini. L'internaute ne clique plus forcément, il lit la synthèse.",
          "Deux sigles s'opposent alors dans les conversations : SEO (Search Engine Optimization) et GEO (Generative Engine Optimization). Cet article explique en quoi ils diffèrent réellement, ce qu'ils ont en commun, et comment une petite entreprise peut avancer sur les deux sans doubler son travail. Si le GEO est nouveau pour vous, notre guide pour [rendre son entreprise visible dans les moteurs de recherche IA](/blog/rendre-son-entreprise-visible-dans-les-moteurs-de-recherche-ia) en pose les bases.",
        ],
      },
      {
        h: "Quelle est la différence entre le SEO et le GEO ?",
        p: [
          "Le SEO cherche à faire classer une page parmi les résultats d'un moteur de recherche. Le critère de réussite est une position, puis un clic. Le GEO cherche à faire citer un contenu, ou une marque, dans la réponse générée par une IA. Le critère de réussite est une mention, avec ou sans clic. Dans le premier cas, vous concourez pour une place dans une liste ; dans le second, pour une phrase dans un texte.",
          "Cette différence change l'unité de travail. En SEO, on optimise une page entière autour d'une requête. En GEO, l'IA découpe les pages en passages et en extrait un morceau de cent à deux cents mots qui répond directement à la question. Un paragraphe clair, autonome et factuel compte donc davantage qu'un long texte bien classé mais diffus.",
          "Les deux disciplines ne sont pas pour autant opposées. La plupart des moteurs IA s'appuient sur des index de recherche classiques pour trouver leurs sources : un site mal indexé ou mal classé a peu de chances d'être cité. Le GEO ne remplace pas le SEO, il s'empile dessus.",
        ],
      },
      {
        h: "Qu'est-ce qui reste identique entre les deux ?",
        p: [
          "Les fondations ne bougent pas : un site rapide, accessible en HTTPS, bien structuré, sans erreurs d'indexation, avec un contenu utile écrit par quelqu'un qui connaît son sujet. Aucune astuce de GEO ne compense un site que les robots ne parviennent pas à lire.",
          "L'autorité reste aussi centrale. Les moteurs classiques s'appuient sur les liens entrants, les moteurs IA sur les mentions de marque, c'est-à-dire sur la fréquence à laquelle une entreprise est citée, de façon cohérente, par des sources indépendantes : annuaires, presse sectorielle, forums, avis clients. Dans les deux cas, la réputation se construit hors de son propre site, sur la durée.",
          "Le contenu de qualité demeure enfin le socle commun. Un article qui répond précisément à une question réelle, avec des exemples vécus et des chiffres vérifiables, sert les deux logiques. Nous l'avons constaté sur nos propres sites : les articles trop généraux, calqués sur l'actualité, accumulent des affichages dans les résultats sans produire un seul clic : un contenu qui ne répond à aucune question précise n'attire ni lecteurs ni clients.",
            "Un point pratique, souvent négligé : la vitesse et l'affichage sur mobile. Une grande partie des recherches, classiques comme conversationnelles, se fait sur téléphone. Une page lente ou difficile à lire sur petit écran perd des lecteurs avant même qu'ils n'arrivent à la réponse, et les moteurs en tiennent compte dans leurs critères de qualité.",
        ],
      },
      {
        h: "Qu'est-ce que le GEO change concrètement dans la manière d'écrire ?",
        p: [
          "Premier changement : la réponse d'abord. Une section doit commencer par la réponse directe, en une ou deux phrases, avant de développer. Une IA qui cherche à répondre à « combien coûte un site vitrine ? » préférera le passage qui annonce une fourchette dès la première ligne à celui qui commence par trois paragraphes de contexte.",
          "Deuxième changement : des titres formulés comme de vraies questions. Les internautes interrogent désormais les IA en phrases complètes, et un titre qui reprend la question telle qu'elle est posée facilite la correspondance. C'est ce qui explique la forme interrogative de la plupart des titres de ce journal.",
          "Troisième changement : des faits attribuables. Chiffres sourcés, définitions nettes, noms propres, dates : les passages riches en éléments vérifiables sont plus faciles à citer qu'un discours général. Des travaux de recherche sur le sujet ont montré que l'ajout de statistiques, de citations et de sources dans un texte augmentait nettement sa probabilité d'être repris par un moteur génératif, de l'ordre de plusieurs dizaines de pour cent dans leurs expériences. L'effet dépend du moteur et du sujet, mais le sens est constant : la précision paie.",
        ],
      },
      {
        h: "Comment mesurer sa visibilité à l'ère des IA ?",
        p: [
          "En SEO, la Search Console donne des impressions, des clics et des positions. Pour le GEO, il n'existe pas d'outil officiel équivalent, et c'est une vraie difficulté : une entreprise peut être citée sans qu'aucun clic ne soit enregistré. Trois pratiques permettent d'y voir clair sans budget.",
          "La première est de tester soi-même, une fois par mois, une dizaine de questions que vos clients poseraient réellement, sur ChatGPT, Gemini et Perplexity, et de noter qui est cité. La deuxième est de suivre dans votre outil d'analyse le trafic issu de chatgpt.com ou perplexity.ai, faible mais révélateur. La troisième est de surveiller, dans la Search Console, les requêtes formulées en questions : leur progression indique que votre contenu répond au format attendu.",
          "N'attendez pas de résultats en quelques jours. Index et modèles se mettent à jour à leur rythme, et une page réécrite peut mettre des semaines à apparaître dans une réponse. Mesurez par trimestre plutôt que par semaine, et gardez un tableau simple : date, question, moteur, résultat.",
        ],
      },
      {
        h: "Par où commencer quand on est une PME ?",
        p: [
          "Commencez par vérifier les bases, car c'est là que se perdent les gains les plus rapides : le site est-il indexé, le fichier robots.txt autorise-t-il les robots utiles, les pages importantes sont-elles lisibles sans JavaScript ? Un contrôle d'une heure règle souvent des blocages que personne n'avait vus.",
          "Ensuite, réécrivez vos pages clés au format question-réponse : une page par service, avec un titre en question, une réponse directe, des prix indicatifs et une courte FAQ. Complétez avec des données structurées, qui aident les moteurs à comprendre qui vous êtes et ce que vous proposez. Enfin, travaillez votre présence hors du site : fiche d'entreprise à jour, annuaires professionnels, avis clients, quelques mentions dans la presse locale ou sectorielle.",
          "Le rythme importe moins que la cohérence. Un article utile par mois, qui répond précisément à une vraie question de client, vaut mieux que quatre textes génériques. Pour choisir vos sujets, partez des questions que vos prospects vous posent déjà : c'est le meilleur indicateur de ce que les IA seront amenées à leur répondre.",
            "Prenons l'exemple d'une page de service. Au lieu d'un intitulé comme « Nos prestations », écrivez « Combien coûte la création d'un site vitrine à Roanne ? », répondez dès la première phrase par une fourchette de prix, expliquez ce qui la fait varier, puis ajoutez trois ou quatre questions fréquentes. Cette seule page sert à la fois le référencement classique, qui y trouve sa requête, et les IA, qui y trouvent un passage prêt à être cité.",
        ],
      },
      {
        h: "Quelles erreurs éviter quand on se lance dans le GEO ?",
        p: [
            "La première erreur est de croire que le GEO se résume à une astuce technique. On lit régulièrement qu'il suffirait d'ajouter un fichier particulier à la racine du site pour être cité par les IA. Aucun moteur majeur n'a démontré qu'un tel fichier change à lui seul le moindre résultat : ce sont toujours le contenu, la structure et la réputation qui font la différence. Les raccourcis techniques ne remplacent pas un site utile.",
            "La deuxième erreur est d'écrire pour les machines. Un texte bourré de formulations répétées et de questions artificielles se repère vite et ne sert personne. Le bon test est simple : relisez votre page comme un client pressé. Si elle répond clairement à sa question, une IA saura l'utiliser ; sinon, aucune optimisation ne la sauvera.",
            "La troisième erreur est de se fier à ceux qui garantissent des résultats. Personne ne maîtrise ce que ChatGPT ou Gemini choisissent de citer, et les moteurs changent régulièrement leur fonctionnement. Un prestataire sérieux parle de probabilités et de méthode, pas de promesses de première place. Méfiez-vous aussi de l'inverse : abandonner le SEO « parce que tout passe par l'IA » serait une erreur coûteuse, puisque les IA s'appuient encore largement sur lui.",
        ],
      },
      {
        h: "Conclusion",
        p: [
          "Le SEO et le GEO ne s'excluent pas : le premier assure d'être trouvé et crédible, le second d'être repris quand une IA répond à la place de l'internaute. La stratégie raisonnable pour une PME consiste à consolider ses fondations SEO, puis à adapter ses contenus au format que les IA savent extraire : réponse directe, question en titre, faits vérifiables.",
          "Si vous souhaitez un regard extérieur sur la visibilité de votre site, c'est précisément le terrain sur lequel La Fabrik Numérique accompagne les entreprises. Vous pouvez aussi lire notre article sur la manière de [faire apparaître son application dans les résultats des IA](/blog/faire-apparaitre-son-app-dans-les-resultats-des-ia), ou nous écrire depuis la [page de contact](/#contact).",
        ],
      },
    ],
    links: [
      {
        label: "Rendre son entreprise visible dans les moteurs IA",
        url: "/blog/rendre-son-entreprise-visible-dans-les-moteurs-de-recherche-ia",
      },
      {
        label: "Pourquoi un SaaS peut avoir des utilisateurs mais aucune vente",
        url: "/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente",
      },
    ],
  },
  {
    id: "saas-users-no-sales",
    slug: "pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente",
    title: "Pourquoi un SaaS peut avoir des utilisateurs mais aucune vente ?",
    metaTitle: "Pourquoi un SaaS a des utilisateurs mais aucune vente ?",
    metaDescription:
      "Des téléchargements et du trafic mais zéro vente : retour d'expérience avec chiffres réels sur nos logiciels et méthode de diagnostic du funnel.",
    date: "2026-10-01",
    dateLabel: "1er octobre 2026",
    excerpt:
      "Des téléchargements, du trafic, des clics sur « acheter » et pourtant zéro vente : retour d'expérience sur nos propres logiciels, avec les chiffres réels et la méthode de diagnostic qu'on applique depuis.",
    tags: ["SaaS", "Retour d'expérience", "Monétisation"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Le 29 septembre 2026, VoxCut a franchi les 1000 téléchargements cumulés, tous canaux confondus : 1006 exactement, dont 579 via GitHub et 282 via Google Play. Mais ces téléchargements ne se sont pas traduits en ventes à la hauteur de l'intérêt apparent. Un autre de nos produits, VidScope, a reçu environ 83 visiteurs uniques en dix jours pour trois analyses réalisées et zéro commande.",
          "Cette situation est plus courante qu'on ne le dit : avoir des utilisateurs ne veut pas dire avoir des clients. Cet article raconte ce que nos propres chiffres nous ont appris, et propose une méthode pour trouver, dans l'ordre, où se bloque le funnel d'un logiciel. Il ne s'agit pas d'un guide théorique : chaque cas vient de nos produits.",
        ],
      },
      {
        h: "Les téléchargements mesurent-ils vraiment l'intérêt pour un produit ?",
        p: [
          "Non, ou très partiellement. Un téléchargement mesure la curiosité d'un instant : quelqu'un a vu une fiche, a trouvé l'idée intéressante, a cliqué. Il ne dit rien sur le besoin réel, la fréquence d'usage ni le consentement à payer. Un produit téléchargé mille fois par des curieux vaut moins qu'un produit utilisé chaque semaine par dix professionnels.",
          "Sur VoxCut Android, l'analyse de 14 jours montrait 169 installations, 96 % d'onboarding terminé, et 118 utilisateurs ayant vu l'écran d'achat. Les chiffres d'activation étaient bons : le produit fonctionnait et les gens l'utilisaient. Pourtant, aucun achat n'était confirmé. L'intérêt existait donc, mais il ne se transformait pas, et la cause n'était pas celle qu'on aurait devinée.",
          "Premier réflexe à adopter : arrêter de regarder le total, et regarder l'étape où les utilisateurs disparaissent. Un funnel se lit en pourcentages d'une étape à la suivante, pas en volume cumulé.",
            "La provenance compte aussi. Sur VoxCut, 579 téléchargements viennent de GitHub, 282 de Google Play, 104 de Softpedia, 36 du Microsoft Store et 5 du Snap Store. Ces canaux n'attirent pas les mêmes publics : quelqu'un qui télécharge un exécutable depuis un dépôt de code ne cherche pas la même chose que quelqu'un qui installe une application depuis son téléphone. Additionner ces chiffres donne un total flatteur, mais en faire une moyenne de conversion n'a aucun sens.",
        ],
      },
      {
        h: "Où le funnel se casse-t-il : technique, offre ou audience ?",
        p: [
          "Dans notre cas, le premier blocage était purement technique. Sur 14 jours, 37 clics sur le bouton d'achat avaient été enregistrés, soit environ 10 % des installations, ce qui est un vrai signal d'intention. Mais plusieurs de ces clics finissaient en erreur : le produit n'était pas chargé depuis la boutique, ou son identifiant ne correspondait pas. Des clients prêts à payer ne pouvaient tout simplement pas le faire.",
          "Avant de toucher au prix ou au message, il faut donc vérifier que le chemin d'achat fonctionne, de bout en bout, sur un vrai appareil. C'est un contrôle ennuyeux, mais il vaut mieux le faire en premier : optimiser un tunnel qui fuit ne sert à rien.",
          "Une fois la technique propre, deux autres causes restent possibles. L'offre : la version gratuite suffit-elle déjà à ce que veut l'utilisateur, ou la différence avec la version payante est-elle floue ? Et l'audience : les visiteurs qui arrivent ont-ils réellement le besoin que le produit résout ? Pour VidScope, une grande partie du trafic arrivait sur des articles d'actualité sur l'IA, loin de ce que l'outil fait. Beaucoup de visites, aucune intention d'achat.",
        ],
      },
      {
        h: "Pourquoi le trafic ne se transforme-t-il pas en ventes ?",
        p: [
          "Le trafic compte moins que son adéquation. Sur VidScope, la Search Console affichait 227 impressions et 3 clics sur 28 jours, avec des requêtes sans rapport avec le produit. Un envoi de 115 mails de prospection n'avait amené que 3 visiteurs mesurés. Ce n'est pas un problème de volume d'actions : nous avions publié dans une quinzaine d'annuaires, écrit des articles, commenté des vidéos. C'était un problème de choix des canaux.",
          "Il existe aussi une hypothèse structurelle, que les chiffres ne montrent pas d'emblée : l'usage occasionnel. Un spectateur de vidéos YouTube a besoin d'un outil comme VidScope une fois de temps en temps, et n'a donc aucune raison de payer. Un créateur de contenu technique, lui, en a besoin à chaque vidéo. Le même produit, deux fréquences d'usage, deux consentements à payer très différents.",
          "Dernier élément à examiner : la promesse. Une page d'accueil qui parle à tout le monde ne convainc personne. Nous avons retiré de la page de VidScope des formules non fondées (« notre communauté », « rejoignez les créateurs ») pour ne garder que ce que l'outil fait vraiment : cela rend le produit moins spectaculaire, mais plus crédible.",
            "Gardez enfin en tête que le temps joue. Un produit récent n'a pas encore de bouche-à-oreille, d'avis ni d'historique. Les premières semaines servent surtout à vérifier que les fondations tiennent : le chemin d'achat fonctionne, la promesse est comprise, les bonnes personnes arrivent. Les ventes viennent ensuite, rarement avant.",
        ],
      },
      {
        h: "Comment diagnostiquer son propre cas, étape par étape ?",
        p: [
          "Voici la méthode que nous appliquons désormais, dans l'ordre. Un : mesurer le funnel par étape (visite, essai, usage cœur, écran d'achat, clic d'achat, achat) avec les mêmes sources à chaque fois, en isolant bien chaque produit si plusieurs partagent un outil d'analyse. Deux : vérifier le chemin d'achat sur un vrai appareil, en conditions réelles.",
          "Trois : regarder qui arrive réellement. Si le trafic vient d'articles hors sujet, ou d'un annuaire dont le public n'a pas le besoin, c'est un problème d'audience, pas de produit. Quatre : interroger l'offre. Si le gratuit couvre le besoin, personne ne paiera, et c'est une bonne nouvelle sur l'utilité du produit mais une mauvaise sur son modèle. Cinq : parler à de vrais utilisateurs, même cinq, plutôt que d'ajouter une nouvelle action marketing.",
          "Une règle nous a évité des erreurs : ne pas conclure sur de petits nombres. Avec trois analyses ou quarante visiteurs, aucune tendance n'est fiable. La bonne réponse est alors de documenter, d'attendre qu'un échantillon plus significatif existe, et de ne changer qu'un paramètre à la fois pour savoir ce qui a produit l'effet.",
        ],
      },
      {
        h: "Que changer en priorité pour transformer des utilisateurs en clients ?",
        p: [
          "Dans l'ordre d'efficacité observé : réparer ce qui empêche techniquement d'acheter, aligner la promesse sur l'usage réel, puis réfléchir au positionnement du prix et au moment où l'écran d'achat apparaît. Montrer l'offre payante juste après que l'utilisateur a vu un résultat concret, par exemple un premier fichier exporté, convertit mieux que l'afficher à l'ouverture de l'application.",
          "Il faut aussi accepter une conclusion inconfortable : parfois, le produit sert vraiment, mais pas à ceux qui le trouvent. Mieux vaut alors resserrer l'audience que multiplier les canaux. Le choix du bon public pèse plus lourd que dix annuaires supplémentaires. Pour la question du prix lui-même, nous la détaillons dans notre article sur la manière de [fixer le prix d'un logiciel SaaS](/blog/comment-fixer-le-prix-d-un-logiciel-saas).",
        ],
      },
      {
        h: "Quels signaux regarder avant de conclure qu'un produit ne se vendra pas ?",
        p: [
            "Le premier signal est le ratio d'intention. Que 10 % des installations débouchent sur un clic d'achat est plutôt encourageant pour un petit outil : cela montre que des gens comprennent l'offre et sont tentés. Un produit sans intérêt n'atteint pas ce chiffre. C'est précisément parce que ce signal existait qu'il fallait chercher la fuite dans le tunnel plutôt que remettre en cause l'idée.",
            "Le deuxième signal est la répétition d'usage. Un outil qu'on utilise une fois puis qu'on oublie ne se vendra que s'il résout un problème coûteux. Regardez combien d'utilisateurs reviennent une deuxième, puis une troisième fois : si presque personne ne revient, le problème est dans le besoin ou dans l'expérience, pas dans le prix.",
            "Le troisième signal est qualitatif, et le plus difficile à entendre : les retours de personnes qui connaissent le sujet. Un testeur nous a dit sans détour que l'un de nos produits n'était pas payant en l'état. Ce genre de retour pique, mais il vaut dix tableaux de bord, parce qu'il dit pourquoi. Notez-le, croisez-le avec vos chiffres, et traitez-le comme une hypothèse à tester, pas comme un verdict.",
        ],
      },
      {
        h: "Conclusion",
        p: [
          "Des utilisateurs sans ventes ne signifient pas un produit raté, mais un funnel qu'il faut lire étape par étape : la technique d'abord, l'audience ensuite, l'offre enfin. La démarche est la même que celle que nous appliquons aux projets de nos clients, et elle repose sur un principe simple : mesurer avant de changer.",
          "Si vous développez un logiciel et que vos chiffres ressemblent aux nôtres, un regard extérieur sur votre funnel peut faire gagner des semaines. Vous pouvez aussi lire notre comparatif entre [outil sur mesure et SaaS](/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans), ou nous contacter depuis la [page de contact](/#contact).",
        ],
      },
    ],
    links: [
      {
        label: "Créer un SaaS en 2026 : de l'idée aux premiers utilisateurs",
        url: "/blog/creer-un-saas-en-2026-de-l-idee-aux-premiers-utilisateurs",
      },
      {
        label: "Pourquoi les utilisateurs téléchargent une application sans l'acheter",
        url: "/blog/pourquoi-les-utilisateurs-telechargent-une-application-sans-l-acheter",
      },
      {
        label: "Comment fixer le prix d'un logiciel SaaS",
        url: "/blog/comment-fixer-le-prix-d-un-logiciel-saas",
      },
      {
        label: "Découvrir VoxCut → voxcutpro.com",
        url: "https://voxcutpro.com",
      },
    ],
  },
  {
    id: "saas-pricing",
    slug: "comment-fixer-le-prix-d-un-logiciel-saas",
    title: "Comment fixer le prix d'un logiciel SaaS ?",
    metaTitle: "Comment fixer le prix d'un logiciel SaaS ? | La Fabrik",
    metaDescription:
      "Abonnement, achat unique ou freemium : méthode et grille concrète pour fixer le juste prix de votre logiciel SaaS sans faire fuir les clients.",
    date: "2026-10-01",
    dateLabel: "1er octobre 2026",
    excerpt:
      "Abonnement, paiement unique, freemium ou essai : comment choisir un modèle et un prix pour un petit logiciel. Méthode et exemples tirés de la grille de nos propres produits.",
    tags: ["SaaS", "Prix", "Retour d'expérience"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Fixer le prix d'un logiciel est l'une des décisions les plus inconfortables d'un lancement : trop bas, on ne vit pas de son produit ; trop haut, personne n'essaie. Et contrairement à une idée reçue, il n'existe pas de formule : les benchmarks donnent des repères, jamais un chiffre.",
          "Nous avons nous-mêmes changé plusieurs fois nos grilles. VoxCut Android est passé de 11,99 € à 14,99 € en paiement unique ; VidScope a retravaillé quatre paliers ; VectorPop est à 39 € à vie. Cet article partage la méthode qui nous a servi, plutôt qu'une promesse de prix idéal. Il complète notre analyse des [raisons pour lesquelles un SaaS peut avoir des utilisateurs mais aucune vente](/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente).",
        ],
      },
      {
        h: "Faut-il choisir un abonnement ou un paiement unique ?",
        p: [
          "La réponse dépend de la fréquence d'usage et de ce que vous coûtez en continu. Un outil utilisé chaque semaine, qui s'appuie sur un service en ligne payant (serveur, API d'IA, stockage), justifie un abonnement : vos coûts sont récurrents, vos revenus doivent l'être aussi. Un outil utilisé trois fois par an, qui tourne entièrement sur l'ordinateur de l'utilisateur, se prête mal à l'abonnement : personne n'a envie de payer chaque mois pour un besoin ponctuel.",
          "C'est le raisonnement qui nous a conduits à un paiement unique pour VectorPop, InOneShot ou Nyctale : le calcul est simple pour l'utilisateur, et l'argument « sans abonnement » est un vrai différenciateur face aux services concurrents facturés au mois. Notre article sur le [coût réel d'un outil sur mesure face à un SaaS sur trois ans](/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans) détaille ce calcul du point de vue de l'acheteur.",
          "À l'inverse, VidScope, qui consomme de l'IA à chaque analyse, mélange des paliers à l'unité, un abonnement mensuel et un achat à vie plafonné par un quota mensuel. Chaque modèle y correspond à un profil : l'occasionnel, le régulier, celui qui veut payer une fois.",
        ],
      },
      {
        h: "Comment estimer ce que vaut le produit pour le client ?",
        p: [
          "Partez de la valeur, pas de vos coûts. Demandez-vous ce que le client économise ou gagne : combien de temps, d'argent, d'erreurs ? Un outil qui évite une heure de travail manuel par semaine à un professionnel facturant 50 € de l'heure lui rapporte plus de 2 500 € par an, et un prix de 39 € paraît alors dérisoire. À l'inverse, un outil de confort pour un particulier doit rester proche du prix d'un café ou d'un repas.",
          "Regardez ensuite les alternatives, y compris gratuites et manuelles. Le vrai concurrent d'un petit logiciel est souvent le tableur, le logiciel libre ou le travail fait à la main. Si votre prix est plusieurs fois supérieur à ce que coûte l'alternative sans que le gain de temps soit évident, il sera difficile à défendre.",
          "Faites enfin parler de vrais clients potentiels. Demandez à cinq personnes à partir de quel prix elles diraient « c'est trop cher » et à partir de quel prix elles douteraient de la qualité. La fourchette entre les deux est votre terrain, et elle est presque toujours plus étroite que ce qu'on imagine.",
            "Pensez aussi à la présentation du prix. Aux particuliers, affichez le prix toutes taxes comprises, c'est celui qu'ils comparent. Aux professionnels, le prix hors taxes est la norme. Un prix présenté de la mauvaise façon peut sembler 20 % plus cher ou plus bas que la réalité, et créer un malentendu au moment du paiement.",
        ],
      },
      {
        h: "Freemium, essai gratuit ou démo : quel mécanisme choisir ?",
        p: [
          "Le gratuit sert à faire constater la valeur avant de demander de payer, mais il doit être calibré. Si la version gratuite couvre tout le besoin, personne ne passera à la version payante ; si elle est trop limitée, personne ne verra l'intérêt. Sur VectorPop, la vectorisation, les presets et l'aperçu restent illimités, et seul l'export est compté, avec cinq exports offerts pour tester ses vrais fichiers : l'utilisateur voit le résultat, et paie quand il veut le récupérer régulièrement ou en haute qualité.",
          "L'essai limité dans le temps convient aux produits dont la valeur apparaît sur la durée, comme un outil de gestion. Le freemium convient aux produits à usage ponctuel où chacun doit pouvoir tester sans engagement. Une démo, enfin, convient surtout aux logiciels vendus à des entreprises, qui veulent voir avant d'acheter.",
          "Quel que soit le mécanisme, le moment où l'on propose de payer compte plus que le design de l'offre. Les retours de terrain convergent : proposer l'achat juste après que l'utilisateur a obtenu un résultat concret convertit mieux que l'afficher à l'ouverture. Montrez d'abord la valeur, demandez ensuite.",
        ],
      },
      {
        h: "Comment structurer une grille de prix lisible ?",
        p: [
          "Moins de paliers, mieux vaut. Trois ou quatre offres suffisent largement, avec une offre recommandée mise en avant. Chaque palier doit répondre à un profil identifiable, pas à une variation artificielle de quantité. Une grille qui oblige à relire trois fois pour comprendre ce qu'on obtient fait fuir autant qu'un prix trop élevé.",
          "Soyez cohérent partout. Un prix qui diffère entre la page d'accueil, le bandeau promotionnel et la page de paiement détruit la confiance en quelques secondes. Nous avons eu le cas : un bandeau annonçait une offre de lancement à 79 € alors que la carte tarifaire affichait 149 €. Le visiteur ne sait pas lequel est vrai, et choisit de ne pas acheter.",
          "Attention enfin aux remises permanentes. Une offre de lancement doit avoir une limite réelle, en nombre ou en date, sinon elle devient simplement le prix, et les acheteurs le savent. À l'inverse, une hausse de prix annoncée à l'avance, à partir d'une certaine date, crée un effet d'urgence légitime.",
            "Une astuce de lisibilité : ramenez le prix à une unité parlante. Pour un outil à vie à 39 €, comparer au coût d'un abonnement mensuel équivalent sur deux ans rend l'économie évidente sans qu'il soit nécessaire de la vanter. La comparaison doit rester honnête : citez des concurrents réels, avec leurs vrais tarifs vérifiés.",
        ],
      },
      {
        h: "Quand faut-il changer son prix ?",
        p: [
          "On change un prix quand on dispose de données, pas quand on doute. Sans ventes, il est tentant de baisser, mais ce n'est pas toujours la bonne réponse : si le chemin d'achat est cassé ou si l'audience est mal ciblée, un prix plus bas ne résoudra rien. Vérifiez d'abord ces deux points avant de toucher au chiffre.",
          "Si les clics d'achat sont nombreux mais les paiements rares, regardez du côté du prix et du paiement : frais cachés, étapes de plus, devise inattendue. Si les visiteurs ne cliquent même pas sur l'offre, le problème est plutôt dans la promesse ou le positionnement. Changez un seul paramètre à la fois pour savoir ce qui agit.",
          "Enfin, une fois le prix validé, ne le changez pas sans raison. Une grille retravaillée avec soin vaut mieux qu'une série d'ajustements nerveux : elle donne un message stable aux clients et un cadre stable pour mesurer.",
        ],
      },
      {
        h: "Quelles erreurs de prix avons-nous commises ?",
        p: [
            "La première est d'avoir laissé bouger un prix plusieurs fois dans la même journée. Lors de la décision sur VoxCut Android, le chiffre a oscillé entre 14,99 € et 19,99 € avant de se fixer, au terme d'un débat qui a failli mener à une incohérence entre l'offre annuelle et l'offre à vie. Le prix finalement retenu, 14,99 € en paiement unique, était le bon. Mais décider vite, sans temps de recul, est un risque : écrivez les options, laissez passer la nuit, tranchez le lendemain.",
            "La deuxième est l'incohérence entre les pages, évoquée plus haut. Elle semble anecdotique, mais elle brouille la confiance au moment le plus sensible. Après une modification de prix, faites toujours le tour de toutes les pages où il apparaît : accueil, grille tarifaire, bandeau, page de paiement, fiche sur les boutiques d'applications.",
            "La troisième est d'avoir ouvert le gratuit trop largement. Sur VoxCut, une version gratuite aux exports illimités avait été envisagée, avant que nous ne la remettions en question le jour même : elle ouvrait trop les vannes et ne laissait aucune raison de passer au payant. Le gratuit doit montrer la valeur, pas la livrer entièrement. C'est ce qui nous a conduits au quota d'exports offerts de VectorPop.",
        ],
      },
      {
        h: "Conclusion",
        p: [
          "Fixer le prix d'un logiciel consiste à choisir un modèle cohérent avec la fréquence d'usage, à ancrer le chiffre dans la valeur pour le client, à calibrer le gratuit, puis à garder une grille simple et stable. Les repères du marché aident, mais seules vos propres données diront si vous avez raison.",
          "Le prix se joue aussi sur l'écran de paiement : voyez [comment concevoir un paywall efficace](/blog/comment-concevoir-un-paywall-efficace-pour-une-application), avec nos chiffres réels.",
          "Si vous préparez le lancement d'un logiciel ou d'un SaaS, La Fabrik Numérique peut vous aider à cadrer l'offre comme la mise en œuvre technique. Parlons-en depuis la [page de contact](/#contact), ou lisez d'abord notre article sur la différence entre un [site vitrine et une application web](/blog/site-vitrine-ou-application-web-comment-choisir).",
        ],
      },
    ],
    links: [
      {
        label: "Comment concevoir un paywall efficace",
        url: "/blog/comment-concevoir-un-paywall-efficace-pour-une-application",
      },
      {
        label: "Freemium, essai gratuit ou abonnement : comment monétiser un logiciel",
        url: "/blog/freemium-essai-gratuit-ou-abonnement-comment-monetiser-un-logiciel",
      },
      {
        label: "Pourquoi un SaaS peut avoir des utilisateurs mais aucune vente",
        url: "/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente",
      },
      {
        label: "Outil sur mesure ou SaaS : le coût réel sur 3 ans",
        url: "/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans",
      },
    ],
  },
  {
    id: "automate-sme-tasks-ai",
    slug: "automatiser-taches-repetitives-pme-avec-l-ia",
    title: "Comment automatiser les tâches répétitives d'une PME avec l'IA ?",
    metaTitle: "Automatiser les tâches d'une PME avec l'IA",
    metaDescription:
      "Quelles tâches automatiser, quand utiliser l'IA plutôt qu'un script et comment limiter les risques ? Méthode concrète pour dirigeants de PME.",
    date: "2026-10-01",
    dateLabel: "1er octobre 2026",
    excerpt:
      "Quelles tâches automatiser en premier, quand l'IA est utile et quand un simple script suffit, comment limiter les risques. Une méthode concrète, avec des exemples tirés de nos propres outils.",
    tags: ["IA", "Automatisation", "PME"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Dans beaucoup de petites entreprises, une part importante du temps part dans des tâches qui se ressemblent d'un jour à l'autre : ressaisir des données d'un document à un autre, produire des devis ou attestations quasi identiques, trier des messages, relancer des clients. Aucune n'est difficile, toutes sont chronophages, et c'est exactement ce qu'un outil peut absorber.",
          "L'intelligence artificielle ajoute des possibilités nouvelles, comme lire un document non structuré ou rédiger un brouillon, mais elle n'est pas toujours la bonne réponse. Cet article propose une méthode pour choisir quoi automatiser, avec quel type d'outil, et comment le faire sans prendre de risque inutile. Il s'appuie sur les outils que nous avons construits pour notre propre usage, comme nous l'expliquons dans l'article [Pourquoi on construit ses propres outils](/blog/pourquoi-construire-ses-propres-outils).",
        ],
      },
      {
        h: "Quelles tâches d'une PME méritent d'être automatisées en premier ?",
        p: [
          "Les bonnes candidates réunissent trois caractéristiques : elles se répètent souvent, elles suivent des règles assez stables, et une erreur y reste peu coûteuse ou facile à rattraper. Produire cinquante attestations à partir d'un tableau, renommer et classer des fichiers, extraire des montants de factures, préparer des relances : ce sont des tâches que l'on peut confier à un outil sans que l'entreprise n'en pâtisse.",
          "À l'inverse, évitez de commencer par ce qui est rare, très variable ou à fort enjeu : négociation, décision de crédit, communication sensible. L'automatisation y coûte plus cher qu'elle ne rapporte, et une erreur y est visible.",
          "Pour repérer vos candidates, notez pendant une semaine, sur une feuille, chaque tâche répétitive et le temps qu'elle prend. Classez-les ensuite par nombre d'heures mensuelles. Les trois premières lignes de ce tableau sont presque toujours là où le gain est le plus net.",
            "Un ordre de grandeur aide à décider. Une tâche de vingt minutes répétée chaque jour ouvré représente plus de soixante-dix heures par an, soit près de deux semaines de travail. Beaucoup de dirigeants découvrent, en additionnant ainsi, que de petites tâches qu'ils jugeaient anodines pèsent bien plus que le projet qu'ils repoussaient. Un exemple parlant : le [montage d'un podcast, où la suppression automatique des silences](/blog/supprimer-automatiquement-les-silences-d-un-podcast) fait gagner plusieurs heures par épisode.",
        ],
      },
      {
        h: "IA, automatisation classique ou script : lequel choisir ?",
        p: [
          "Le réflexe actuel est de tout confier à l'IA. C'est souvent excessif. Quand une tâche suit des règles précises, un script ou un outil d'automatisation classique est plus rapide, moins cher, et surtout prévisible : il fait toujours la même chose. L'IA générative apporte de la souplesse, mais aussi de la variabilité, et il faut contrôler ses résultats.",
          "L'IA devient pertinente quand l'entrée est peu structurée : un mail rédigé librement, un PDF scanné, une description en langage naturel. Elle sait alors extraire l'information ou proposer une formulation, là où une règle fixe échouerait. La combinaison la plus robuste est souvent hybride : l'IA comprend ou rédige, un outil classique exécute, et une personne valide.",
          "Prenons un exemple concret. Générer des centaines de documents personnalisés à partir d'un tableau Excel ne demande aucune IA : un publipostage bien construit suffit, comme nous l'expliquons dans notre article sur le [publipostage de PDF depuis Excel](/blog/publipostage-pdf-depuis-excel). Lire des courriers libres pour en tirer les informations utiles, en revanche, justifie un modèle de langage.",
        ],
      },
      {
        h: "Comment mettre en place une automatisation sans prendre de risque ?",
        p: [
          "Commencez petit, sur un seul processus, avec une personne qui valide chaque résultat au début. Testez sur une vingtaine de cas réels avant d'élargir : vous verrez rapidement les situations que l'outil gère mal, et vous pourrez corriger avant que ça ne coûte quelque chose.",
          "Gardez toujours une trace de ce que l'outil a fait, et un moyen simple de revenir en arrière. Une automatisation qui modifie des données sans journal est un risque, même si elle fonctionne bien. Prévoyez aussi une procédure de repli : si l'outil tombe en panne, comment fait-on le travail à la main ?",
          "Mesurez enfin le gain réel. Comparez le temps passé avant et après sur un mois complet, en incluant le temps de vérification, souvent oublié. Une automatisation qui économise dix heures mais en coûte six de contrôle n'a qu'un gain de quatre heures, et il faut le savoir.",
            "Documentez enfin ce que vous avez mis en place, même en quelques lignes : ce que fait l'outil, où sont les données, qui le surveille. Quand la personne qui l'a conçu est absente, ou quand il faut le faire évoluer six mois plus tard, cette note évite de tout redécouvrir.",
        ],
      },
      {
        h: "Que faire des données sensibles et du RGPD ?",
        p: [
          "C'est la question qui arrête le plus de dirigeants, à raison. Envoyer à un service en ligne des documents contenant des noms de clients, des coordonnées ou des données de santé pose un vrai problème de confidentialité, d'autant que les conditions d'usage et la durée de conservation varient d'un service à l'autre. Vérifiez où sont traitées les données, si elles servent à entraîner des modèles, et ce que prévoit le contrat.",
          "Quand les données sont sensibles, la solution la plus simple est souvent de traiter en local : un outil installé sur l'ordinateur, qui n'envoie rien sur Internet, supprime le problème à la racine. C'est le choix que nous avons fait pour InOneShot, qui génère des documents à partir de données qui ne quittent pas la machine, et pour VectorPop, dont les images restent sur le poste de l'utilisateur.",
          "Dans tous les cas, limitez les données transmises au strict nécessaire, pseudonymisez quand c'est possible, et informez les personnes concernées si leurs données passent par un prestataire. Un registre simple des traitements automatisés vous évitera bien des questions plus tard.",
        ],
      },
      {
        h: "Quand faut-il faire appel à un développeur ?",
        p: [
          "Beaucoup d'automatisations simples se montent sans développeur, avec des outils grand public ou les fonctions déjà présentes dans vos logiciels. Un développeur devient utile quand le processus est spécifique à votre métier, qu'il relie plusieurs logiciels qui ne se parlent pas, ou qu'il doit tourner de façon fiable tous les jours sans que personne ne le surveille.",
          "Dans ce cas, un outil sur mesure bien cadré coûte souvent moins cher sur la durée qu'un empilement d'abonnements, comme le montre notre analyse du [coût réel d'un outil sur mesure sur trois ans](/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans). Le point clé est de cadrer le besoin avant de coder : quelle tâche, quels volumes, quelles exceptions, qui valide.",
        ],
      },
      {
        h: "Quels exemples concrets dans une petite entreprise ?",
        p: [
            "Premier exemple : les documents répétitifs. Attestations, devis, bons de livraison, convocations : tous partent d'un modèle et de quelques données qui changent. Un outil de génération produit les cinquante documents d'une session en quelques minutes, là où la saisie manuelle prend une demi-journée et laisse passer des coquilles. C'est le terrain d'InOneShot, que nous avons conçu pour les organismes de formation.",
            "Deuxième exemple : le tri et l'extraction. Une boîte de réception qui reçoit des demandes de natures variées, des factures à saisir, des fiches à classer : l'IA sait lire un texte libre et en tirer l'objet, le montant ou l'urgence, qu'un outil classique range ensuite au bon endroit. Un humain contrôle les cas douteux, ce qui reste bien plus rapide que de tout traiter à la main.",
            "Troisième exemple : les relances et les rapports. Rappeler les factures impayées, prévenir un client que son dossier avance, compiler un point hebdomadaire : ces messages suivent des règles simples et gagnent à partir à heure fixe. L'IA peut rédiger un brouillon personnalisé, la personne n'a plus qu'à relire et envoyer. Vous gardez le contrôle sur l'envoi, point essentiel quand on parle à un client.",
        ],
      },
      {
        h: "Conclusion",
        p: [
          "Automatiser les tâches répétitives d'une PME avec l'IA demande moins de technologie que de méthode : repérer les tâches fréquentes et stables, choisir l'outil adapté, qu'il s'agisse d'un script ou d'un modèle de langage, tester sur peu de cas, mesurer le gain réel et protéger les données.",
          "Si vous avez une tâche répétitive qui mériterait ce traitement, La Fabrik Numérique conçoit des outils sur mesure pour les petites entreprises. Écrivez-nous depuis la [page de contact](/#contact), ou découvrez d'abord comment [choisir entre un site vitrine et une application web](/blog/site-vitrine-ou-application-web-comment-choisir).",
          "Pour aller plus loin : si vous envisagez de faire développer l'outil lui-même avec l'IA, lisez nos cinq erreurs réelles dans [développer un logiciel avec l'IA : opportunités et limites](/blog/developper-un-logiciel-avec-l-ia-opportunites-et-limites).",
        ],
      },
    ],
    links: [
      {
        label: "Publipostage de PDF depuis Excel",
        url: "/blog/publipostage-pdf-depuis-excel",
      },
      {
        label: "Découvrir InOneShot → inoneshot.fr",
        url: "https://inoneshot.fr",
      },
      {
        label: "Développer un logiciel avec l'IA : opportunités et limites",
        url: "/blog/developper-un-logiciel-avec-l-ia-opportunites-et-limites",
      },
    ],
  },
  {
    id: "build-saas-2026-first-users",
    slug: "creer-un-saas-en-2026-de-l-idee-aux-premiers-utilisateurs",
    title: "Créer un SaaS en 2026 : de l'idée aux premiers utilisateurs",
    metaTitle: "Créer un SaaS en 2026 : de l'idée aux premiers clients",
    metaDescription:
      "Retour d'expérience concret : ce qui se passe entre le lancement d'un SaaS et ses premiers utilisateurs, avec les chiffres réels de nos produits.",
    date: "2026-10-08",
    dateLabel: "8 octobre 2026",
    excerpt:
      "Retour d'expérience réel : ce qui se passe entre le lancement et les premiers utilisateurs, avec les chiffres de nos propres produits, sans enjoliver.",
    tags: ["SaaS", "Lancement", "Retour d'expérience"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Entre l'idée d'un SaaS et ses premiers utilisateurs, la partie technique est la plus courte. Le temps passe surtout à rendre le produit visible, à comprendre qui l'utilise vraiment et à mesurer ce qui se passe. Voici ce que nous avons observé avec nos propres produits, chiffres à l'appui, sans enjoliver.",
          "C'est le premier épisode d'une série sur la construction d'un SaaS en 2026. Pas de recette miracle : un récit de ce qui se passe après la mise en ligne. Les chiffres cités datent de fin septembre 2026 ; nous les mettrons à jour au fil de la série. Pour un angle voisin, lisez [pourquoi un SaaS peut avoir des utilisateurs mais aucune vente](/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente).",
        ],
      },
      {
        h: "De l'idée au produit : la partie que l'on maîtrise",
        p: [
          "Construire est la partie qui dépend de vous : on peut avancer seul, on voit le résultat, on corrige. C'est aussi la plus rassurante, ce qui explique pourquoi on y passe souvent trop de temps. Un produit fonctionnel n'est que le point de départ : il ne prouve pas qu'on en a besoin.",
          "Une règle utile : définir tôt une action précise qui prouve qu'un utilisateur a obtenu de la valeur. Pour VoxCut, c'est le premier export d'un fichier nettoyé. Pour VidScope, c'est un rapport d'outils lu jusqu'au bout. Sans cette définition, on ne sait pas quoi mesurer.",
        ],
      },
      {
        h: "Après le lancement : le silence",
        p: [
          "Le lancement est souvent suivi d'un silence. Pour VidScope, entre le 13 et le 23 septembre, environ 83 visiteurs uniques sont venus sur le site en dix jours, et 3 analyses seulement avaient été faites au total, pour aucune commande. Pourtant, plus de quinze annuaires avaient été soumis, des articles publiés et des mails envoyés. Le problème n'était pas le volume d'actions mais le choix des canaux et l'adéquation du produit à un usage ponctuel.",
          "Ce silence n'est pas un échec en soi : c'est l'information. Il dit qu'il faut mesurer avant d'ajouter des actions.",
        ],
      },
      {
        h: "Les premiers utilisateurs ne ressemblent pas à ce qu'on imagine",
        p: [
          "Le 29 septembre, VoxCut a franchi 1 000 téléchargements cumulés tous canaux : 579 depuis GitHub, 282 depuis Google Play, 104 depuis Softpedia, 36 depuis le Microsoft Store et 5 depuis le Snap Store. Sur Android, 118 installations actives et une note de 4 sur 5 sur 9 avis.",
          "Ce qu'on retient : les téléchargements viennent de canaux inattendus, et un téléchargement n'est pas un utilisateur actif. Il faut regarder où les gens arrivent réellement, pas où on pensait les trouver.",
        ],
      },
      {
        h: "Que mesurer dès le premier jour ?",
        p: [
          "• D'où viennent les visiteurs (canal, pays)",
          "• Combien arrivent jusqu'à la première action de valeur",
          "• Combien reviennent le lendemain, puis la semaine suivante",
          "• À quel moment ils quittent le parcours",
          "Installez ces mesures avant le lancement, pas après : un trou dans les données ne se rattrape pas. Pour nous, le suivi de VidScope n'a démarré que le 13 septembre, ce qui rend impossible toute comparaison avec la période précédente.",
        ],
      },
      {
        h: "Comment garder le cap sans s'éparpiller ?",
        p: [
          "• Choisissez un public précis plutôt que « tout le monde » : un créateur technique n'a pas les mêmes besoins qu'un spectateur occasionnel",
          "• Concentrez-vous sur un ou deux canaux et mesurez avant d'en ouvrir un troisième",
          "• Parlez à vos premiers utilisateurs : un seul retour détaillé vaut plus que cent visites anonymes",
          "• Fixez à l'avance ce qui vous fera changer de direction",
          "Sur le prix, notre réflexion est détaillée dans [comment fixer le prix d'un logiciel SaaS](/blog/comment-fixer-le-prix-d-un-logiciel-saas).",
        ],
      },
      {
        h: "Conclusion : la première année est une année d'apprentissage",
        p: [
          "Un SaaS ne démarre pas à la mise en ligne : il démarre quand on comprend qui l'utilise et pourquoi. Nos produits, VoxCut sur [voxcutpro.com](https://voxcutpro.com) et VidScope sur [vidscope.fr](https://www.vidscope.fr), en sont à cette étape. Dans le prochain épisode, nous parlerons de monétisation : freemium, essai ou abonnement.",
        ],
      },
      {
        h: "Questions fréquentes",
        p: [
          "Combien de temps faut-il pour avoir ses premiers utilisateurs ? Cela dépend du canal et du produit. Les premiers visiteurs peuvent venir en quelques jours, mais des utilisateurs actifs, et plus encore des clients, demandent souvent bien plus de temps.",
          "Quels chiffres suivre au lancement ? La source des visiteurs, la part qui atteint la première action de valeur, le retour à J+1 et J+7, et l'étape où les gens quittent.",
          "Faut-il lancer sur Product Hunt ? C'est un canal parmi d'autres. Il apporte du trafic ponctuel, pas forcément des utilisateurs actifs. Mesurez ce qu'il rapporte vraiment.",
          "Un téléchargement est-il un utilisateur ? Non. Un téléchargement n'est pas un utilisateur actif : regardez les installations actives et le retour au lendemain.",
          "Faut-il mesurer avant ou après le lancement ? Avant. Les données manquantes au lancement ne se reconstituent pas.",
          "---",
        ],
      },
    ],
    links: [
      {
        label: "Pourquoi un SaaS peut avoir des utilisateurs mais aucune vente",
        url: "/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente",
      },
      {
        label: "Comment fixer le prix d'un logiciel SaaS",
        url: "/blog/comment-fixer-le-prix-d-un-logiciel-saas",
      },
      {
        label: "Découvrir VidScope → vidscope.fr",
        url: "https://www.vidscope.fr",
      },
    ],
  },
  {
    id: "freemium-trial-subscription",
    slug: "freemium-essai-gratuit-ou-abonnement-comment-monetiser-un-logiciel",
    title: "Freemium, essai gratuit ou abonnement : comment monétiser un logiciel ?",
    metaTitle: "Freemium, essai ou abonnement : monétiser son logiciel",
    metaDescription:
      "Freemium, essai gratuit ou abonnement : comparatif sans détour des trois modèles de monétisation logicielle et retours d'expérience vécus.",
    date: "2026-10-08",
    dateLabel: "8 octobre 2026",
    excerpt:
      "Trois modèles, leurs forces, leurs pièges, et ce que nous avons choisi pour nos propres logiciels. Un comparatif honnête, sans formule miracle.",
    tags: ["SaaS", "Monétisation", "Pricing"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Il n'existe pas de modèle universel. Le freemium maximise les utilisateurs mais dilue la conversion, l'essai gratuit filtre vers des utilisateurs sérieux, l'abonnement fait vivre un produit qui évolue, et l'achat unique convient aux outils qu'on utilise quelques fois par an. Le bon choix dépend de la fréquence d'usage et de la valeur répétée du produit.",
          "C'est le deuxième épisode de notre série sur la construction d'un SaaS. Après le [premier épisode](/blog/creer-un-saas-en-2026-de-l-idee-aux-premiers-utilisateurs), place à la question qui suit toute mise en ligne : comment gagner de l'argent avec un logiciel. Nous avons choisi des modèles différents selon nos produits, et nous expliquons pourquoi.",
        ],
      },
      {
        h: "Le freemium : beaucoup d'utilisateurs, peu de payants",
        p: [
          "Le freemium offre une version gratuite limitée et vend une version complète. Il abaisse la barrière d'entrée et nourrit le bouche-à-oreille. Son piège : la version gratuite doit être assez utile pour attirer, et assez limitée pour donner envie de payer. Trop généreuse, personne ne paie ; trop restreinte, personne n'essaie.",
          "Les études sur les paywalls se contredisent selon la façon de mesurer (conversion depuis le téléchargement ou depuis l'écran de paiement). Retenez la prudence : aucune règle générale ne remplace un test sur votre produit.",
        ],
      },
      {
        h: "L'essai gratuit : un filtre, pas un cadeau",
        p: [
          "Un essai donne accès à tout pendant une durée limitée. Il convient aux produits dont la valeur apparaît avec l'usage. Son piège : l'utilisateur peut oublier d'essayer, ou perdre le fil avant la fin. Il demande aussi un parcours clair pour atteindre la valeur avant l'échéance.",
        ],
      },
      {
        h: "L'abonnement : pour une valeur qui se renouvelle",
        p: [
          "Un abonnement a du sens quand le produit rend un service continu : hébergement, données mises à jour, usage régulier. Il finance l'évolution du produit. Mais il se heurte à une résistance : les gens n'aiment pas payer chaque mois un outil qu'ils utilisent deux fois par an.",
        ],
      },
      {
        h: "L'achat unique : pour les outils occasionnels",
        p: [
          "Pour un logiciel qu'on ouvre de temps en temps, un paiement unique est souvent mieux accepté. L'inconvénient pour l'éditeur : un revenu ponctuel, sans récurrence, qui demande de continuer à trouver de nouveaux clients.",
        ],
      },
      {
        h: "Ce que nous avons choisi, produit par produit",
        p: [
          "• VectorPop : gratuit avec 5 exports SVG pour essayer sur de vrais fichiers, puis une version Pro à 39 € en paiement unique. Un vectoriseur se sert quelques fois par an : un abonnement serait mal perçu.",
          "• VoxCut : une version gratuite avec une limite de durée par fichier, puis une version Pro en achat unique. Le public traite des fichiers de durées très variables.",
          "• VidScope : une formule gratuite de 2 analyses, un pass de 9 € pour 5 vidéos, un abonnement Pro à 19 € par mois pour 15 analyses et une licence à vie à 149 €, avec une offre de lancement à 79 €. Le coût d'une analyse (modèles d'IA) justifie des quotas.",
          "Ces choix ne sont pas définitifs. Nous les mesurons, comme expliqué dans [comment fixer le prix d'un logiciel SaaS](/blog/comment-fixer-le-prix-d-un-logiciel-saas).",
        ],
      },
      {
        h: "Comment choisir pour votre produit ?",
        p: [
          "• À quelle fréquence l'utilisateur en a-t-il besoin ? Rare : achat unique. Régulier : abonnement.",
          "• Le produit a-t-il un coût variable à chaque usage (calcul, API) ? Alors prévoyez des quotas.",
          "• La valeur se voit-elle en quelques minutes ? Alors le freemium ou l'essai fonctionnent.",
          "• Pouvez-vous mesurer la conversion ? Sans cela, vous choisissez à l'aveugle.",
        ],
      },
      {
        h: "Conclusion : choisissez un modèle, mesurez, puis ajustez",
        p: [
          "Le modèle de monétisation est une hypothèse. Choisissez celui qui correspond à l'usage réel, mesurez la conversion, et ajustez avec des données. Pour comprendre pourquoi des utilisateurs ne paient pas, lisez [pourquoi un SaaS peut avoir des utilisateurs mais aucune vente](/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente). Vous pouvez voir nos modèles à l'œuvre sur [vectorpop.fr](https://www.vectorpop.fr), [voxcutpro.com](https://voxcutpro.com) et [vidscope.fr](https://www.vidscope.fr).",
          "Une fois le modèle choisi, reste à présenter l'offre : voyez [comment concevoir un paywall efficace pour une application](/blog/comment-concevoir-un-paywall-efficace-pour-une-application).",
        ],
      },
      {
        h: "Questions fréquentes",
        p: [
          "Quel est le meilleur modèle de monétisation pour un logiciel ? Il n'y en a pas de meilleur en général : cela dépend de la fréquence d'usage, du coût par usage et de la valeur répétée du produit.",
          "Freemium ou essai gratuit ? Le freemium attire plus de monde, l'essai filtre les utilisateurs sérieux. Testez les deux sur votre produit si possible.",
          "L'achat unique est-il encore viable ? Oui pour des outils occasionnels, à condition de continuer à acquérir de nouveaux clients, puisque le revenu n'est pas récurrent.",
          "Quand un abonnement est-il justifié ? Quand le produit rend un service continu ou a un coût récurrent, comme l'hébergement ou des calculs à chaque usage.",
          "Comment savoir si le modèle fonctionne ? En mesurant la conversion entre l'usage gratuit, l'écran de paiement et l'achat.",
          "---",
        ],
      },
    ],
    links: [
      {
        label: "Comment concevoir un paywall efficace",
        url: "/blog/comment-concevoir-un-paywall-efficace-pour-une-application",
      },
      {
        label: "Créer un SaaS en 2026 : de l'idée aux premiers utilisateurs",
        url: "/blog/creer-un-saas-en-2026-de-l-idee-aux-premiers-utilisateurs",
      },
      {
        label: "Comment fixer le prix d'un logiciel SaaS",
        url: "/blog/comment-fixer-le-prix-d-un-logiciel-saas",
      },
      {
        label: "Découvrir VectorPop → vectorpop.fr",
        url: "https://www.vectorpop.fr",
      },
    ],
  },
  {
    id: "downloads-without-purchase",
    slug: "pourquoi-les-utilisateurs-telechargent-une-application-sans-l-acheter",
    title: "Pourquoi les utilisateurs téléchargent une application sans l'acheter ?",
    metaTitle: "Pourquoi télécharger une application sans l'acheter ?",
    metaDescription:
      "344 installations, 240 vues du paywall, 0 achat : analyse chiffrée d'un entonnoir réel pour comprendre pourquoi les utilisateurs n'achètent pas.",
    date: "2026-10-08",
    updated: "2026-11-05",
    dateLabel: "8 octobre 2026",
    excerpt:
      "344 installations, 151 traitements, 240 vues du paywall, 26 clics, aucun achat : l'analyse d'un entonnoir réel et les hypothèses qu'il permet.",
    tags: ["SaaS", "Conversion", "Données"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Les gens téléchargent beaucoup d'applications et n'en achètent presque aucune, pour des raisons qu'un entonnoir chiffré permet de localiser : le public, le moment où le paiement est proposé, ce que la version gratuite laisse faire et le prix. Voici l'entonnoir réel de notre application Android, sans enjolivement.",
          "C'est le troisième épisode de notre série sur la construction d'un SaaS. Les chiffres viennent de notre suivi PostHog sur 28 jours, relevés début octobre 2026, pour VoxCut sur Android. « Personnes » veut dire installations : un même utilisateur peut compter plusieurs fois. Pour le contexte, lisez [pourquoi un SaaS peut avoir des utilisateurs mais aucune vente](/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente).",
        ],
      },
      {
        h: "À quoi ressemble l'entonnoir réel ?",
        p: [
          "Sur 28 jours : 344 installations. 151 personnes ont traité un fichier. 240 ont vu l'écran de paiement. 26 ont cliqué sur acheter. Aucun achat réel n'a été enregistré. Le seul événement d'achat vu dans les données était un test de licence fait par nous.",
          "Autre chiffre : sur 146 personnes qui ont terminé un traitement, 12 seulement sont revenues un deuxième jour.",
        ],
      },
      {
        h: "Quelles hypothèses ces chiffres permettent-ils ?",
        p: [
          "Un entonnoir ne dit pas pourquoi, il dit où. Trois pistes ressortent.",
          "• Un public qui n'est pas prêt à payer ce prix. Les vues du paywall viennent surtout de pays à faible pouvoir d'achat : 53 pour l'Inde, 40 pour les États-Unis, puis l'Égypte, le Brésil et le Bangladesh. Le prix de départ y est peut-être trop élevé.",
          "• Un blocage au mauvais moment. Une limite de durée de cinq minutes a bloqué 71 personnes, dont deux seulement ont cliqué pour acheter. Un blocage sec sans alternative décourage plus qu'il ne convertit.",
          "• Un besoin occasionnel. Peu de gens reviennent le lendemain : un outil qu'on utilise une fois n'appelle pas un achat.",
        ],
      },
      {
        h: "Pourquoi le moment du blocage compte-t-il ?",
        p: [
          "Sur la version PC de la même application, une personne qui dépasse la limite se voit proposer un export partiel des premières minutes ; sur Android, le blocage était sec. Un export partiel laisse voir la valeur avant de demander de payer. Quand on bloque sans montrer de résultat, l'utilisateur n'a rien vu qui justifie de payer. C'est la leçon qui revient dans toutes les études sur les paywalls : le moment compte autant que le prix.",
        ],
      },
      {
        h: "Que testons-nous pour comprendre ?",
        p: [
          "Plutôt que de tout changer, nous testons un changement à la fois, pour savoir lequel a joué.",
          "• Un prix par pays : en Inde, le prix à vie a été ramené de 1 650 à 249 roupies le 5 octobre, en gardant d'autres pays comme témoins, avec un bilan prévu environ quatre semaines plus tard",
          "• Un export partiel à la place du blocage sec, prévu dans une prochaine version",
          "• L'enregistrement de la durée réelle des fichiers au moment du blocage, qui manquait pour comprendre",
          "Mise à jour du 5 novembre 2026 : les résultats sont publiés dans [comment concevoir un paywall efficace](/blog/comment-concevoir-un-paywall-efficace-pour-une-application). Ils nuancent ce que nous écrivons ici sur le blocage sec : trois de nos cinq premières ventes sont venues d'une limite. L'export partiel n'est toujours pas livré sur Android.",
        ],
      },
      {
        h: "Comment lire vos propres chiffres sans vous tromper ?",
        p: [
          "• Distinguez installations et personnes réelles",
          "• Regardez la conversion par pays, pas seulement globale",
          "• Méfiez-vous des petits nombres : 26 clics n'autorisent aucune conclusion fine",
          "• Changez une seule variable à la fois",
          "Pour choisir un modèle économique en connaissance de cause, lisez [freemium, essai gratuit ou abonnement](/blog/freemium-essai-gratuit-ou-abonnement-comment-monetiser-un-logiciel).",
        ],
      },
      {
        h: "Conclusion : un téléchargement est une question, pas une réponse",
        p: [
          "Un téléchargement montre de la curiosité, pas une intention d'achat. L'entonnoir dit où l'on perd les gens ; à nous de tester pourquoi. Vous pouvez suivre l'évolution de VoxCut sur [voxcutpro.com](https://voxcutpro.com).",
        ],
      },
      {
        h: "Questions fréquentes",
        p: [
          "Pourquoi les gens téléchargent-ils sans acheter ? Curiosité, besoin occasionnel, prix inadapté au pays, blocage au mauvais moment : un entonnoir chiffré aide à voir laquelle de ces causes domine.",
          "Quel est un taux de conversion normal ? Il varie énormément selon le produit et la manière de mesurer. Comparez-vous à votre propre historique plutôt qu'à des moyennes.",
          "Faut-il baisser le prix ? Peut-être, mais testez-le sans changer autre chose, et par pays si votre public est international.",
          "Un blocage sec est-il une mauvaise idée ? Pas toujours : il décourage les curieux, mais trois de nos cinq premières ventes sont venues d'une limite. Montrer d'abord un résultat, comme un export partiel, reste une bonne raison de payer.",
          "Combien de données faut-il pour conclure ? Beaucoup plus que quelques dizaines de clics. Avec de petits nombres, parlez d'hypothèses, pas de conclusions.",
          "---",
        ],
      },
    ],
    links: [
      {
        label: "Comment concevoir un paywall efficace",
        url: "/blog/comment-concevoir-un-paywall-efficace-pour-une-application",
      },
      {
        label: "Pourquoi un SaaS peut avoir des utilisateurs mais aucune vente",
        url: "/blog/pourquoi-un-saas-a-des-utilisateurs-mais-aucune-vente",
      },
      {
        label: "Freemium, essai gratuit ou abonnement",
        url: "/blog/freemium-essai-gratuit-ou-abonnement-comment-monetiser-un-logiciel",
      },
      {
        label: "Découvrir VoxCut → voxcutpro.com",
        url: "https://voxcutpro.com",
      },
    ],
  },
  {
    id: "effective-paywall",
    slug: "comment-concevoir-un-paywall-efficace-pour-une-application",
    title: "Comment concevoir un paywall efficace pour une application ?",
    metaTitle: "Comment concevoir un paywall efficace pour une application ?",
    metaDescription:
      "588 vues du paywall, 63 clics, 5 ventes : ce que nos chiffres réels disent du moment, du contenu et du prix d'un écran de paiement, et les erreurs à éviter.",
    date: "2026-11-05",
    dateLabel: "5 novembre 2026",
    excerpt:
      "588 vues du paywall, 63 clics, 5 ventes : ce que nos chiffres disent du moment, du message et du prix d'un écran de paiement, avec une correction de notre épisode précédent.",
    tags: ["SaaS", "Conversion", "Données"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Un paywall efficace apparaît au moment où l'utilisateur a un besoin réel, annonce clairement ce qu'il obtient et ce que cela coûte, laisse une sortie, et fonctionne techniquement. Son design compte moins que ces quatre points. Nos propres chiffres montrent aussi qu'une limite bien placée vend mieux qu'on ne le croit, et qu'un prix mal adapté au pays fait fuir en quelques secondes.",
          "Un paywall est l'écran où l'on demande de payer. C'est le quatrième épisode de notre série sur la construction d'un SaaS. Dans le précédent, [pourquoi les utilisateurs téléchargent sans acheter](/blog/pourquoi-les-utilisateurs-telechargent-une-application-sans-l-acheter), nous n'avions aucune vente et promettions de publier la suite, bonne ou mauvaise. La voici, avec une correction de ce que nous avions écrit.",
        ],
      },
      {
        h: "Que disent nos chiffres réels ?",
        p: [
          "Du 1er septembre au 31 octobre 2026, sur VoxCut pour Android, robots de test exclus : 874 installations, 588 personnes ont vu un paywall, 63 ont cliqué pour acheter, 50 ont ouvert la feuille de paiement Google Play, 38 l'ont annulée, et 5 ont réellement acheté. Cela fait environ 0,6 % des installations.",
          "Cinq ventes, c'est très peu : tout ce qui suit est une piste, pas une loi. Mais c'est plus instructif que zéro, parce qu'on peut regarder qui a acheté, et à quel moment.",
        ],
      },
      {
        h: "Quand faut-il montrer le paywall ?",
        p: [
          "La règle habituelle dit : après que l'utilisateur a vu un résultat. Elle reste bonne, mais nos données la complètent. Le bon moment est celui où le besoin apparaît.",
          "Dans l'épisode précédent, nous écrivions qu'un blocage sec décourage plus qu'il ne convertit : notre limite de cinq minutes avait bloqué 71 personnes pour 2 clics. Les ventes suivantes nous ont donné en partie tort. Trois de nos cinq acheteurs sont arrivés par une limite : deux podcasteurs dont le fichier dépassait les cinq minutes, une personne arrivée au bout des trois exports quotidiens. Ils ont acheté dans la même séance, 20 à 40 minutes après l'installation. La limite n'a pas fait fuir ceux qui avaient un vrai besoin, elle leur a montré ce qu'ils achetaient.",
          "Les deux autres ont acheté dans la première minute, avant tout usage : le paywall d'entrée sert les gens déjà décidés. À l'inverse, les personnes qui traitent des vidéos courtes tiennent dans la version gratuite et n'achètent jamais. Une limite ne vend que si elle touche le cas d'usage qui mérite de payer.",
        ],
      },
      {
        h: "Que doit dire le paywall ?",
        p: [
          "• Ce que l'utilisateur obtient, en bénéfices concrets, pas en liste de fonctions",
          "• Le prix clair, avec sa durée de validité : paiement unique ou récurrent",
          "• Une réassurance : garantie de remboursement, absence d'abonnement caché",
          "• Un bouton orienté bénéfice plutôt que générique",
          "• Une sortie : continuer en version gratuite, sans culpabiliser",
          "La transparence n'est pas qu'une question de morale. Adapty cite le cas de Blinkist, dont l'écran annonçant à l'avance le jour du rappel et celui de la facturation a augmenté la conversion et réduit les plaintes.",
        ],
      },
      {
        h: "Le prix se joue-t-il sur le paywall ?",
        p: [
          "Oui, et plus vite qu'on ne le pense. Sur 52 annulations de la feuille de paiement, 41 ont eu lieu en moins de dix secondes, alors que nos acheteurs prennent de 17 à 156 secondes. Ces personnes ne se sont pas perdues dans la saisie d'une carte : elles ont regardé le prix et sont parties. Environ 90 % d'entre elles venaient de pays où notre prix, converti automatiquement, restait celui d'un pays riche.",
          "Notre test en Inde, annoncé dans l'épisode précédent, ne tranche pas : 146 installations et une seule vente à 249 roupies après la baisse. C'est trop peu pour conclure, et il faudrait un volume sans rapport avec le nôtre. Nous gardons l'idée, pas la preuve. Pour le raisonnement complet, lisez [comment fixer le prix d'un logiciel SaaS](/blog/comment-fixer-le-prix-d-un-logiciel-saas).",
        ],
      },
      {
        h: "Hard paywall ou soft paywall ?",
        p: [
          "Les études se contredisent, parce qu'elles ne mesurent pas la même chose. Le [rapport 2026 de RevenueCat](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026/) compte depuis le téléchargement et donne l'avantage au paywall dur : environ 10,7 % contre 2,1 % pour le freemium. Le [rapport d'Adapty](https://adapty.io/state-of-paywalls/report/) compte depuis l'écran de paiement et donne l'avantage au paywall souple. Le premier chiffre comporte un biais : un paywall dur fait partir les curieux dès le début, et il reste surtout les gens décidés.",
          "Ces deux éditeurs vendent des outils de monétisation d'abonnements mobiles. Leurs chiffres donnent une tendance, pas une référence pour une application à achat unique comme la nôtre. Notre conclusion prudente : pour une petite application, testez, et choisissez d'abord [votre modèle économique](/blog/freemium-essai-gratuit-ou-abonnement-comment-monetiser-un-logiciel).",
        ],
      },
      {
        h: "Quelle erreur coûte le plus cher ?",
        p: [
          "Un paywall qui ne fonctionne pas, ou qui fonctionne mal sans le dire. En septembre, nous avons trouvé deux bugs dans le code d'achat partagé par nos trois applications Android. Le premier : certaines transactions étaient ignorées sans être validées, or Google rembourse automatiquement un achat non validé après trois jours. Le second : un double clic sur « acheter » pouvait lancer deux paiements, et un client a bien été débité deux fois.",
          "Notre premier correctif a créé un nouveau problème, trouvé à la relecture : après une annulation, le bouton d'achat ne répondait plus jusqu'au redémarrage de l'application. Seul un achat de test complet, sur un vrai appareil, a confirmé que le parcours marchait. Les tests automatiques ne remplacent pas ce geste.",
          "Ce correctif avait été écrit avec un assistant IA, et c'est un second assistant qui l'a relu : nous revenons sur cet épisode et quatre autres dans [développer un logiciel avec l'IA : opportunités et limites](/blog/developper-un-logiciel-avec-l-ia-opportunites-et-limites).",
        ],
      },
      {
        h: "Comment mesurer un paywall sans se tromper ?",
        p: [
          "• Excluez les robots : le rapport de pré-lancement de Google Play installe votre application et clique sur « acheter ». Depuis septembre, tous les clics d'achat enregistrés aux États-Unis venaient de ces robots",
          "• Excluez vos propres achats de test et les achats pirates",
          "• Mesurez chaque étape : vue, clic, ouverture du paiement, annulation, achat",
          "• Changez une variable à la fois : prix, texte ou moment",
          "• Avec de petits nombres, parlez d'hypothèses : cinq ventes n'autorisent aucune conclusion ferme",
        ],
      },
      {
        h: "Conclusion : le meilleur paywall arrive quand le besoin est là, et il marche",
        p: [
          "Un bon paywall tient en trois points : le bon moment, un message clair avec un prix adapté, un parcours d'achat testé. Le reste, couleurs et animations, vient après. Vous pouvez voir le nôtre sur [VoxCut](https://voxcutpro.com).",
        ],
      },
    ],
    faq: [
      {
        q: "Quand afficher un paywall ?",
        a:
          "Quand l'utilisateur a un besoin réel : après un premier résultat, ou au moment où il atteint une limite qui touche son usage.",
      },
      {
        q: "Une limite gratuite fait-elle fuir les utilisateurs ?",
        a:
          "Pas ceux qui ont un vrai besoin : trois de nos cinq ventes sont venues d'une limite. Elle ne vend rien si l'usage courant tient dans la version gratuite.",
      },
      {
        q: "Vaut-il mieux un paywall dur ou souple ?",
        a:
          "Les études se contredisent selon la méthode de mesure. Testez sur votre produit.",
      },
      {
        q: "Comment vérifier que l'achat fonctionne ?",
        a:
          "En faisant un achat de test complet sur un vrai appareil, avant chaque mise en ligne.",
      },
      {
        q: "Faut-il proposer un essai gratuit ?",
        a:
          "Souvent utile quand la valeur apparaît avec l'usage, mais vérifiez les règles des boutiques d'applications avant de l'afficher.",
      },
    ],
    links: [
      {
        label: "Pourquoi les utilisateurs téléchargent sans acheter",
        url: "/blog/pourquoi-les-utilisateurs-telechargent-une-application-sans-l-acheter",
      },
      {
        label: "Comment fixer le prix d'un logiciel SaaS",
        url: "/blog/comment-fixer-le-prix-d-un-logiciel-saas",
      },
      {
        label: "Découvrir VoxCut → voxcutpro.com",
        url: "https://voxcutpro.com",
      },
      {
        label: "Développer un logiciel avec l'IA : opportunités et limites",
        url: "/blog/developper-un-logiciel-avec-l-ia-opportunites-et-limites",
      },
    ],
  },
  {
    id: "build-software-with-ai",
    slug: "developper-un-logiciel-avec-l-ia-opportunites-et-limites",
    title: "Développer un logiciel avec l'IA : opportunités et limites",
    metaTitle: "Développer un logiciel avec l'IA : opportunités et limites",
    metaDescription:
      "Ce que l'IA change vraiment quand on développe un logiciel, et cinq erreurs réelles, datées, qu'elle n'a pas évitées dans nos propres applications.",
    date: "2026-11-12",
    dateLabel: "12 novembre 2026",
    excerpt:
      "Nous développons nos applications avec des assistants IA. Ce qu'ils accélèrent vraiment, cinq erreurs réelles qu'ils n'ont pas évitées, et les garde-fous que nous en avons tirés.",
    tags: ["IA", "Développement", "Retour d'expérience"],
    sections: [
      {
        h: "Introduction",
        p: [
          "L'IA accélère nettement l'écriture du code, la recherche d'erreurs et les tâches répétitives, mais elle ne remplace ni la définition du besoin, ni les tests, ni la relecture. Dans nos projets, les erreurs les plus coûteuses n'étaient pas des fautes de syntaxe : c'était du code plausible, qui fonctionnait en apparence, et que seul un test complet ou une relecture attentive a démasqué.",
          "Nous développons nos logiciels avec l'aide d'assistants IA : VoxCut, VectorPop, Nyctale, VidScope et les autres applications du studio. Cet article ne vante pas la méthode et ne la condamne pas. Il rapporte ce qui a bien marché et cinq erreurs réelles, datées, que l'outil n'a pas évitées. Pour notre philosophie de fond, lisez [pourquoi nous construisons nos propres outils](/blog/pourquoi-construire-ses-propres-outils).",
        ],
      },
      {
        h: "Qu'est-ce que l'IA change vraiment ?",
        p: [
          "Le changement le plus visible est la vitesse, mais ce n'est pas le plus important. Ce qui change vraiment, c'est ce qu'une très petite équipe peut entreprendre.",
          "• Les tâches répétitives : traduire une interface, écrire des tests, préparer des scripts de publication. L'interface de VoxCut pour Android existe en 15 langues, et ses fiches sur Google Play en 86. Sans assistant, nous ne l'aurions pas fait",
          "• L'exploration : essayer deux approches avant de choisir. Pour VidScope, nous avons comparé plusieurs tailles de découpage et plusieurs modèles sur la même vidéo avant de décider, un essai qui coûtait trop cher en temps auparavant",
          "• La relecture : un assistant à qui l'on donne un fichier à lire repère des oublis qu'on ne voit plus, à condition de lui poser la question",
          "• L'accessibilité : une personne seule peut maintenir plusieurs applications, sur plusieurs plateformes, ce qui demandait autrefois une petite équipe",
          "Le gain est réel. Mais il porte sur la production. La vérification, elle, reste aussi longue qu'avant, et c'est là que se logent les erreurs qui suivent.",
        ],
      },
      {
        h: "Quelles erreurs l'IA n'a-t-elle pas évitées chez nous ?",
        p: [
          "Cinq exemples réels, tous corrigés depuis.",
          "• Une fonction payante devenue gratuite (septembre). Dans la version 2.0.0 de VoxCut pour Android, le débruitage et la normalisation du son, censés être réservés à la version Pro, n'avaient aucune vérification : ils étaient gratuits pour tout le monde. C'est un autre assistant IA, à qui nous avions donné le code à relire, qui l'a repéré trois jours après la sortie. Correction le jour même",
          "• Un correctif qui créait deux bugs (septembre). Notre code d'achat Android ignorait certaines transactions sans les valider. Le premier correctif, écrit avec un assistant, a été relu par un second : il rendait le bouton d'achat inutilisable après une annulation, et dans un cas rare, il validait un vrai paiement sans débloquer la version Pro. L'histoire complète est dans [comment concevoir un paywall efficace](/blog/comment-concevoir-un-paywall-efficace-pour-une-application)",
          "• Des liens faux présentés comme officiels (septembre). VidScope cherche le site officiel des outils cités dans une vidéo. Le code acceptait une page dès qu'elle contenait le nom de l'outil : la base de données Neon renvoyait vers un studio de cinéma, l'outil Codex vers une norme alimentaire. Nous l'avons corrigé avec une vérification plus stricte et des tests unitaires",
          "• Une analyse partielle sans avertissement (septembre). Une ligne coupait le texte à 15 000 caractères : une vidéo de 7 h 29 n'était analysée que sur ses 12 premières minutes, sans que l'utilisateur le sache. Le correctif découpe le texte en morceaux et affiche « analyse partielle » quand tout n'a pas pu être traité",
          "• Un secret affiché à l'écran (octobre). Pendant une session de travail, une commande de vérification a affiché un morceau de jeton de licence dans sa sortie. Il n'a pas été enregistré dans le dépôt, mais il a été traité comme exposé",
          "Dans chaque cas, ce qui a manqué n'est pas du code. C'est une question que personne n'avait posée : qui a le droit d'utiliser cette fonction ? que se passe-t-il si l'achat est annulé ? cette page est-elle vraiment la bonne ? le texte entier a-t-il été lu ?",
        ],
      },
      {
        h: "Pourquoi ces erreurs passent-elles inaperçues ?",
        p: [
          "Un assistant IA écrit du code plausible. Un code plausible compile, s'affiche et semble marcher sur l'exemple qu'on essaie. Les défauts apparaissent ailleurs : sur les cas limites (une vidéo de sept heures, un nom d'outil qui est aussi un mot courant), sur les parcours complets (acheter, annuler, rouvrir l'application), et au contact des services externes (Google Play, les moteurs de recherche).",
          "Le correctif lui-même peut se tromper de la même façon. Après la correction de la troncature de VidScope, un filtre censé écarter les outils inventés vérifiait que le nom figurait dans la transcription. Il a écarté FastAPI et PostgreSQL, parce que les sous-titres automatiques écrivaient « fast API » et « postgress ». Le code était logique ; la réalité était plus désordonnée.",
          "Enfin, l'IA code ce qu'on lui demande. Notre première limite gratuite sur VoxCut Android se mesurait en mégaoctets : une vidéo 4K de 45 secondes était bloquée, un podcast d'une heure passait. Le code était juste ; c'est le critère qui était mauvais, et c'était notre décision. Plus le code s'écrit vite, plus on est tenté de vérifier moins. Le piège est de confondre fluidité et exactitude.",
        ],
      },
      {
        h: "Quelles pratiques réduisent le risque ?",
        p: [
          "• Tester chaque parcours de bout en bout, surtout ceux qui touchent à l'argent : un achat de test complet sur un vrai appareil avant chaque mise en ligne",
          "• Faire relire le code par un second regard, humain ou autre assistant, avec une question précise : « quelles fonctions payantes sont accessibles sans payer ? » vaut mieux que « relis ce fichier »",
          "• Garder des tests automatiques sur les règles critiques : accès payants, validation des liens, découpage des longs textes",
          "• Surveiller les secrets : un jeton ou une clé ne doit apparaître ni dans une sortie, ni dans un message d'erreur, ni dans un dépôt. Nous avons aussi trouvé une clé d'API dans des journaux d'erreur, où elle figurait dans une adresse",
          "• Mesurer la qualité sur des exemples réels : pour VidScope, quatre vidéos de 47 minutes à 7 h 29, étiquetées à la main, nous servent de référence avant chaque changement de modèle ou de consigne",
          "• Ne pas faire travailler deux assistants sur le même fichier en même temps : le 9 septembre, deux sessions ont corrigé le même problème en parallèle, et il a fallu vérifier qu'il ne restait pas de doublons",
          "Pour la sécurité, les références de l'[OWASP](https://owasp.org) rappellent les erreurs les plus courantes, et elles valent aussi pour le code écrit par une IA.",
        ],
      },
      {
        h: "Faut-il développer son logiciel avec l'IA ?",
        p: [
          "Oui pour prototyper, apprendre et accélérer ; avec prudence pour tout ce qui touche à l'argent, à la sécurité et aux données personnelles. Notre règle : aller vite sur ce qui est réversible, lentement sur ce qui ne l'est pas. Une faute de traduction se corrige en cinq minutes ; un client débité sans accès coûte la confiance.",
          "La question de départ reste la même qu'avant l'IA : faut-il vraiment construire ? L'IA baisse le coût de fabrication, pas celui de se tromper de projet. Pour faire ce calcul, lisez [outil sur mesure ou SaaS : le coût réel sur 3 ans](/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans). Et si votre objectif est d'abord de gagner du temps dans une petite entreprise, voyez [comment automatiser les tâches répétitives d'une PME avec l'IA](/blog/automatiser-taches-repetitives-pme-avec-l-ia).",
          "Faut-il savoir programmer ? Pas pour obtenir un prototype. Mais pour repérer les erreurs décrites plus haut, il faut comprendre ce que le code fait et savoir quelles questions lui poser. C'est cette compétence qui fait la différence entre un outil qui marche en démonstration et un outil qui marche chez vos clients.",
        ],
      },
      {
        h: "Conclusion : l'IA accélère, la vérification protège",
        p: [
          "L'IA est un excellent assistant, pas un garant de qualité. Elle nous permet de construire et de maintenir des applications qu'un studio d'une personne n'aurait pas pu tenir seul. Elle ne nous a jamais dispensés de tester, de relire et de mesurer, et chaque fois que nous l'avons oublié, un utilisateur l'a remarqué avant nous. Si vous avez un projet d'outil et que vous voulez en parler, [écrivez-nous](/#contact).",
        ],
      },
    ],
    faq: [
      {
        q: "L'IA peut-elle développer un logiciel entier ?",
        a:
          "Elle peut produire une grande partie du code. La définition du besoin, les tests, la relecture et les décisions restent à la charge de l'équipe.",
      },
      {
        q: "Quels sont les principaux risques ?",
        a:
          "Du code plausible mais faux sur les cas limites, des oublis sur les paiements et la sécurité, et une confiance excessive due à la vitesse.",
      },
      {
        q: "Que faut-il toujours vérifier à la main ?",
        a:
          "Les paiements, les accès réservés, les données personnelles et les secrets, avec un test complet sur un vrai appareil.",
      },
      {
        q: "Une IA peut-elle relire le code d'une autre IA ?",
        a:
          "Oui, et c'est utile : chez nous, une relecture par un second assistant a trouvé une fonction payante restée gratuite et deux bugs dans un correctif. Mais elle ne remplace pas le test réel du parcours.",
      },
      {
        q: "Cela baisse-t-il le coût d'un projet ?",
        a:
          "Cela baisse le coût de construire. Cela ne réduit pas le coût de construire la mauvaise chose.",
      },
    ],
    links: [
      {
        label: "Comment cacher un jeu dans une page web sans frustrer les visiteurs",
        url: "/blog/comment-cacher-un-jeu-dans-une-page-web-retour-d-experience",
      },
      {
        label: "Pourquoi nous construisons nos propres outils",
        url: "/blog/pourquoi-construire-ses-propres-outils",
      },
      {
        label: "Outil sur mesure ou SaaS : le coût réel sur 3 ans",
        url: "/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans",
      },
      {
        label: "Comment concevoir un paywall efficace",
        url: "/blog/comment-concevoir-un-paywall-efficace-pour-une-application",
      },
    ],
  },
  {
    id: "custom-software-when",
    slug: "quand-developper-un-logiciel-sur-mesure",
    title: "Quand faut-il développer un logiciel sur mesure ?",
    metaTitle: "Quand développer un logiciel sur mesure ? 5 questions pour décider",
    metaDescription:
      "Un logiciel sur mesure n'est pas toujours la bonne réponse. Cinq questions pour choisir entre outil existant, assemblage et développement, avec les coûts cachés à connaître.",
    date: "2026-11-19",
    dateLabel: "19 novembre 2026",
    excerpt:
      "Un logiciel sur mesure n'est pas toujours la bonne réponse. Cinq questions pour décider entre un outil existant, un assemblage et un développement, avec les coûts cachés à connaître.",
    tags: ["Logiciel sur mesure", "Décision", "PME"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Développez un logiciel sur mesure quand votre processus est vraiment spécifique, que les outils existants vous obligent à des contournements coûteux, et que le besoin va durer plusieurs années. Dans tous les autres cas, un outil existant, éventuellement assemblé à d'autres, coûte moins cher et se met en place plus vite.",
          "La question revient dans presque toutes les petites entreprises : faut-il acheter un logiciel du marché, bricoler avec des tableurs ou faire développer quelque chose ? La réponse dépend moins de la technique que de la nature du besoin. Nous construisons nous-mêmes nos outils, et nous partons du principe que le sur-mesure doit justifier sa place.",
          "Cet article propose cinq questions à poser dans l'ordre, des coûts souvent oubliés et une manière simple de trancher sans se laisser guider par l'enthousiasme du moment. Pour la comparaison chiffrée dans la durée, lisez aussi [outil sur mesure ou SaaS : le coût réel sur 3 ans](/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans).",
        ],
      },
      {
        h: "Votre besoin est-il vraiment spécifique ?",
        p: [
          "Un besoin est spécifique quand ce qui vous distingue de vos concurrents passe par ce processus. Une facturation classique ne l'est pas : de nombreux outils la font très bien. Un calcul de devis propre à votre métier, une règle de planification particulière ou un enchaînement de contrôles réglementaires peut l'être.",
          "Le test : décrivez le processus à l'éditeur d'un logiciel du marché. S'il répond « oui, on fait ça » sans effort, achetez. S'il faut lui expliquer pendant une heure pourquoi votre cas est différent, regardez d'abord si la différence est vraiment utile à vos clients ou si c'est une habitude. Beaucoup de besoins pris pour spécifiques sont en réalité des habitudes de travail qu'un outil standard peut absorber avec un petit ajustement.",
          "Posez-vous aussi la question à l'envers : si vous deviez changer votre façon de faire pour utiliser un outil standard, vos clients s'en apercevraient-ils ? Si la réponse est non, le besoin n'est pas spécifique, il est confortable. Le sur-mesure est justifié quand l'adapter à un outil du marché dégraderait ce que vous vendez, pas quand il demande simplement de changer d'habitude.",
        ],
      },
      {
        h: "Quels contournements les outils existants vous imposent-ils ?",
        p: [
          "Un contournement est une étape que vous faites à la main parce que l'outil ne sait pas la faire : ressaisir des données d'un logiciel à l'autre, corriger un export, contrôler à l'œil un résultat. Un seul contournement occasionnel n'est pas un argument. Un contournement quotidien, qui consomme des heures chaque semaine, en est un.",
          "• Comptez le temps réel perdu par semaine, pas le temps perçu : notez-le pendant deux semaines.",
          "• Demandez-vous si un connecteur, une automatisation ou un tableur mieux construit règle le problème.",
          "• Vérifiez si une autre offre du marché a déjà la fonction qui manque.",
          "• Notez les erreurs que le contournement provoque : une ressaisie manuelle est aussi une source d'oublis et de fautes.",
          "Souvent, une petite automatisation entre deux outils existants suffit, comme dans [l'automatisation des tâches répétitives d'une PME](/blog/automatiser-taches-repetitives-pme-avec-l-ia). Le sur-mesure ne devient intéressant que lorsque ces solutions intermédiaires ont été essayées ou écartées pour de bonnes raisons, et que le contournement subsiste malgré elles.",
        ],
      },
      {
        h: "Le besoin va-t-il durer ?",
        p: [
          "Un logiciel sur mesure se rentabilise sur plusieurs années. Si le besoin est lié à un projet ponctuel, à une activité encore en test ou à un processus qui va changer, le risque est de payer un développement qui ne servira plus. Plus le processus est stable, plus le sur-mesure devient raisonnable.",
          "À l'inverse, si vous n'êtes pas sûr de votre processus, commencez avec un outil existant ou un prototype léger : vous apprendrez ce dont vous avez vraiment besoin avant de figer le développement. Un prototype jeté coûte beaucoup moins qu'un logiciel complet dont personne ne se sert.",
          "Regardez aussi l'horizon de votre entreprise : un changement de métier, de clientèle, de réglementation ou de taille dans les prochaines années peut rendre obsolète un outil écrit pour la situation d'aujourd'hui. Un logiciel conçu pour évoluer, avec des règles faciles à modifier, résiste mieux qu'un logiciel qui fige votre organisation actuelle.",
        ],
      },
      {
        h: "Quels sont les coûts cachés du sur-mesure ?",
        p: [
          "Le prix du développement n'est que le début.",
          "• La maintenance : mises à jour de sécurité, correction de bugs, adaptation aux changements de votre activité.",
          "• L'hébergement et les services associés, qui continuent à coûter chaque mois.",
          "• La dépendance : à la personne ou à l'entreprise qui a écrit le code, si la documentation est faible.",
          "• Le temps interne : spécifier, tester, former les utilisateurs, recueillir les retours.",
          "• Les évolutions : un outil qu'on utilise génère très vite des demandes de modifications, qui ne figuraient pas dans le devis initial.",
          "Prévoyez ces postes dès le départ. Un logiciel livré sans budget de maintenance vieillit vite, et le jour où il casse, la personne qui le connaissait n'est plus forcément disponible. Demandez aussi comment le prestataire documente son travail et dans quelles conditions vous pouvez reprendre le projet ailleurs : c'est votre assurance contre l'immobilisme.",
          "Le même raisonnement vaut quand on construit en interne. Un outil développé par un salarié ou par vous-même n'est pas gratuit : c'est du temps qui n'est pas consacré à vos clients, et une dépendance à une seule personne si rien n'est écrit.",
        ],
      },
      {
        h: "Comment décider concrètement ?",
        p: [
          "Posez cinq questions, dans cet ordre.",
          "• Un outil du marché couvre-t-il l'essentiel du besoin sans contournement coûteux ? Un repère courant est d'environ 80 %, mais ce n'est pas une norme : c'est le contournement restant qui compte.",
          "• Le processus est-il stable pour les trois prochaines années ?",
          "• Le gain de temps ou d'avantage est-il mesurable ?",
          "• Pouvez-vous financer la maintenance, pas seulement le développement ?",
          "• Qui sera propriétaire du code et de la documentation ?",
          "Si vous répondez non à la première question et oui aux suivantes, le sur-mesure se justifie. Si une seule réponse vous fait hésiter, c'est le signe qu'il faut tester plus petit : un prototype, un outil existant en période d'essai ou une automatisation limitée au point le plus douloureux.",
          "Pour d'autres arbitrages de ce type, voyez [site vitrine ou application web : comment choisir](/blog/site-vitrine-ou-application-web-comment-choisir) et [pourquoi nous construisons nos propres outils](/blog/pourquoi-construire-ses-propres-outils).",
        ],
      },
      {
        h: "Conclusion : le sur-mesure est une exception qui se justifie",
        p: [
          "Le logiciel sur mesure est un bon choix quand le besoin est spécifique, durable et coûteux à contourner. Sinon, achetez ou assemblez : vous gagnerez du temps et vous éviterez des charges de maintenance que vous n'aviez pas prévues.",
          "Si vous hésitez, un prototype léger sert de test avant un vrai développement, et la réponse à vos cinq questions vous dira si le projet mérite d'aller plus loin. Pour une première discussion sans engagement, [contactez-nous](/#contact). Pour la sécurité d'un projet logiciel, le site de l'[ANSSI](https://cyber.gouv.fr) est une ressource de référence à consulter avant de choisir un prestataire.",
        ],
      },
    ],
    faq: [
      {
        q: "Quand un logiciel sur mesure est-il préférable à un SaaS ?",
        a:
          "Quand votre processus est spécifique, stable sur plusieurs années, et que les outils du marché imposent des contournements coûteux.",
      },
      {
        q: "Un logiciel sur mesure coûte-t-il plus cher ?",
        a:
          "À court terme souvent oui, mais cela dépend de la durée d'usage et du nombre d'utilisateurs. Comparez sur trois ans, maintenance comprise.",
      },
      {
        q: "Peut-on commencer par un prototype ?",
        a:
          "Oui, c'est souvent la bonne approche : un prototype léger permet de valider le besoin avant de lancer un développement complet.",
      },
      {
        q: "Que faut-il prévoir après la livraison ?",
        a:
          "La maintenance, l'hébergement, les mises à jour de sécurité et la documentation, pour ne pas dépendre d'une seule personne.",
      },
      {
        q: "Faut-il être propriétaire du code ?",
        a:
          "Il vaut mieux le préciser par contrat dès le départ, ainsi que l'accès à la documentation et aux sources.",
      },
    ],
    links: [
      {
        label: "Outil sur mesure ou SaaS : le coût réel sur 3 ans",
        url: "/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans",
      },
      {
        label: "Pourquoi nous construisons nos propres outils",
        url: "/blog/pourquoi-construire-ses-propres-outils",
      },
      {
        label: "Site vitrine ou application web : comment choisir",
        url: "/blog/site-vitrine-ou-application-web-comment-choisir",
      },
    ],
  },
  {
    id: "website-cost-tradesperson-sme-2026",
    slug: "combien-coute-un-site-internet-pour-un-artisan-ou-une-tpe",
    title: "Combien coûte un site internet pour un artisan ou une TPE en 2026 ?",
    metaTitle: "Prix d'un site internet pour artisan ou TPE en 2026",
    metaDescription:
      "De quelques centaines à plusieurs milliers d'euros : ce que couvre le prix d'un site pour un artisan ou une TPE, les coûts annuels et les pièges à éviter.",
    date: "2026-12-03",
    dateLabel: "3 décembre 2026",
    excerpt:
      "Un site d'artisan peut coûter de quelques centaines à plusieurs milliers d'euros. Ce que le prix couvre vraiment, les frais récurrents qu'on oublie, et les questions à poser avant de signer un devis.",
    tags: ["Site vitrine", "Artisans", "Prix"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Pour un artisan ou une TPE, un site vitrine coûte en pratique entre quelques centaines d'euros (outil à faire soi-même ou offre d'entrée de gamme) et plusieurs milliers d'euros (agence). Les budgets d'agence mesurés par les comparateurs se situent nettement plus haut que ce dont une petite entreprise locale a besoin : l'écart tient moins à la qualité qu'à ce que le prix inclut.",
          "Cet article détaille ce qui fait varier le prix, les coûts annuels que les devis oublient souvent, et les questions à poser avant de s'engager. Nous donnons aussi, à titre d'exemple transparent, nos propres tarifs à Roanne : ils servent de repère, pas de conclusion.",
        ],
      },
      {
        h: "Quelles sont les fourchettes de prix en 2026 ?",
        p: [
          "Il n'existe pas de prix unique, mais trois grandes familles. La première est le site fait soi-même avec un constructeur en ligne : l'abonnement se compte généralement en quelques centaines d'euros par an selon les comparatifs publiés, mais le temps de conception, de rédaction et de réglage vous incombe.",
          "La deuxième est le site réalisé par un indépendant ou une petite structure locale, pour un site d'une à cinq pages. Les tarifs publiés vont de quelques centaines d'euros pour une page unique à un millier d'euros ou un peu plus pour un site de quelques pages. C'est la famille adaptée à la plupart des artisans.",
          "La troisième est l'agence. Le baromètre de La Fabrique du Net, qui agrège des budgets de projets, indique pour un site vitrine une médiane autour de 3 800 € et une fourchette courante de 2 000 € à 8 000 €. Ces chiffres portent sur des projets d'agence, souvent plus ambitieux (rédaction, identité visuelle, fonctionnalités) : ils ne décrivent pas le besoin type d'un plombier ou d'une coiffeuse. Notez aussi que La Fabrique du Net est un annuaire d'agences, sans lien avec La Fabrik Numérique.",
        ],
      },
      {
        h: "Qu'est-ce qui fait monter ou baisser le prix ?",
        p: [
          "Le nombre de pages d'abord : une page unique qui présente l'activité, les réalisations, les avis et un bouton d'appel suffit à beaucoup de métiers ; cinq pages (accueil, services, réalisations, à propos, contact) permettent de mieux se positionner sur plusieurs recherches.",
          "Le contenu ensuite. Qui écrit les textes, qui fournit les photos ? Un site avec de vraies photos de chantier et des avis clients inspire davantage confiance qu'un site rempli de photos génériques, mais ce matériel doit exister. Quand il manque, il faut le prévoir : temps du prestataire, ou séance photo.",
          "Les fonctionnalités enfin : prise de rendez-vous en ligne, devis automatisé, boutique, espace client. Chacune ajoute du développement et de la maintenance. Pour un artisan, un formulaire de contact et un numéro cliquable depuis le téléphone couvrent l'essentiel du besoin initial ; le reste peut venir plus tard si l'usage le justifie. Si vous hésitez entre un site simple et un outil plus complexe, voyez [site vitrine ou application web : comment choisir](/blog/site-vitrine-ou-application-web-comment-choisir).",
        ],
      },
      {
        h: "Quels coûts récurrents faut-il prévoir après la mise en ligne ?",
        p: [
          "C'est le point que les devis passent le plus souvent sous silence. Il y a d'abord le nom de domaine et l'hébergement : comptez environ 15 à 50 € par an pour un site simple. Une règle qui compte : ils doivent être à votre nom, sinon vous dépendez du prestataire pour récupérer votre site un jour.",
          "Viennent ensuite la maintenance et les modifications. Un site statique de quelques pages demande peu d'entretien, mais vous voudrez sans doute changer un horaire, ajouter un chantier ou corriger un texte. Demandez comment ces modifications sont facturées : à la demande, au forfait annuel ou incluses. Chez nous, l'accompagnement après mise en ligne se fait à la demande, à 350 € par jour, ou en formule de suivi.",
          "Méfiez-vous des abonnements mensuels où le site appartient au prestataire : le coût paraît faible au départ, mais il s'additionne sur plusieurs années, et en cas d'arrêt le site disparaît. Comparez toujours le coût sur trois ans, comme pour un [outil sur mesure ou un abonnement SaaS](/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans).",
        ],
      },
      {
        h: "Combien coûte un site chez La Fabrik Numérique, à titre d'exemple ?",
        p: [
          "Nos tarifs sont affichés sur le site. Un site d'une seule page démarre à 590 € HT, et un site vitrine jusqu'à cinq pages à 790 € HT. La conception sur mesure, l'affichage adapté au téléphone, l'optimisation pour Google et la mise en ligne sont inclus ; le nom de domaine et l'hébergement restent à votre nom, pour environ 15 à 50 € par an. Pour une application web ou un logiciel, le tarif de départ est plus élevé et fait l'objet d'un devis gratuit après un premier échange.",
          "Ces prix s'adressent à un besoin simple : présenter une activité, rassurer, recevoir des demandes de devis. Ils ne conviennent pas à un projet avec boutique, réservation ou espace client : dans ce cas, le devis dépend du périmètre, et c'est normal. Le délai habituel pour un site vitrine est de deux à quatre semaines, selon la rapidité des validations et la disponibilité des contenus. Le détail est sur la page [site internet à Roanne](/site-internet-roanne).",
        ],
      },
      {
        h: "Quelles questions poser avant de signer un devis ?",
        p: [
          "• Le domaine et l'hébergement sont-ils à mon nom, et puis-je récupérer les fichiers du site si je change de prestataire ?",
          "• Que comprend le prix : rédaction, photos, version mobile, mentions légales, formulaire de contact, référencement local ?",
          "• Combien de tours de corrections sont inclus, et comment sont facturées les modifications après la mise en ligne ?",
          "• Y a-t-il un abonnement mensuel, et que se passe-t-il à son arrêt ?",
          "• Le site sera-t-il rapide sur mobile et lisible pour Google ? Demandez à voir un site déjà livré et testez-le sur votre téléphone.",
          "Un prestataire sérieux répond à ces questions par écrit, sans détour. Pour comprendre comment votre site sera trouvé ensuite, notre article [SEO vs GEO](/blog/seo-vs-geo-visibilite-internet-2026) explique ce que visent aujourd'hui les moteurs de recherche et les assistants IA.",
        ],
      },
      {
        h: "Conclusion : le bon prix est celui qui couvre votre besoin réel",
        p: [
          "Pour un artisan ou une TPE, un site efficace n'a pas besoin d'un budget d'agence : une ou quelques pages claires, de vraies photos, des avis, un numéro cliquable et un référencement local sérieux suffisent à la plupart des métiers. Ce qui compte, c'est de comparer ce que chaque prix inclut, de garder la propriété de son domaine et de ses fichiers, et de chiffrer les coûts sur trois ans.",
          "Si vous voulez un avis sur le périmètre qui vous convient, [contactez-nous](/#contact) : nous vous dirons ce dont vous avez besoin, y compris quand une solution à faire soi-même suffit.",
        ],
      },
    ],
    faq: [
      {
        q: "Quel budget prévoir pour un site d'artisan ?",
        a:
          "De quelques centaines d'euros pour une page unique à un millier d'euros ou plus pour quelques pages chez un indépendant ; les agences se situent nettement plus haut. Ajoutez 15 à 50 € par an de domaine et d'hébergement.",
      },
      {
        q: "Faut-il payer chaque année après la mise en ligne ?",
        a:
          "Oui, au minimum le nom de domaine et l'hébergement. La maintenance et les modifications dépendent du contrat : à la demande, au forfait ou en abonnement.",
      },
      {
        q: "Un constructeur en ligne suffit-il ?",
        a:
          "Pour un besoin simple et si vous avez du temps, oui. Vous gagnez en budget initial mais vous prenez en charge la conception, les textes et le référencement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site vitrine ?",
        a:
          "Comptez généralement deux à quatre semaines, selon les contenus à fournir et la rapidité des validations.",
      },
      {
        q: "Le site m'appartient-il ?",
        a:
          "Il le devrait : exigez que le domaine et l'hébergement soient à votre nom et que les fichiers vous soient remis. Méfiez-vous des abonnements où le site disparaît à l'arrêt du paiement.",
      },
    ],
    links: [
      {
        label: "Site vitrine ou application web : comment choisir",
        url: "/blog/site-vitrine-ou-application-web-comment-choisir",
      },
      {
        label: "Outil sur mesure ou SaaS : le coût réel sur 3 ans",
        url: "/blog/outil-sur-mesure-ou-saas-cout-reel-sur-3-ans",
      },
      {
        label: "SEO vs GEO : la visibilité sur Internet en 2026",
        url: "/blog/seo-vs-geo-visibilite-internet-2026",
      },
      {
        label: "Site internet ou fiche Google Business : que choisir pour un artisan ?",
        url: "/blog/site-internet-ou-fiche-google-business-que-choisir-pour-un-artisan",
      },
    ],
  },
  {
    id: "hidden-game-web-page-2026",
    slug: "comment-cacher-un-jeu-dans-une-page-web-retour-d-experience",
    title: "Comment cacher un jeu dans une page web sans frustrer les visiteurs ?",
    metaTitle: "Cacher un jeu dans une page web : retour d'expérience",
    metaDescription:
      "Quêtes cachées sur un site de jeux : indices progressifs, verrou anti-sortie, difficulté par âge. Ce que nous avons appris en cachant 8 niveaux dans une page.",
    date: "2026-12-17",
    dateLabel: "17 décembre 2026",
    excerpt:
      "Cacher un jeu dans une page web, c'est promettre une découverte sans jamais bloquer personne. Nos choix, nos erreurs et ce que nous ne savons pas encore, tirés de trois quêtes cachées de 8 niveaux.",
    tags: ["Coulisses", "Jeux", "Retour d'expérience"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Pour cacher un jeu dans une page web sans frustrer, il faut trois choses : une règle de découverte que l'on peut deviner, des indices qui arrivent progressivement si le visiteur hésite, et aucune action qui lui fasse perdre sa progression par accident. Le reste est du décor.",
          "Nous venons de cacher une quête de huit niveaux dans chacune de trois pages de notre site de [jeux d'évasion](/jeux) : une pour les 5-10 ans, une pour les adolescents, une pour les jeunes adultes. Elle récompense la curiosité par un cadeau à imprimer. Cet article raconte les choix de conception, les erreurs et ce que nous ne savons pas encore. Il ne dit volontairement pas où se trouvent les entrées : ce serait gâcher le jeu.",
        ],
      },
      {
        h: "Pourquoi cacher un jeu plutôt que l'afficher ?",
        p: [
          "Parce que la page de catégorie a un autre travail : présenter les jeux, rassurer les parents et mener vers les kits. Un grand bouton « Jouer à la quête » changerait le premier regard sur la page. Une quête cachée la laisse intacte pour celui qui ne cherche pas, et offre une surprise à celui qui explore.",
          "Le risque est évident : un jeu que personne ne trouve n'existe pas. Nous l'avons donc pensé comme un cadeau, pas comme une énigme de plus à résoudre pour avancer : on ne perd rien à ne pas le voir. Reste à savoir si les visiteurs le trouvent. Nous mesurons chaque niveau franchi et chaque téléchargement du cadeau, mais le recul est trop court pour publier un taux de découverte, et nous préférons ne pas en inventer un.",
        ],
      },
      {
        h: "Comment guider un visiteur sans lui montrer la solution ?",
        p: [
          "Notre première version avait cinq niveaux, et le premier testeur l'a jugée « pas trop à chercher ». Nous sommes passés à huit niveaux, dont trois épreuves à faire dans l'ordre que l'on veut : un visiteur bloqué sur l'une peut avancer sur une autre, ce qui réduit la frustration sans réduire la durée.",
          "Pour la version des 5-10 ans, presque aucun texte : des rimes courtes, des pictogrammes, une luciole qui sert de guide. Quand l'enfant hésite, les indices montent par paliers : environ dix secondes plus tard, un tremblement discret ; vers trente secondes, la luciole désigne la bonne carte ; vers une minute, le point exact s'éclaire. L'enfant trouve seul s'il le peut, et n'est jamais laissé bloqué.",
          "Chaque étape déverrouille la suivante par un geste visible, jamais par une saisie au clavier. Un enfant de cinq ans ne tape pas un mot de passe, et un adulte pressé n'en a pas envie non plus.",
        ],
      },
      {
        h: "Comment adapter la difficulté à l'âge ?",
        p: [
          "Les trois quêtes n'utilisent pas le même mécanisme. Chez les enfants, c'est une poursuite et des objets à trouver. Chez les adolescents et les jeunes adultes, ce sont de vraies épreuves à manipuler : un disque de chiffrement à tourner, des miroirs à orienter, une balance pour repérer un faux lingot, un trait à tracer d'un seul coup.",
          "Une relecture critique, faite avec une IA, a pointé le défaut de notre premier jet pour les adolescents : trop de cryptographie, trop de lecture. Nous avons posé une règle : tout se résout par l'observation et la manipulation, rien ne demande de connaissances préalables. Chaque épreuve a aussi un bouton « i » qui explique en quelques lignes le principe, par exemple comment fonctionne un disque de chiffrement, avec un exemple. Le visiteur apprend quelque chose en jouant, sans que ce soit une condition pour avancer.",
        ],
      },
      {
        h: "Que faut-il prévoir pour ne pas gâcher la partie ?",
        p: [
          "Le point le plus important est la sortie accidentelle. Lors d'un essai, un clic involontaire sur une autre aventure de la page faisait quitter la quête. Nous avons ajouté un verrou : tant que la quête est en cours, les liens qui sortent de la page sont bloqués, et un petit cadenas permet de le lever à tout moment.",
          "La progression est conservée dans le navigateur : un rechargement ne remet pas la partie à zéro. Un bouton permet à l'inverse de recommencer, utile quand un autre membre de la famille veut jouer sur le même appareil. Pour les visiteurs sensibles aux animations, la version « mouvement réduit » supprime les esquives de la luciole. Et comme un doigt est moins précis qu'une souris, la zone de détection est un peu plus large au toucher.",
          "Les sons sont synthétisés dans le navigateur plutôt que chargés depuis des fichiers : aucune licence à vérifier, aucun fichier à héberger. Enfin, nous avons prévu un mode de test interne qui permet de sauter au niveau voulu, sinon on ne peut pas vérifier le niveau 8 sans rejouer les sept autres.",
        ],
      },
      {
        h: "Quelles erreurs avons-nous faites ?",
        p: [
          "Plusieurs, et toutes utiles. Un halo ajouté autour de la chouette la déplaçait, et son cadre découpait ses oreilles. Une image de lanterne et de flocon, qui devait suggérer le Pôle Nord, était incompréhensible pour le testeur : nous l'avons remplacée par une rime et des pictogrammes. Plusieurs fois, nos corrections étaient invisibles pour le testeur à cause du cache du navigateur : le numéro de version est maintenant dans l'adresse du script.",
          "Ce que nous ne savons pas encore compte autant. Au moment d'écrire, les quêtes n'ont pas été essayées avec un groupe d'enfants, et nous n'avons aucun taux de découverte ni d'achèvement. C'est la prochaine étape : comparer le nombre de visiteurs qui franchissent chaque niveau, puis supprimer les niveaux où ils abandonnent. Si vous construisez un jeu caché, mesurez la progression niveau par niveau dès le premier jour : c'est ce qui dit où les gens se perdent.",
        ],
      },
      {
        h: "Conclusion : un jeu caché est un cadeau, pas un piège",
        p: [
          "Un jeu caché réussi se découvre avec une règle simple, se guide par des indices qui montent d'un cran, et ne punit jamais une erreur de clic. Le reste est affaire d'âge : peu de texte et beaucoup de gestes pour les petits, de vraies épreuves à manipuler pour les grands.",
          "Si vous voulez glisser un jeu, un quiz ou une surprise dans votre propre site, [écrivez-nous](/#contact) : nous vous dirons honnêtement si cela a un intérêt pour votre activité. Et si vous aimez chercher, les [jeux](/jeux) sont là. Nous parlons des outils que nous construisons nous-mêmes dans [pourquoi nous construisons nos propres outils](/blog/pourquoi-construire-ses-propres-outils).",
        ],
      },
    ],
    faq: [
      {
        q: "Comment cacher un jeu dans une page web ?",
        a:
          "Choisissez un point d'entrée discret mais devinable, faites avancer le joueur par des gestes plutôt que des saisies, et prévoyez des indices progressifs. Le jeu doit rester facultatif : la page doit fonctionner sans lui.",
      },
      {
        q: "Un jeu caché a-t-il besoin d'une bibliothèque ou d'un moteur ?",
        a:
          "Pas forcément. Nos quêtes sont des modules JavaScript autonomes ajoutés à la page, avec leurs styles et des sons produits par le navigateur.",
      },
      {
        q: "Comment éviter qu'un visiteur quitte la quête par erreur ?",
        a:
          "En bloquant temporairement les liens qui sortent de la page pendant la partie, avec un moyen visible de lever ce verrou, et en conservant la progression dans le navigateur.",
      },
      {
        q: "Comment savoir si les visiteurs trouvent le jeu ?",
        a:
          "En enregistrant des événements à chaque niveau franchi et au téléchargement du cadeau, pour voir où les visiteurs abandonnent.",
      },
      {
        q: "Pour quels âges sont ces quêtes ?",
        a:
          "La version enfants vise les 5-10 ans ; deux autres versions existent pour les adolescents et les jeunes adultes, avec des épreuves à manipuler.",
      },
    ],
    links: [
      {
        label: "Pourquoi nous construisons nos propres outils",
        url: "/blog/pourquoi-construire-ses-propres-outils",
      },
      {
        label: "Développer un logiciel avec l'IA : opportunités et limites",
        url: "/blog/developper-un-logiciel-avec-l-ia-opportunites-et-limites",
      },
      {
        label: "Pourquoi les utilisateurs téléchargent une application sans l'acheter",
        url: "/blog/pourquoi-les-utilisateurs-telechargent-une-application-sans-l-acheter",
      },
    ],
  },
  {
    id: "website-vs-google-business-profile-2026",
    slug: "site-internet-ou-fiche-google-business-que-choisir-pour-un-artisan",
    title: "Site internet ou fiche Google Business : que choisir pour un artisan ?",
    metaTitle: "Site internet ou fiche Google Business pour un artisan",
    metaDescription:
      "La fiche Google ne remplace pas un site, et un site ne remplace pas la fiche : ce que fait chacun pour un artisan, les règles de Google à connaître et dans quel ordre s'y prendre.",
    date: "2026-12-09",
    dateLabel: "9 décembre 2026",
    excerpt:
      "Pour un artisan, la question n'est pas de choisir l'un ou l'autre mais de savoir par lequel commencer. Ce que fait la fiche Google, ce que seul un site apporte, les règles de Google à connaître et un ordre de marche simple.",
    tags: ["Site vitrine", "Artisans", "Visibilité locale"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Pour un artisan, la fiche Google Business Profile et un site internet ne se remplacent pas : la fiche vous rend visible là où les clients cherchent un professionnel près de chez eux, le site est votre espace à vous, où vous contrôlez ce que vous dites et comment. Si vous n'avez rien du tout, commencez par la fiche, qui se crée en une soirée, puis ajoutez un site quand vous avez de quoi le remplir.",
          "Cet article compare les deux, rappelle les règles de Google que nous avons relues sur ses pages d'aide, et propose un ordre pour s'y prendre. Nous vendons des sites : nous vous disons donc aussi quand la fiche suffit pour démarrer.",
        ],
      },
      {
        h: "Que fait une fiche Google Business Profile ?",
        p: [
          "La fiche est la présentation de votre entreprise sur les services de Google : nom, catégorie, téléphone, adresse ou zone desservie, et l'adresse de votre site si vous en avez un. Google présente le Business Profile comme gratuit sur sa page de présentation. D'après la page d'aide de création, les clients ne peuvent la trouver sur Google qu'une fois la validation effectuée.",
          "Son atout, c'est le lieu où elle apparaît : au moment où quelqu'un cherche un plombier, un électricien ou un menuisier près de lui, votre entreprise peut s'afficher sans que vous ayez rien publié ailleurs. Nous ne chiffrons pas ce que cela rapporte, car cela dépend de votre métier, de votre ville et de la concurrence locale.",
        ],
      },
      {
        h: "Quelles règles de Google faut-il connaître avant de créer sa fiche ?",
        p: [
          "Si vous vous déplacez chez vos clients et ne les recevez pas dans vos locaux, Google parle d'établissement de services de proximité. Sa page d'aide est claire : si votre établissement ne peut pas recevoir du public, vous devez masquer son adresse, et la fiche n'affiche alors que votre zone desservie. Vous pouvez ajouter jusqu'à 20 zones (villes, codes postaux ou autres zones), mais pas définir la zone par un rayon autour de votre établissement. Google recommande de rester à deux heures de trajet ou moins.",
          "Autres points de la même aide : une seule fiche par établissement dans une zone, sous peine, selon Google, de suspension du compte ; et un numéro de téléphone propre à l'établissement plutôt que celui d'un centre d'appels. Ces règles peuvent évoluer : relisez la page d'aide de Google le jour où vous créez la fiche.",
        ],
      },
      {
        h: "Que fait un site que la fiche ne fait pas ?",
        p: [
          "Le site vous appartient, la fiche reste chez Google. Sur votre site, vous décidez de la structure, du ton, des pages : présenter chaque prestation en détail, montrer vos réalisations avec de vraies photos, indiquer vos zones d'intervention, vos garanties et vos mentions légales. Sur la fiche, vous remplissez les champs que Google prévoit, dans le cadre qu'il fixe.",
          "Il y a aussi la question de la dépendance. Une fiche est soumise aux règles et aux validations de Google ; si elle est suspendue ou mal vérifiée, vous n'avez aucun autre point d'ancrage. Un site avec un nom de domaine à votre nom reste le vôtre, et vous pouvez en faire l'adresse que vous imprimez sur vos camionnettes, vos devis et vos factures. C'est pourquoi nous conseillons de toujours garder le domaine et l'hébergement à votre nom, comme nous l'expliquons dans [combien coûte un site internet pour un artisan ou une TPE](/blog/combien-coute-un-site-internet-pour-un-artisan-ou-une-tpe).",
        ],
      },
      {
        h: "Par quoi commencer, selon votre situation ?",
        p: [
          "• Vous n'avez ni fiche ni site, et peu de temps : créez la fiche d'abord. C'est la démarche la plus courte pour être trouvé près de chez vous, et elle ne vous engage pas dans un budget.",
          "• Vous avez une fiche mais pas de site : ajoutez un site d'une à cinq pages, puis renseignez son adresse sur la fiche. Les deux se renforcent : la fiche amène le visiteur, le site le rassure et répond à ses questions.",
          "• Vous avez un site mais pas de fiche : créez la fiche sans attendre, et veillez à ce que le nom, le téléphone et l'adresse ou la zone soient les mêmes partout.",
          "• Vous voulez présenter plusieurs métiers, des réalisations détaillées ou des tarifs : un site est nécessaire, la fiche ne suffira pas.",
          "• Vous exercez uniquement en ligne : d'après les guides que nous avons consultés, Google n'accepte pas les activités exclusivement en ligne ; la fiche n'est donc pas pour vous, et le site devient votre seul point d'entrée. Vérifiez ce point sur les pages d'aide de Google.",
        ],
      },
      {
        h: "Comment remplir sa fiche sans risquer la suspension ?",
        p: [
          "Les consignes de Google, que nous avons relues, tiennent en quelques règles. Le nom doit être le nom réel de l'entreprise, tel que vos clients le connaissent et tel qu'il figure sur vos documents et votre site : pas de slogan, d'horaires, de téléphone, d'adresse web ou d'information géographique ajoutés au nom. Pour la catégorie, Google demande d'en choisir le moins possible, les plus précises possible, sans s'écarter de l'activité principale ; la catégorie principale peut être complétée par des catégories supplémentaires, mais elles ne servent pas à placer des mots-clés.",
          "Pour le site, saisissez l'adresse complète, avec https://, et ne bloquez pas l'accès de Google à votre site. La description ne doit contenir aucun lien. Côté horaires, ceux de la fiche sont ceux où l'établissement reçoit ses clients ; Google indique que certains types d'établissements, par exemple ceux qui travaillent uniquement sur rendez-vous, ne devraient pas en afficher. Vérifiez ce point pour votre cas. Ajoutez enfin des photos : Google recommande des images de l'établissement et de ses services, et une photo de l'extérieur aide les clients à vous reconnaître.",
          "Les avis demandent de la prudence. Selon les règles de Google sur les contenus, vous pouvez demander un avis à un client, mais pas offrir une remise, un paiement ou un service gratuit en échange, ni ne solliciter que les clients satisfaits, ni décourager les avis négatifs. Quant à la suspension, Google cite notamment l'adresse en boîte postale et l'établissement qui n'existe pas à l'adresse indiquée. Ces pages d'aide sont en partie traduites automatiquement : relisez-les au moment de créer la fiche.",
        ],
      },
      {
        h: "Faut-il choisir entre les deux ?",
        p: [
          "Non. La page de création de fiche demande d'ailleurs l'adresse du site web comme une étape du parcours : Google part du principe que les deux vont ensemble. Le bon réflexe est de les faire se répondre : même nom, même téléphone, mêmes zones, et un lien de l'un vers l'autre.",
          "Si vous hésitez sur le périmètre du site (une page ou plusieurs, avec ou sans fonctions en plus), notre article [site vitrine ou application web : comment choisir](/blog/site-vitrine-ou-application-web-comment-choisir) vous aide à trancher, et [SEO vs GEO](/blog/seo-vs-geo-visibilite-internet-2026) explique comment votre site sera trouvé ensuite.",
        ],
      },
      {
        h: "Conclusion : la fiche pour être trouvé, le site pour être à vous",
        p: [
          "La fiche Google vous place là où l'on cherche un artisan près de chez soi ; le site est le seul espace que vous maîtrisez entièrement. Commencez par la fiche si vous partez de zéro, ajoutez un site dès que vous avez des réalisations et des services à détailler, et faites pointer l'un vers l'autre.",
          "Si vous voulez un avis sur ce qui vous convient, [contactez-nous](/#contact) : nous vous dirons si la fiche suffit pour l'instant, y compris quand cela veut dire que vous n'avez pas besoin de nous.",
        ],
      },
    ],
    faq: [
      {
        q: "La fiche Google remplace-t-elle un site internet ?",
        a:
          "Non. Elle vous rend visible près de chez vous, mais elle reste soumise aux règles et aux validations de Google. Seul un site vous donne un espace dont vous gardez la maîtrise.",
      },
      {
        q: "Peut-on avoir une fiche Google sans local ni vitrine ?",
        a:
          "Oui si vous vous déplacez chez vos clients : Google parle d'établissement de services de proximité, avec une adresse masquée et une zone desservie (jusqu'à 20 zones, pas de rayon).",
      },
      {
        q: "La fiche Google est-elle gratuite ?",
        a:
          "Google la présente comme gratuite sur sa page de présentation. Vérifiez les conditions du jour sur ses pages d'aide.",
      },
      {
        q: "Faut-il d'abord créer la fiche ou le site ?",
        a:
          "Si vous partez de zéro, la fiche, plus rapide à mettre en place. Ajoutez ensuite un site pour détailler vos prestations et vos réalisations.",
      },
      {
        q: "Peut-on demander des avis à ses clients ?",
        a:
          "Oui, un avis qui reflète une vraie expérience. Selon les règles de Google, il est interdit d'offrir une remise ou un cadeau en échange, de ne solliciter que les clients satisfaits ou de décourager les avis négatifs.",
      },
      {
        q: "Combien coûte un site pour un artisan ?",
        a:
          "Cela dépend du périmètre : voir notre article sur le prix d'un site pour un artisan ou une TPE, qui détaille les fourchettes et les coûts annuels.",
      },
    ],
    links: [
      {
        label: "Combien coûte un site internet pour un artisan ou une TPE",
        url: "/blog/combien-coute-un-site-internet-pour-un-artisan-ou-une-tpe",
      },
      {
        label: "Site vitrine ou application web : comment choisir",
        url: "/blog/site-vitrine-ou-application-web-comment-choisir",
      },
      {
        label: "SEO vs GEO : la visibilité sur Internet en 2026",
        url: "/blog/seo-vs-geo-visibilite-internet-2026",
      },
    ],
  },
  {
    id: "llms-txt-useful-or-not-2026",
    slug: "llms-txt-utile-ou-pas-ce-que-nous-avons-mesure",
    title: "llms.txt : utile ou pas ? Ce que nous avons mesuré sur nos propres sites",
    metaTitle: "llms.txt : utile ou pas ? Ce que nous avons mesuré",
    metaDescription:
      "Ce qu'est llms.txt, ce que nous avons fait sur six sites, ce que nous avons pu (ou pas) mesurer, ce que disent les études et Google, et s'il vaut la peine d'en ajouter un.",
    date: "2026-12-10",
    dateLabel: "10 décembre 2026",
    excerpt:
      "llms.txt coûte peu à ajouter et rien ne prouve qu'il apporte de la visibilité. Ce que c'est, ce que nous avons fait sur nos six sites, ce que nous n'avons pas pu mesurer, et quand il vaut cinq minutes.",
    tags: ["GEO", "Recherche IA", "llms.txt"],
    sections: [
      {
        h: "Introduction",
        p: [
          "Pour un site d'entreprise ordinaire, llms.txt coûte peu à ajouter et rien ne prouve solidement qu'il apporte de la visibilité dans les réponses des IA. Ajoutez-le si vous pouvez le garder exact, mais n'en attendez rien. C'est notre position, et cet article explique d'où elle vient.",
          "Nous publions un fichier llms.txt sur nos propres sites depuis septembre : nous ne parlons donc pas de loin. Ci-dessous : ce qu'est ce fichier, ce que nous avons fait, ce que nous avons réussi à mesurer (très peu) et ce que disent les grandes études. Quand nous n'avons pas vérifié nous-mêmes, nous le disons.",
        ],
      },
      {
        h: "Qu'est-ce que llms.txt, exactement ?",
        p: [
          "llms.txt est un fichier texte écrit en Markdown, placé à la racine d'un site, à l'adresse /llms.txt. Selon Ahrefs, l'idée a été proposée en 2024 par Jeremy Howard, d'Answer.AI. Le fichier donne un titre, un résumé du site en une phrase, puis de courtes listes de liens vers les pages importantes, chacune avec quelques mots de description.",
          "Ce n'est pas robots.txt. Le fichier robots.txt indique ce que les robots ont le droit de récupérer ; llms.txt est un guide de lecture choisi, et rien n'oblige un robot à le lire. Le nôtre, pour La Fabrik Numérique, fait 22 lignes : un titre, une phrase de résumé, les pages principales, les produits que nous construisons, quelques faits clés et un contact.",
        ],
      },
      {
        h: "Qu'avons-nous fait sur nos propres sites ?",
        p: [
          "Nos dépôts montrent que des fichiers llms.txt ont été ajoutés à La Fabrik, VoxCut, VectorPop, Nyctale et InOneShot le 8 septembre 2026, et VidScope en sert un aussi. Nous les avons vérifiés le 10 décembre : les six répondent en HTTP 200, en texte brut, entre 803 et 2 829 octets.",
          "Les écrire a pris peu de temps. Le vrai coût, c'est l'entretien : quand VoxCut est passé à un prix unique de 39 € le 25 novembre, il a fallu mettre à jour le llms.txt avec le site, sinon il aurait indiqué aux machines un prix que le site n'affiche plus. Un fichier qui s'éloigne du site est pire que pas de fichier.",
        ],
      },
      {
        h: "Qu'avons-nous pu mesurer ?",
        p: [
          "Très peu, et nous préférons le dire. D'abord, nous avons cherché à savoir si des robots demandent ces fichiers. Nous avons interrogé les journaux de notre hébergeur sur le mot llms pour les dernières 24 heures : aucune entrée. Nous n'en concluons rien : cela peut signifier que personne n'est venu, ou que les requêtes sur des fichiers statiques n'y sont tout simplement pas listées. Cela ne prouve rien dans un sens ni dans l'autre.",
          "Ensuite, côté résultats. VoxCut a un llms.txt depuis le 8 septembre. Le 5 octobre, nous avons fait six requêtes anonymes sur ChatGPT à propos des outils de suppression de silences : VoxCut n'a été recommandé sur aucune des requêtes génériques, même si l'assistant le décrivait correctement quand on le nommait. C'est un test, six requêtes, sans groupe témoin. Il ne prouve pas que le fichier est inutile, mais nous n'avons vu aucun signe qu'il ait aidé.",
          "Enfin, ce qui a réellement bougé dans la Search Console. En octobre, un de nos articles sur la visibilité dans la recherche IA a recueilli 201 impressions sur 90 jours. Ce que nous avons modifié, ce sont des titres et des réponses directes dans le texte, pas le fichier llms.txt. De tout ce que nous avons fait, c'est le contenu qui se voit dans les chiffres.",
        ],
      },
      {
        h: "Que disent les études et Google ?",
        p: [
          "La plus grande étude que nous ayons trouvée vient d'Ahrefs, sur environ 137 000 domaines. D'après son résumé, environ 28 % des sites publient un llms.txt, et pour 97 % des fichiers valides aucune requête n'a été enregistrée en mai. Le même résumé indique que 77 % des robots qui ont récupéré un fichier n'étaient pas des outils d'IA. Ahrefs note lui-même que son échantillon est plutôt technique et familier du SEO : le taux d'adoption est donc probablement un plafond. Lisez [l'étude d'Ahrefs](https://ahrefs.com/fr/blog/llmstxt-study/) vous-même : nous avons travaillé à partir de résumés de résultats de recherche, pas des données brutes.",
          "Côté Google, Ahrefs rapporte que John Mueller a décrit llms.txt comme non conçu pour la recherche, plutôt comme une béquille pour les outils de code IA qui lisent la documentation des développeurs. C'est un compte rendu de seconde main. Nous traitons le même point dans notre article sur [le SEO et le GEO](/blog/seo-vs-geo-visibilite-internet-2026) : à notre connaissance, Google Search n'utilise pas ce fichier.",
          "Tout le monde n'est pas aussi négatif. Contentful, par exemple, juge le fichier à surveiller et parfois à tester, tant qu'il ne détourne pas d'un travail qui améliore déjà la découverte du contenu. Gardez en tête que la plupart de ces sources sont des éditeurs d'outils SEO, qui ont leurs propres intérêts.",
        ],
      },
      {
        h: "Faut-il donc en ajouter un ?",
        p: [
          "Oui, si trois conditions sont réunies. Cela vous prend cinq minutes. Vous le gardez identique à ce que dit le site : mêmes prix, mêmes noms de produits, vraies adresses, pas de superlatifs marketing. Et vous n'en attendez rien en retour. Cela a plus de sens pour un site de documentation ou de contenu technique, d'où vient l'idée.",
          "Non, si vous espérez du classement ou des citations, ou si quelqu'un vous vend ce fichier comme une prestation. Et ne le laissez pas vide : dans les notes que nous avons prises en octobre sur l'audit Agentic Browsing de Chrome, un llms.txt vide compte comme un échec alors qu'un fichier absent n'est pas compté. Un fichier court et exact, ou pas de fichier.",
        ],
      },
      {
        h: "Qu'est-ce qui compte davantage pour être cité par les IA ?",
        p: [
          "D'après notre expérience, les bases comptent davantage. Vérifiez que robots.txt ne bloque pas les robots par accident : le nôtre autorise tout sauf /api/. Mettez la réponse directe dans le premier paragraphe de chaque page, dans un HTML lisible sans exécuter de scripts. Dites clairement qui vous êtes et ce que vous faites, partout : pour VoxCut, dont le nom est partagé par plusieurs produits sans rapport, le décrire de la même façon sur chaque page a été notre principal enseignement.",
          "Il y a ensuite ce que vous ne contrôlez pas : les mentions sur d'autres sites, sur lesquelles les assistants s'appuient pour comparer les options. Nos guides détaillent cela : [rendre son entreprise visible dans les moteurs de recherche IA](/blog/rendre-son-entreprise-visible-dans-les-moteurs-de-recherche-ia) et [faire apparaître son app dans les résultats des IA](/blog/faire-apparaitre-son-app-dans-les-resultats-des-ia).",
        ],
      },
      {
        h: "Conclusion : cinq minutes, aucune promesse",
        p: [
          "llms.txt est un fichier inoffensif, peu coûteux, aux bénéfices non prouvés. Ajoutez-le s'il est facile à garder exact, et mettez votre vraie énergie dans le contenu et dans une description claire de vous-même ailleurs sur le web. Nous relirons nos journaux et nos tests dans quelques mois et mettrons cet article à jour si quelque chose change.",
          "Si vous voulez un second avis sur la visibilité de votre site, [contactez-nous](/#contact) : nous vous dirons honnêtement ce qui vaut la peine d'être fait.",
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un fichier llms.txt ?",
        a:
          "Un fichier Markdown à la racine d'un site (/llms.txt) qui résume le site et liste ses pages clés pour les outils d'IA. C'est une proposition de 2024, pas un standard officiel.",
      },
      {
        q: "llms.txt améliore-t-il mon classement sur Google ?",
        a:
          "Rien ne le prouve. À notre connaissance Google Search ne l'utilise pas, et Ahrefs rapporte une déclaration de Google selon laquelle il n'est pas conçu pour la recherche.",
      },
      {
        q: "ChatGPT ou d'autres assistants lisent-ils llms.txt ?",
        a:
          "Aucun grand fournisseur ne s'est engagé à l'utiliser, et les études que nous avons lues constatent que très peu de fichiers sont demandés. Nous n'avons pas pu vérifier nos propres journaux.",
      },
      {
        q: "llms.txt, est-ce la même chose que robots.txt ?",
        a:
          "Non. robots.txt indique aux robots ce qu'ils peuvent récupérer. llms.txt est un guide choisi de votre contenu, et rien n'oblige un robot à le suivre.",
      },
      {
        q: "Un llms.txt vide peut-il nuire ?",
        a:
          "D'après nos notes sur l'audit Agentic Browsing de Chrome, un fichier vide compte comme un échec, un fichier absent n'est pas compté. Publiez un fichier court et exact, ou rien.",
      },
    ],
    links: [
      {
        label: "SEO vs GEO : la visibilité sur Internet en 2026",
        url: "/blog/seo-vs-geo-visibilite-internet-2026",
      },
      {
        label: "Rendre son entreprise visible dans les moteurs de recherche IA",
        url: "/blog/rendre-son-entreprise-visible-dans-les-moteurs-de-recherche-ia",
      },
      {
        label: "Faire apparaître son app dans les résultats des IA",
        url: "/blog/faire-apparaitre-son-app-dans-les-resultats-des-ia",
      },
    ],
  },
];
