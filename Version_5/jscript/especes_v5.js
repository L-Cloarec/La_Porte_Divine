/* ========================================= */
/* DONNÉES DES ESPÈCES                      */
/* ========================================= */



const donneesEspeces = {

    nain: {
        nom: "Nain",

        caracteristiques: {
            deVie: {
                nombre: 1,
                faces: 10
            },

            vitesse: 25,

            bonus: {},
            resistances: [],
            immunites: []
        },

        traits: [
            {
                nom: "Cœur-de-gemme",
                description: "Vous êtes né d'une gemme, qui détermine vos capacités passives ainsi que le type de dégâts de votre Cœur-de-gemme. Deux fois par repos long, lorsque vous touchez une cible avec une attaque, vous pouvez infliger 1d6 dégâts supplémentaires du type associé à votre gemme."
            },
            {
                nom: "Inertie minérale",
                description: "Chaque fois que vous subissez des dégâts ou échouez à un jet de sauvegarde contre un effet de statut, vous gagnez 1 charge d'inertie minérale. Lorsque vous atteignez 3 charges, vous pouvez les dépenser pour choisir l'un des deux effets suivants : Forme Dense ou Façonnage."
            },
            {
                nom: "Forme Dense",
                description: "Lorsque vous dépensez 3 charges d'inertie minérale, vous adoptez une Forme Dense pendant 1 minute. Vous gagnez +1 CA et votre vitesse est réduite de 5f. . Cet effet peut se cumuler jusqu'à 3 fois."
            },
            {
                nom: "Façonnage",
                description: "Lorsque vous dépensez 3 charges d'inertie minérale, vous façonnez ou modifiez le terrain en fonction des propriétés de votre gemme. Les effets de Façonnage ne prennent pas en compte vos modificateurs pour les effets de statut."
            }
        ],

        sousRaces: {

            diamant: {
                nom: "Diamant",

                caracteristiques: {
                    element: [
                        "Tranchant",
                        "Contondant",
                        "Perforant"
                    ],
                    bonus: {},
                    resistances: [],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Indomptable",
                        description: "Vous ne pouvez pas être mis à terre."
                    },
                    {
                        nom: "Cristal Indestructible",
                        description: "Votre cristal quasi indestructible vous offre une couverture renforcée. Lorsque vous vous abritez derrière un obstacle constitué de votre cristal, vous bénéficiez d'un bonus de +2 CA."
                    }
                ]
            },

            rubis: {
                nom: "Rubis",

                caracteristiques: {
                    element: ["Feu"],
                    bonus: {},
                    resistances: ["Feu"],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Ignifugé",
                        description: "Vous bénéficiez d'une résistance aux dégâts de feu."
                    },
                    {
                        nom: "Roche Volcanique",
                        description: "Vous créez un terrain de roche volcanique. Toute créature qui se déplace sur cette zone subit 1d4 dégâts de feu par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts de feu supplémentaires."
                    }
                ]
            },

            emeraude: {
                nom: "Émeraude",

                caracteristiques: {
                    element: ["Nécrotique"],
                    bonus: {},
                    resistances: [],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Plus fort que la Mort",
                        description: "Vous bénéficiez d'une résistance aux dégâts nécrotiques. Lorsque vous devriez tomber à 0 PV, vous restez à 1 PV à la place. Cet effet ne peut se déclencher qu'une fois par repos long."
                    },
                    {
                        nom: "Roche Funéraire",
                        description: "Vous créez un terrain de roche funéraire. Toute créature qui se déplace sur cette zone subit 1d4 dégâts nécrotiques par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts nécrotiques supplémentaires."
                    }
                ]
            },

            saphir: {
                nom: "Saphir",

                caracteristiques: {
                    element: ["Foudre"],
                    bonus: {},
                    resistances: [],
                    immunites: [],
                    bonusVitesse: 10,
                    multiplicateurInitiative: 2
                },

                traits: [
                    {
                        nom: "I am speed",
                        description: "Vous bénéficiez d'un bonus à l'initiative égal à deux fois votre BC ou BI (le plus élevé des deux), ainsi que d'un bonus de +10 f. à votre vitesse."
                    },
                    {
                        nom: "Cristaux Conducteurs",
                        description: "Vous créez un terrain de cristaux conducteurs. Toute créature qui se déplace sur cette zone subit 1d4 dégâts de foudre par tranche de 5 f. parcourus si elle porte une armure métallique. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts de foudre supplémentaires. Ce terrain augmente également la vitesse des créatures qui l'empruntent de 10 f. ."
                    }
                ]
            },

            topaze: {
                nom: "Topaze",

                caracteristiques: {
                    element: ["Froid"],
                    bonus: {},
                    resistances: ["Froid"],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Isolant",
                        description: "Vous bénéficiez d'une résistance aux dégâts de froid."
                    },
                    {
                        nom: "Roche glacée",
                        description: "Vous créez un terrain de roche glacée. Toute créature qui se déplace sur cette zone subit 1d4 dégâts de froid par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts de froid supplémentaires."
                    }
                ]
            },

            citrine: {
                nom: "Citrine",

                caracteristiques: {
                    element: ["Radiant"],
                    bonus: {},
                    resistances: [],
                    immunites: ["Aveuglement"]
                },

                traits: [
                    {
                        nom: "Que la Lumière soit",
                        description: "Vos soins prodigués et reçus sont augmentés de deux fois votre BI. Vous êtes également immunisé à l'état Aveuglement."
                    },
                    {
                        nom: "Cristaux Lumineux",
                        description: "Vous créez des cristaux lumineux qui illuminent leur environnement et repoussent les ténèbres magiques faibles."
                    }
                ]
            },

            amethyste: {
                nom: "Améthyste",

                caracteristiques: {
                    element: ["Tonnerre"],
                    bonus: {},
                    resistances: [],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Résonance sismique",
                        description: "Vous pouvez localiser les créatures en contact avec le sol dans un rayon de 6 mètres. Les créatures invisibles en contact avec le sol ne bénéficient pas des avantages de l'invisibilité contre vous."
                    },
                    {
                        nom: "Roche Résonante",
                        description: "Vous créez un terrain de roche résonante. Toute créature qui se déplace sur cette zone subit 1d4 dégâts de tonnerre par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts de tonnerre supplémentaires."
                    }
                ]
            },

            grenat: {
                nom: "Grenat",

                caracteristiques: {
                    element: ["Force"],
                    bonus: {},
                    resistances: [],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Répulsion",
                        description: "Une fois par tour, lorsqu'une créature vous touche avec une attaque de mêlée, vous pouvez la repousser de 1,5 mètre."
                    },
                    {
                        nom: "Roche Dense",
                        description: "Vous créez un terrain de roche dense. Toute créature qui se déplace sur cette zone subit 1d4 dégâts de Force par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts de Force supplémentaires."
                    }
                ]
            },

            jade: {
                nom: "Jade",

                caracteristiques: {
                    element: ["Acide"],
                    bonus: {},
                    resistances: [],
                    immunites: []
                },

                traits: [
                    {
                        nom: "Corrosion",
                        description: "Les créatures qui vous attaquent en mêlée subissent un malus à leurs jets d'attaque correspondant à votre BC ou BI (le plus élevé des deux)."
                    },
                    {
                        nom: "Pierre Corrosive",
                        description: "Vous créez un terrain de pierre corrosive. Toute créature qui se déplace sur cette zone subit 1d4 dégâts d'acide par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts d'acide supplémentaires."
                    }
                ]
            },

            malachite: {
                nom: "Malachite",

                caracteristiques: {
                    element: ["Poison"],
                    bonus: {},
                    resistances: [],
                    immunites: ["Empoisonnement", "Maladie"]
                },

                traits: [
                    {
                        nom: "Antitoxine",
                        description: "Vous êtes résistants aux dégâts de poison et immunité aux maladies."
                    },
                    {
                        nom: "Roche toxique",
                        description: "Vous créez un terrain de roche toxique. Toute créature qui se déplace sur cette zone subit 1d4 dégâts d'acide par tranche de 5 f. parcourus. Si une créature termine son tour sur cette zone, elle subit 2d6 dégâts d'acide supplémentaires."
                    }
                ]
            }

        }
    },




    humain: {
        nom: "Humain",

        caracteristiques: {
            deVie: { nombre: 1, faces: 8 },
            vitesse: 35,
            bonus: {},
            resistances: [],
            immunites: []
        },

        traits: [
            {
                nom: "Héritage",
                description: "Chaque humain choisit un héritage familial ou social. Vous gagnez la maîtrise d'une compétence OU l'expertise dans une compétence déjà maîtrisée."
            },
            {
                nom: "Adrénaline",
                description: "Lorsque vous devez tomber inconscient, votre nature humaine vous permet de rester conscient avec 1 point de vie. Cet effet ne peut se déclencher qu'une fois par repos long."
            },
            {
                nom: "Adaptabilité critique",
                description: "Lorsque vous tombez à 50 % de vos PV maximum ou moins, vous entrez en état d'adaptation critique. Vous gagnez un mini-passif déterminé par la situation de danger."
            },
            {
                nom: "Mémoire adaptative",
                description: "À la fin du combat, vous pouvez conserver l'adaptation sous forme de mémoire pendant 72 heures. Vous pouvez conserver jusqu'à 3 mémoires."
            }
        ],

        sousRaces: {}
    },



    elfe: {
        nom: "Elfe",

        caracteristiques: {
            deVie: {
                nombre: 1, faces: 6 },
                vitesse: 40,
                bonus: {},
                resistances: [],
                immunites: []
        },

        traits: [
            {
                nom: "L'Éveil",
                description: "Les elfes sont nés lorsque certains animaux ont développé une conscience supérieure. Au niveau 1, vous choisissez un totem animal qui détermine vos capacités. Chaque totem possède des capacités au niveau 1 et, pour certains, une évolution au niveau 3."
            }
        ],

        sousRaces: {

            cameleon: {
                nom: "Caméléon",

                traits: [
                    {
                        nom: "Coup sournois",
                        description: "Au niveau 1, une fois par tour, vous infligez 1d6 dégâts supplémentaires lorsque vous attaquez avec avantage ou lorsque la cible est adjacente à un autre ennemi non neutralisé et que vous n'avez pas de désavantage sur votre attaque."
                    },
                    {
                        nom: "Camouflage",
                        description: "Au niveau 1, vous pouvez utiliser une action bonus pour vous camoufler. Si vous restez immobile pendant un tour complet, vous bénéficiez d'un avantage aux tests de Discrétion."
                    }
                ]
            },

            ours: {
                nom: "Ours",

                traits: [
                    {
                        nom: "Peau épaisse",
                        description: "Au niveau 1, vous bénéficiez d'une résistance aux dégâts non magiques contondants, perforants et tranchants."
                    },
                    {
                        nom: "Hibernation",
                        description: "Au niveau 3, lors d'un repos court, vous récupérez deux fois plus efficacement."
                    }
                ]
            },

            loup: {
                nom: "Loup",

                traits: [
                    {
                        nom: "Tactique de meute",
                        description: "Au niveau 1, vous bénéficiez d'un avantage à vos attaques contre une cible lorsqu'un allié se trouve à 1,5 mètre de celle-ci."
                    },
                    {
                        nom: "Frénésie prédatrice",
                        description: "Au niveau 3, une fois par tour, vous bénéficiez d'un avantage à vos attaques contre une créature qui n'a pas tous ses PV."
                    }
                ]
            },

            corbeau: {
                nom: "Corbeau",

                traits: [
                    {
                        nom: "Sens aiguisés",
                        description: "Au niveau 1, vous choisissez un sens parmi la vue, l'odorat ou l'ouïe. Vous bénéficiez d'un avantage aux tests de Perception reposant sur ce sens. Vous pouvez changer ce choix lors d'un repos long."
                    },
                    {
                        nom: "Retraite instinctive",
                        description: "Au niveau 1, une fois par tour, vous pouvez vous déplacer pour vous éloigner d'un ennemi sans provoquer d'attaque d'opportunité."
                    }
                ]
            },

            anguille: {
                nom: "Anguille",

                traits: [
                    {
                        nom: "Amphibie",
                        description: "Au niveau 1, vous pouvez respirer aussi bien sous l'eau que dans l'air."
                    },
                    {
                        nom: "Absorption électrique",
                        description: "Au niveau 1, lorsque vous subissez des dégâts de foudre, vous récupérez un nombre de PV égal aux dégâts de foudre reçus."
                    }
                ]
            }

        }
    },

    orc: {
        nom: "Orc",

        caracteristiques: {
            deVie: {
                nombre: 1,
                faces: 12
            },

            vitesse: 30,

            bonus: {},
            resistances: [],
            immunites: []
        },

        traits: [
            {
                nom: "Brasier",
                description: "Vous pouvez brûler un colifichet personnel une fois par jour afin d'activer un passif qui persiste pendant 24 heures. Vous ne pouvez avoir qu'un seul passif de colifichet actif à la fois."
            },
            {
                nom: "Résidu d'Aspect",
                description: "Chaque coup infligé ou statut appliqué vous confère 1 charge. À 3 charges, vous pouvez les dépenser pour infliger +1d6 dégâts à votre prochaine attaque ou doubler vos chances d'appliquer un statut. Au-delà de 5 charges, chaque charge excédentaire déclenche une explosion infligeant 1d12 dégâts de feu à vous-même et aux créatures dans un rayon de 3 m. Vos charges retombent alors à 3. Elles persistent jusqu'à la fin du combat ou leur utilisation."
            }
        ],

        sousRaces: {

            conquete: {
                nom: "Conquête",

                traits: [
                    {
                        nom: "Charge Magmatique",
                        description: "Vous accumulez des charges magmatiques. Lorsque vous dépensez 2 charges, vous ciblez une créature et lui infligez 1d8 dégâts de feu."
                    },
                    {
                        nom: "Explosion de flammes",
                        description: "Lorsque vous atteignez au moins 5 charges, les charges excédentaires déclenchent une explosion de flammes. Vous et les créatures proches dans un rayon de 3 mètres subissez 1d6 dégâts de feu par niveau et par charge excédentaire, avec un minimum de 2 charges."
                    }
                ]
            },

            corruption: {
                nom: "Corruption",

                traits: [
                    {
                        nom: "Charge Pestilentielle",
                        description: "Vous accumulez des charges pestilentielles. Lorsque vous dépensez 2 charges, vous ciblez une créature et lui infligez 1d8 dégâts nécrotiques."
                    },
                    {
                        nom: "Explosion de magie sanguine",
                        description: "Lorsque vous atteignez au moins 5 charges, les charges excédentaires déclenchent une explosion de magie sanguine. Vous et les créatures proches dans un rayon de 3 mètres subissez 1d6 dégâts nécrotiques par niveau et par charge excédentaire, avec un minimum de 2 charges."
                    }
                ]
            },

            misere: {
                nom: "Misère",

                traits: [
                    {
                        nom: "Charge Affaiblissante",
                        description: "Vous accumulez des charges affaiblissantes. Lorsque vous dépensez 2 charges, vous ciblez une créature et lui infligez 1d8 dégâts psychiques."
                    },
                    {
                        nom: "Onde de pensées négatives",
                        description: "Lorsque vous atteignez au moins 5 charges, les charges excédentaires déclenchent une onde de pensées négatives. Vous et les créatures proches dans un rayon de 3 mètres subissez 1d6 dégâts psychiques par niveau et par charge excédentaire, avec un minimum de 2 charges."
                    }
                ]
            },

            servitude: {
                nom: "Servitude",

                traits: [
                    {
                        nom: "Charge Entravante",
                        description: "Vous accumulez des charges entravantes. Lorsque vous dépensez 2 charges, vous ciblez une créature et lui infligez 1d8 dégâts tranchants magiques. La cible doit réussir un jet de sauvegarde de Dextérité dont le DD est déterminé par votre DD de sort, sous peine d'être immobilisée pendant 1 tour."
                    },
                    {
                        nom: "Explosion de chaînes magiques",
                        description: "Lorsque vous atteignez au moins 5 charges, les charges excédentaires déclenchent une explosion de chaînes magiques. Vous et les créatures proches dans un rayon de 3 mètres subissez 1d6 dégâts tranchants magiques par niveau et par charge excédentaire, avec un minimum de 2 charges."
                    }
                ]
            }

        }
    },

};



/* ========================================= */
/* MENU DÉROULANT DES ESPÈCES               */
/* ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const boutonEspece = document.getElementById("bouton-espece");
    const texteEspece = document.getElementById("texte-espece");
    const menuEspeces = document.getElementById("menu-especes");

    const champEspece = document.getElementById("espece");
    const champSousRace = document.getElementById("sous-race");

    // DEBUT VITESSE DE LA RACE SUR LA FICHE
    // DEBUT VITESSE DE LA RACE SUR LA FICHE
    const champVitesse = document.querySelector(".valeur-vitesse");



    // Actualiser la vitesse selon l'espèce et la sous-race
    function actualiserVitesseRace() {

        const cleEspece = champEspece.value;
        const cleSousRace = champSousRace.value;

        const espece = donneesEspeces[cleEspece];

        if (!espece || !champVitesse) return;

        // Récupérer la vitesse de base
        const vitesseBase = espece.caracteristiques.vitesse;

        // Récupérer la sous-race sélectionnée
        const sousRace = espece.sousRaces?.[cleSousRace];

        // Récupérer son éventuel bonus de vitesse
        const bonusVitesse = sousRace?.caracteristiques?.bonusVitesse || 0;

        // Calculer la vitesse totale
        const vitesseTotale = vitesseBase + bonusVitesse;

        champVitesse.value = `${vitesseTotale} f.`;
    }

    // Écouter les changements d'espèce et de sous-race
    champEspece.addEventListener("change", actualiserVitesseRace);
    champSousRace.addEventListener("change", actualiserVitesseRace);

    // Initialiser la vitesse au chargement
    actualiserVitesseRace();
    // FIN VITESSE DE LA RACE SUR LA FICHE
    // FIN VITESSE DE LA RACE SUR LA FICHE

    // DEBUT INITIATIVE DE LA RACE SUR LA FICHE
    // DEBUT INITIATIVE DE LA RACE SUR LA FICHE
    // Récupérer le multiplicateur d'initiative de la sous-race
    function obtenirMultiplicateurInitiative() {

        const cleEspece = champEspece.value;
        const cleSousRace = champSousRace.value;

        const espece = donneesEspeces[cleEspece];

        if (!espece) return 1;

        const sousRace = espece.sousRaces?.[cleSousRace];

        return sousRace?.caracteristiques?.multiplicateurInitiative ?? 1;
    }

    window.obtenirMultiplicateurInitiative = obtenirMultiplicateurInitiative;

    // DEBUT DES DE VIE DE LA RACE SUR LA FICHE
    // DEBUT DES DE VIE DE LA RACE SUR LA FICHE
    const champTypeDeVie = document.querySelector(".type-de-de");

    // Actualiser le dé de vie selon l'espèce et la sous-race
    function actualiserDeVieRace() {
        const cleEspece = champEspece.value;
        const cleSousRace = champSousRace.value;
        const espece = donneesEspeces[cleEspece];

        if (!espece || !champTypeDeVie) return;

        const sousRace = espece.sousRaces?.[cleSousRace];

        // Priorité à une éventuelle modification du dé de vie par la sous-race
        const deVie = sousRace?.caracteristiques?.deVie
            ?? espece.caracteristiques.deVie;

        champTypeDeVie.value = deVie.faces;
    }

    // Écouter les changements d'espèce et de sous-race pour le dé de vie
    champEspece.addEventListener("change", actualiserDeVieRace);
    champSousRace.addEventListener("change", actualiserDeVieRace);

    // Initialiser le dé de vie au chargement
    actualiserDeVieRace();
    // FIN DES DE VIE DE LA RACE SUR LA FICHE
    // FIN DES DE VIE DE LA RACE SUR LA FICHE

    // Ouvrir ou fermer le menu
    boutonEspece.addEventListener("click", () => {
        menuEspeces.hidden = !menuEspeces.hidden;
    });

    // Sélectionner une espèce sans sous-race
    function selectionnerEspece(cleEspece, espece) {

        champEspece.value = cleEspece;
        champSousRace.value = "";

        texteEspece.textContent = espece.nom;

        menuEspeces.hidden = true;

        champEspece.dispatchEvent(new Event("change", { bubbles: true }));
        champSousRace.dispatchEvent(new Event("change", { bubbles: true }));

        if (typeof window.actualiserInitiative === "function") {
            window.actualiserInitiative();
        }
    }

    // Sélectionner une espèce avec sous-race
    function selectionnerSousRace(cleEspece, espece, cleSousRace, sousRace) {

        const ancienneEspece = champEspece.value;

        champEspece.value = cleEspece;
        champSousRace.value = cleSousRace;

        texteEspece.textContent = `${espece.nom} — ${sousRace.nom}`;

        menuEspeces.hidden = true;

        // Déclencher le changement d'espèce uniquement si elle est différente
        if (ancienneEspece !== cleEspece) {
            champEspece.dispatchEvent(new Event("change", { bubbles: true }));
        }

        // Toujours actualiser les effets de la sous-race
        champSousRace.dispatchEvent(new Event("change", { bubbles: true }));

        if (typeof window.actualiserInitiative === "function") {
            window.actualiserInitiative();
        }
    }

    // Générer les espèces et leurs sous-races
    Object.entries(donneesEspeces).forEach(([cleEspece, espece]) => {

        const blocEspece = document.createElement("div");
        blocEspece.classList.add("option-espece");

        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.classList.add("bouton-option-espece");

        const sousRaces = Object.entries(espece.sousRaces || {});

        // CAS 1 : ESPÈCE SANS SOUS-RACE
        if (sousRaces.length === 0) {

            bouton.textContent = espece.nom;

            bouton.addEventListener("click", () => {
                selectionnerEspece(cleEspece, espece);
            });

            blocEspece.appendChild(bouton);

        }

        // CAS 2 : ESPÈCE AVEC SOUS-RACES
        else {

            bouton.textContent = espece.nom + "  ▸";

            const sousMenu = document.createElement("div");
            sousMenu.classList.add("sous-menu-espece");
            sousMenu.hidden = true;

            // Déplier ou replier les sous-races
            bouton.addEventListener("click", () => {

                const estOuvert = !sousMenu.hidden;

                menuEspeces.querySelectorAll(".sous-menu-espece").forEach(menu => {
                    menu.hidden = true;
                });

                menuEspeces.querySelectorAll(".bouton-option-espece").forEach(btn => {
                    btn.textContent = btn.textContent.replace("  ▼", "  ▸");
                });

                sousMenu.hidden = estOuvert;

                if (!estOuvert) {
                    bouton.textContent = espece.nom + "  ▼";
                }
            });

            // Générer les sous-races
            sousRaces.forEach(([cleSousRace, sousRace]) => {

                const boutonSousRace = document.createElement("button");
                boutonSousRace.type = "button";
                boutonSousRace.classList.add("bouton-option-sous-race");
                boutonSousRace.textContent = sousRace.nom;

                boutonSousRace.addEventListener("click", () => {
                    selectionnerSousRace(
                        cleEspece,
                        espece,
                        cleSousRace,
                        sousRace
                    );
                });

                sousMenu.appendChild(boutonSousRace);
            });

            // Ajouter le bouton AVANT le sous-menu
            blocEspece.appendChild(bouton);
            blocEspece.appendChild(sousMenu);
        }

        // Ajouter l'espèce au menu principal
        menuEspeces.appendChild(blocEspece);

    });

});
