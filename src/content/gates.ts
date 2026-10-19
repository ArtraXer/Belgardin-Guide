export type LocalizedText = {
  es: string;
  en: string;
};

export type GuideEntryData = {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  recognition?: LocalizedText;
  instructions: LocalizedText[];
  image?: string;
  tips?: LocalizedText[];
  severity?: "normal" | "important" | "wipe";
  videoId?: string;
  videoStart?: number;
  videoEnd?: number;
  hpBar?: number;
};

type GateOverviewInfo = {
  weakness: {
    title: LocalizedText;
    value: LocalizedText;
    description: LocalizedText;
  };
  consumables: {
    title: LocalizedText;
    items: {
      es: string[];
      en: string[];
    };
  };
  debuff?: {
    title: LocalizedText;
    description: LocalizedText;
    nightmare: LocalizedText;
    normalHard: LocalizedText;
  };
};

export type GateSection = {
  id: "overview" | "mechanics" | "special-patterns" | "patterns" | "rumble" | "cheatsheet";
  title: LocalizedText;
  description: LocalizedText;
};

export type GateContent = {
  number: 1 | 2;
  bossName?: LocalizedText;
  subtitle?: LocalizedText;
  hpBarsTotal?: number;
  image: string;
  summary: LocalizedText;
  overviewInfo?: GateOverviewInfo;
  sections: GateSection[];
  mechanics: GuideEntryData[];
  specialPatterns?: GuideEntryData[];
  patterns: GuideEntryData[];
  rumble: GuideEntryData[];
  cheatsheet: {
    image: string | null;
    alt: LocalizedText;
  };
};

const gate1Sections: GateSection[] = [
  {
    id: "overview",
    title: { es: "Resumen de la puerta", en: "Gate overview" },
    description: {
      es: "Resumen del encuentro y puntos importantes.",
      en: "Encounter overview and important points.",
    },
  },
  {
    id: "mechanics",
    title: { es: "Mecánicas", en: "Mechanics" },
    description: {
      es: "Mecánicas especiales explicadas paso a paso.",
      en: "Special mechanics explained step by step.",
    },
  },
  {
    id: "patterns",
    title: { es: "Patrones de ataque", en: "Attack patterns" },
    description: {
      es: "Ataques recurrentes y cómo responder a ellos.",
      en: "Recurring attacks and how to respond to them.",
    },
  },
  {
    id: "rumble",
    title: { es: "Rumble", en: "Rumble" },
    description: {
      es: "Mecánica especial con daño potenciado.",
      en: "Special mechanic with boosted damage.",
    },
  },
  {
    id: "cheatsheet",
    title: { es: "Hoja de referencia", en: "Cheatsheet" },
    description: {
      es: "Resumen visual para consultar durante el raid.",
      en: "Visual summary to consult during the raid.",
    },
  },
];

const gate2Sections: GateSection[] = [
  {
    id: "overview",
    title: { es: "Resumen de la puerta", en: "Gate overview" },
    description: {
      es: "Resumen del encuentro y puntos importantes.",
      en: "Encounter overview and important points.",
    },
  },
  {
    id: "mechanics",
    title: { es: "Mecánicas", en: "Mechanics" },
    description: {
      es: "Mecánicas especiales explicadas paso a paso.",
      en: "Special mechanics explained step by step.",
    },
  },
  {
    id: "special-patterns",
    title: { es: "Patrones especiales", en: "Special patterns" },
    description: {
      es: "Patrones especiales y ataques periódicos de la puerta 2.",
      en: "Special patterns and periodical attacks of gate 2.",
    },
  },
  {
    id: "patterns",
    title: { es: "Patrones de ataque", en: "Attack patterns" },
    description: {
      es: "Ataques recurrentes y cómo responder a ellos.",
      en: "Recurring attacks and how to respond to them.",
    },
  },
  {
    id: "rumble",
    title: { es: "Rumble", en: "Rumble" },
    description: {
      es: "Mecánica especial con daño potenciado.",
      en: "Special mechanic with boosted damage.",
    },
  },
  {
    id: "cheatsheet",
    title: { es: "Hoja de referencia", en: "Cheatsheet" },
    description: {
      es: "Resumen visual para consultar durante el raid.",
      en: "Visual summary to consult during the raid.",
    },
  },
];

export const gates: Record<1 | 2, GateContent> = {
  1: {
    number: 1,
    bossName: { es: "Belgardin", en: "Belgardin" },
    subtitle: { es: "Apóstol de la Pesadilla", en: "Apostle of the Nightmare" },
    hpBarsTotal: 270,
    image: "/images/boss-original.webp",


    summary: {
      es: "Todo lo que necesitas saber para superar la puerta 1: mecánicas, patrones de ataque, consumibles y puntos críticos del combate.",
      en: "Everything you need to clear gate 1: mechanics, attack patterns, battle items, and critical moments of the fight.",
    },


    overviewInfo: {
      weakness: {
        title: {
          es: "DEBILIDAD ELEMENTAL",
          en: "ELEMENTAL WEAKNESS",
        },
        value: {
          es: "Luz",
          en: "Holy",
        },
        description: {
          es: "Lleva el set LoS (Light of Salvation).",
          en: "Bring the LoS (Light of Salvation) card set.",
        },
      },
      consumables: {
        title: {
          es: "CONSUMIBLES",
          en: "BATTLE ITEMS",
        },
        items: {
          es: [
            "Atropina / Poción de despertar",
            "Bombas oscuras",
            "Objeto de Serca / Belgardin",
          ],
          en: [
            "Atropine / Stimulant",
            "Dark Grenades",
            "Serca/Belgardin item",
          ],
        },
      },
      debuff: {
        title: {
          es: "DEBUFF PERMANENTE",
          en: "PERMANENT DEBUFF",
        },
        description: {
          es: "Ciertos patrones aplican acumulaciones permanentes. Alcanzar el límite provoca la muerte.",
          en: "Certain patterns apply permanent stacks. Reaching the limit results in death.",
        },
        nightmare: {
          es: "Pesadilla: 6 stacks",
          en: "Nightmare: 6 stacks",
        },
        normalHard: {
          es: "Normal y Hard: 10 stacks",
          en: "Normal and Hard: 10 stacks",
        },
      },
    },

    sections: gate1Sections,

    mechanics: [
      {
        id: "g1-mechanic-coffins-270",
        hpBar: 270,
        title: {
          es: "Ataúdes",
          en: "Coffins",
        },
        summary: {
          es: "Esta mecánica se repite cada 5 minutos y se mejora después de la primera vez. El grupo deberá coordinarse para realizar stagger a los ataúdes y utilizar las líneas para matar a los fantasmas.",
          en: "This mechanic repeats every 5 minutes and enhances after its first time. The group must coordinate to stagger the coffins and use the beams to kill the ghosts.",
        },
        recognition: {
          es: "La mecánica comienza con la aparición de varios ataúdes. En la primera ejecución aparecen 3; después de 5 minutos, la mecánica mejorada presenta 4 ataúdes.",
          en: "The mechanic begins when several coffins appear. The first execution features 3 coffins; after 5 minutes, the upgraded mechanic features 4 coffins.",
        },
        instructions: [
          {
            es: "Primera ejecución: colócate detrás de uno de los 3 ataúdes y realiza stagger.",
            en: "First execution: position yourself behind one of the 3 coffins and perform stagger.",
          },
          {
            es: "Cuando aparezcan las líneas, apunta con ellas hacia el ataúd correspondiente.",
            en: "When the beams appear, aim them toward the corresponding coffin.",
          },
          {
            es: "Ejecución mejorada: cuando aparezcan los 4 ataúdes, divide al grupo por números y vuelve a realizar stagger.",
            en: "Upgraded execution: when the 4 coffins appear, split the group according to the assigned numbers and perform stagger again.",
          },
          {
            es: "Utiliza las líneas para alcanzar a los fantasmas. Cada fantasma debe recibir 2 impactos.",
            en: "Use the beams to hit the ghosts. Each ghost must be hit twice.",
          },
        ],
        tips: [
          {
            es: "Si los fantasmas llegan hasta Belgardin, explotarán y causarán mucho daño. Evita que lo alcancen.",
            en: "If the ghosts reach Belgardin, they will explode and deal heavy damage. Prevent them from reaching the boss.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 37,
      },


      {
        id: "g1-mechanic-coffin-counter-guard-240",
        hpBar: 240,
        title: {
          es: "Counter / Guard a los ataúdes",
          en: "Counter / Guard the Coffins",
        },
        summary: {
          es: "Tras una cinemática, comienzan a aparecer charcos y el grupo debe realizar un JUST GUARD al jefe. Después, aparecen 4 ataúdes en los puntos diagonales de la arena, que requieren COUNTER o JUST GUARD mientras explotan.",
          en: "After a cinematic, puddles begin to appear and the group must JUST GUARD the boss. Then, 4 coffins appear at the diagonal points of the arena and require a COUNTER or JUST GUARD while they explode.",
        },
        recognition: {
          es: "La mecánica comienza con una cinemática. A continuación, aparecen charcos en el suelo y se inicia la secuencia de JUST GUARD. Después caen 4 ataúdes en las cuatro posiciones diagonales.",
          en: "The mechanic begins with a cinematic. Puddles then appear on the ground and the JUST GUARD sequence starts. Afterward, 4 coffins land at the four diagonal positions.",
        },
        instructions: [
          {
            es: "Tras la cinemática, presta atención a los charcos que aparecen y prepárate para realizar JUST GUARD al jefe.",
            en: "After the cinematic, watch for the appearing puddles and prepare to JUST GUARD the boss.",
          },
          {
            es: "Evita los charcos y la línea de ataque. Ambos ignoran la inmunidad al empuje y aplican un debuff permanente.",
            en: "Avoid the puddles and the attack line. Both ignore Push Immunity and apply a permanent debuff.",
          },
          {
            es: "Cuando aparezcan los 4 ataúdes en los puntos diagonales, prepárate para responder con COUNTER o JUST GUARD según lo que solicite la mecánica.",
            en: "When the 4 coffins appear at the diagonal points, be ready to respond with COUNTER or JUST GUARD as required by the mechanic.",
          },
          {
            es: "Ten cuidado durante las explosiones de los ataúdes y completa la respuesta requerida.",
            en: "Be careful during the coffin explosions and complete the required response.",
          },
        ],
        tips: [
          {
            es: "Los supports deben utilizar escudos para proteger al grupo del daño de los charcos.",
            en: "Supports should use shields to protect the group from puddle damage.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 85,
      },


      {
        id: "g1-mechanic-dps-check-190",
        hpBar: 190,
        title: {
          es: "DPS Check",
          en: "DPS Check",
        },
        summary: {
          es: "Al llegar a las 190 barras de vida, la arena queda rodeada de ataúdes y comienza un DPS check. Los patrones aleatorios siguen un orden fijo dentro de las categorías A, B y C.",
          en: "At 190 HP bars, the arena becomes surrounded by coffins and a DPS check begins. Random patterns follow a fixed order within categories A, B and C.",
        },
        recognition: {
          es: "La mecánica se activa al llegar a las 190 barras. Los ataques se agrupan en tres categorías: A, B y C.",
          en: "The mechanic starts at 190 HP bars. Attacks are grouped into three categories: A, B and C.",
        },
        image: "/images/belgardin/gate-one/patterns-dps-check-190.webp",
        instructions: [
          {
            es: "Categoría A — Esquiva los rayos, que aplican el debuff al impactar. Los patrones posibles son Waffe x2, Cross, One-way x2 o Counter.",
            en: "Category A — Dodge the beams, which apply the debuff on hit. Possible patterns are Waffe x2, Cross, One-way x2 or Counter.",
          },
          {
            es: "Categoría B — Si aparece un destello amarillo, realiza JUST GUARD antes de que el círculo alcance el borde. Si no aparece el destello, desplázate hacia la esquina de la zona de agarre.",
            en: "Category B — If a yellow flash appears, perform JUST GUARD before the circle reaches the edge. If there is no flash, move to the corner of the grab area.",
          },
          {
            es: "Categoría C — Esquiva las líneas cruzadas que recorre todo un lado. Para evitar el deslizamiento, permanece en la dirección hacia la que mira el cuerpo del jefe.",
            en: "Category C — Dodge the crossing lines that run across an entire side. To avoid the slide, stay in the direction the boss's body is facing.",
          },
        ],
        tips: [
          {
            es: "Cada golpe recibido aplica una desventaja de un 10 % de poder de ataque. Al llegar a 7 acumulaciones, el personaje queda inmovilizado.",
            en: "Each hit applies a 10% attack power reduction. At 7 stacks, the character becomes immobilized.",
          },
          {
            es: "Se recomienda utilizar atropina al inicio del DPS check.",
            en: "Using atropine at the start of the DPS check is recommended.",
          },
        ],
        severity: "wipe",
        videoId: "wyY55AEN63E",
        videoStart: 142,
      },


      {
        id: "g1-mechanic-just-guards-115",
        hpBar: 115,
        title: {
          es: "JUST GUARDS",
          en: "JUST GUARDS",
        },
        summary: {
          es: "Belgardin se mueve al centro y encadena ataques de líneas moradas, JUST GUARDS hacia ataúdes y una secuencia final de JUST GUARDS.",
          en: "Belgardin moves to the center and chains purple line attacks, JUST GUARDS toward coffins, and a final sequence of JUST GUARDS.",
        },
        recognition: {
          es: "Belgardin se desplaza al centro de la arena y comienza a lanzar ataques de líneas moradas similares a los de la mecánica de 240 barras.",
          en: "Belgardin moves to the center of the arena and begins using purple line attacks similar to those in the 240-bar mechanic.",
        },
        instructions: [
          {
            es: "Esquiva las líneas moradas de Belgardin.",
            en: "Dodge Belgardin's purple line attacks.",
          },
          {
            es: "Realiza JUST GUARD hacia el ataúd indicado.",
            en: "Perform JUST GUARD toward the indicated coffin.",
          },
          {
            es: "Escóndete detrás de uno de los tres ataúdes para evitar la explosión mortal.",
            en: "Hide behind one of the three coffins to avoid the lethal explosion.",
          },
          {
            es: "Esquiva la siguiente secuencia de líneas moradas.",
            en: "Dodge the next sequence of purple line attacks.",
          },
          {
            es: "Realiza otro JUST GUARD hacia un ataúd.",
            en: "Perform another JUST GUARD toward a coffin.",
          },
          {
            es: "Termina realizando JUST GUARD hacia Belgardin.",
            en: "Finish by performing JUST GUARD toward Belgardin.",
          },
        ],
        tips: [
          {
            es: "No confundas el JUST GUARD hacia los ataúdes con el último JUST GUARD, que debe dirigirse hacia Belgardin.",
            en: "Do not confuse the JUST GUARD toward the coffins with the final JUST GUARD, which must be directed toward Belgardin.",
          },
        ],
        severity: "wipe",
        videoId: "wyY55AEN63E",
        videoStart: 334,
      },


      {
        id: "g1-mechanic-stagger-check-75",
        hpBar: 75,
        title: {
          es: "STAGGER Check",
          en: "STAGGER Check",
        },
        summary: {
          es: "Tres clones aparecen en formación de triángulo invertido. Hay que completar el STAGGER de los tres al mismo tiempo o se reinicia el STAGGER y seguramente sea wipe.",
          en: "Three clones appear in an inverted triangle formation. All three must be STAGGERED at the same time, or the STAGGER resets and the raid wipes.",
        },
        recognition: {
          es: "Se activa una cinemática y aparecen tres clones de Belgardin en formación de triángulo invertido.",
          en: "A cinematic plays and three Belgardin clones appear in an inverted triangle formation.",
        },
        instructions: [
          {
            es: "Antes de empezar, coloca a los dos jugadores con mayor STAGGER en las posiciones inferiores y distribuye a los otros tres jugadores entre los clones.",
            en: "Before starting, place the two players with the highest STAGGER in the lower positions and distribute the other three players among the clones.",
          },
          {
            es: "Esquiva el patrón de pizza.",
            en: "Dodge the pizza pattern.",
          },
          {
            es: "Cuando aparezca la barra de STAGGER, lanza un consumible de Serca o Belgardin al centro para golpear a los tres clones.",
            en: "When the STAGGER bar appears, throw a Serca or Belgardin consumable at the center to hit all three clones.",
          },
          {
            es: "Haz STAGGER al clon de tu posición.",
            en: "STAGGER the clone at your assigned position.",
          },
          {
            es: "Presta atención al COUNTER: puede ser real o fake.",
            en: "Watch for the COUNTER: it can be real or fake.",
          },
          {
            es: "Realiza JUST GUARD cuando aparezcan los orbes.",
            en: "Perform JUST GUARD when the orbs appear.",
          },
          {
            es: "En cuanto termines el STAGGER de tu posición, acude rápidamente a ayudar a los demás jugadores con los clones restantes.",
            en: "As soon as you finish the STAGGER at your position, quickly move to help the other players with the remaining clones.",
          },
        ],
        tips: [
          {
            es: "La prioridad es completar el STAGGER de los tres clones simultáneamente. Si el STAGGER se reinicia, es wipe.",
            en: "The priority is to STAGGER all three clones simultaneously. If the STAGGER resets, the raid wipes.",
          },
          {
            es: "No te quedes en tu posición después de completar tu parte: ayuda al resto inmediatamente.",
            en: "Do not stay at your position after finishing your part: help the others immediately.",
          },
        ],
        severity: "wipe",
        videoId: "wyY55AEN63E",
        videoStart: 367,
      }
    ],

    patterns: [
      {
        id: "g1-pattern-stagger-post-75",
        title: {
          es: "STAGGER (post 75 regularmente)",
          en: "STAGGER (post 75 bars, recurring)"
        },
        summary: {
          es: "Belgardin se teletransporta al centro. Debemos hacerle STAGGER mientras esquivamos los charcos y los rayos, ya que infligen muchísimo daño.",
          en: "Belgardin teleports to the center. We must STAGGER him while dodging the puddles and lightning strikes, as they deal massive damage."
        },
        instructions: [
          {
            es: "Haz STAGGER a Belgardin mientras esquivas los charcos y los rayos.",
            en: "STAGGER Belgardin while dodging the puddles and lightning strikes."
          },
          {
            es: "No te centres únicamente en hacer daño: evita los ataques de la zona mientras contribuyes al STAGGER.",
            en: "Do not focus solely on dealing damage: avoid the area attacks while contributing to the STAGGER."
          }
        ],
        tips: [
          {
            es: "Si no se consigue el STAGGER, se produce un WIPE.",
            en: "Failing the STAGGER results in a WIPE."
          }
        ],
        severity: "wipe",
        videoId: "wyY55AEN63E",
        videoStart: 518,
        videoEnd: 532,
      },
      {
        id: "g1-pattern-line-opening-attack",
        title: {
          es: "Línea (ataque de inicio)",
          en: "Line (opening attack)"
        },
        summary: {
          es: "Se genera una línea de ataque frente a Belgardin. Haz DPS desde su espalda y ten cuidado con los charcos que caen.",
          en: "An attack line appears in front of Belgardin. Deal DPS from behind him and watch out for the falling puddles."
        },
        instructions: [
          {
            es: "Colócate detrás de Belgardin para hacer DPS desde su espalda.",
            en: "Position yourself behind Belgardin to deal DPS from his back."
          },
          {
            es: "Presta atención a los charcos que caen y esquívalos.",
            en: "Pay attention to the falling puddles and dodge them."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 533,
        videoEnd: 543,
      },
      {
        id: "g1-pattern-medusa",
        title: {
          es: "MEDUSA",
          en: "MEDUSA"
        },
        summary: {
          es: "Aparecerá un humo negro debajo de Belgardin. Debemos mirar hacia fuera para evitar que nos aplique STUN. Después, esquiva los otros clones.",
          en: "Dark smoke will appear below Belgardin. Look away from him to avoid being STUNNED. Then dodge the other clones."
        },
        instructions: [
          {
            es: "Cuando aparezca el humo negro debajo de Belgardin, mira hacia fuera para evitar el STUN.",
            en: "When dark smoke appears below Belgardin, look away from him to avoid the STUN."
          },
          {
            es: "Después, esquiva los ataques de los demás clones.",
            en: "Then dodge the attacks from the other clones."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 544,
        videoEnd: 553,
      },
      {
        id: "g1-pattern-triangle-safe-spot",
        title: {
          es: "TRIANGLE SAFE SPOT",
          en: "TRIANGLE SAFE SPOT"
        },
        summary: {
          es: "Aparecerá un triángulo morado debajo de Belgardin que indicará el safe spot a cada jugador, uno por uno. Primero explota la zona señalada y después se convierte en el lugar seguro. En el último safe spot, Belgardin dispara un láser después de la explosión, salvo que se gire hacia ese último safe spot: en ese caso, el láser se dispara primero y después explota la zona.",
          en: "A purple triangle will appear below Belgardin, indicating the safe spot for each player one by one. The marked area explodes first and then becomes the safe spot. At the final safe spot, Belgardin fires a laser after the explosion, unless he turns toward that last safe spot. In that case, the laser fires first and the area explodes afterward."
        },
        instructions: [
          {
            es: "Presta atención al triángulo morado debajo de Belgardin para identificar tu safe spot.",
            en: "Pay attention to the purple triangle below Belgardin to identify your safe spot."
          },
          {
            es: "Espera a que la zona señalada explote antes de entrar en ella.",
            en: "Wait for the marked area to explode before entering it."
          },
          {
            es: "En el último safe spot, comprueba hacia dónde mira Belgardin. Normalmente mira hacia abajo y dispara el láser después de la explosión. Si se gira hacia el último safe spot, el láser se dispara primero y la zona explota después.",
            en: "At the final safe spot, check which direction Belgardin is facing. He normally faces downward and fires the laser after the explosion. If he turns toward the final safe spot, the laser fires first and the area explodes afterward."
          }
        ],
        tips: [
          {
            es: "No tanquées el daño del láser. Espera a que lo dispare y después entra en el safe spot.",
            en: "Do not tank the laser damage. Wait for him to fire it, then enter the safe spot."
          }
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 554,
        videoEnd: 575,
      },
      {
        id: "g1-pattern-triangle-corner",
        title: {
          es: "TRIANGLE CORNER",
          en: "TRIANGLE CORNER",
        },
        summary: {
          es: "Belgardin crea un triángulo debajo de él. El ataque golpea primero por fuera y después por dentro.",
          en: "Belgardin creates a triangle below him. The attack hits the outside first and then the inside.",
        },
        instructions: [
          {
            es: "Cuando aparezca el triángulo bajo Belgardin, quédate dentro.",
            en: "When the triangle appears below Belgardin, stay inside.",
          },
          {
            es: "El ataque golpeará primero la zona exterior del triángulo.",
            en: "The attack will hit the outer area of the triangle first.",
          },
          {
            es: "Cuando el ataque se acerque, salta a una de las esquinas del triángulo para esquivar el golpe interior.",
            en: "When the attack gets close, move to one of the triangle's corners to dodge the inner hit.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 839,
        videoEnd: 849,
      },
      {
        id: "g1-pattern-coffin-swing",
        title: {
          es: "COFFIN SWING",
          en: "COFFIN SWING"
        },
        summary: {
          es: "Caen ataúdes que tendremos que esquivar. Después, Belgardin arrastra un ataúd hacia delante, por lo que debemos alejarnos. A continuación, realiza tres golpes en abanico frontal (BACK SAFE). El tercer golpe alcanza a quienes están demasiado cerca. Por último, aparece un patrón de pizza.",
          en: "Coffins fall from above and must be dodged. Belgardin then drags a coffin forward, so move away from head. Next, he performs three frontal fan-shaped attacks (BACK SAFE). The third hit reaches players who are too close. Finally, a pizza pattern appears."
        },
        instructions: [
          {
            es: "Esquiva los ataúdes que caen.",
            en: "Dodge the falling coffins."
          },
          {
            es: "Aléjate de la cara cuando Belgardin arrastre un ataúd hacia delante.",
            en: "Move away from head when Belgardin drags a coffin forward."
          },
          {
            es: "Durante los tres golpes en abanico frontal, colócate detrás de Belgardin (BACK SAFE). Mantén distancia, especialmente durante el tercer golpe, porque puede alcanzarte si estás demasiado cerca.",
            en: "During the three frontal fan-shaped attacks, stay behind Belgardin (BACK SAFE). Keep your distance, especially during the third hit, as it can reach you if you are too close."
          },
          {
            es: "Prepárate para esquivar el patrón de pizza que aparece al final.",
            en: "Prepare to dodge the pizza pattern that appears at the end."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 576,
        videoEnd: 592,
      },
      {
        id: "g1-pattern-coffin-beam",
        title: {
          es: "COFFIN BEAM",
          en: "COFFIN BEAM",
        },
        summary: {
          es: "Belgardin levanta las manos, brilla de color rojo y aparecen dos ataúdes. La forma en que caigan determina cómo esquivar el ataque.",
          en: "Belgardin raises his hands, glows red, and two coffins appear. How they fall determines how to dodge the attack.",
        },
        instructions: [
          {
            es: "Si los dos ataúdes caen al mismo tiempo, quédate junto al boss, entre ambos ataúdes, y haz DPS.",
            en: "If both coffins fall at the same time, stay next to the boss, between the two coffins, and deal DPS.",
          },
          {
            es: "Si los ataúdes caen uno después del otro, cada uno provocará un ataque ONE-SHOT. Ten cuidado.",
            en: "If the coffins fall one after the other, each one triggers a ONE-SHOT attack. Be careful.",
          },
        ],
        tips: [
          {
            es: "Si caen uno a uno, puedes seguir pegando, pero recuerda que el ataque alcanza más de la mitad de Belgardin. Golpea primero al ataúd que caiga antes.",
            en: "If they fall one at a time, you can keep attacking, but remember that the attack reaches more than half of Belgardin's body. Attack the coffin that falls first.",
          },
        ],
        severity: "wipe",
        videoId: "wyY55AEN63E",
        videoStart: 849,
        videoEnd: 876,
      },
      {
        id: "g1-pattern-holding-guard",
        title: {
          es: "HOLDING GUARD",
          en: "HOLDING GUARD"
        },
        summary: {
          es: "Aparece una mirilla sobre Belgardin y este se gira hacia un jugador con aggro, que deberá realizar un JUST GUARD mantenido, es decir, mantener pulsada la tecla G. Después, Belgardin realiza un segundo JUST GUARD que le provoca STAGGER.",
          en: "A targeting reticle appears above Belgardin, and he turns toward a player with aggro. That player must perform a sustained JUST GUARD by holding the G key. Belgardin then performs a second JUST GUARD that causes STAGGER."
        },
        instructions: [
          {
            es: "Cuando aparezca la mirilla, el jugador con aggro debe prepararse para hacer el JUST GUARD.",
            en: "When the targeting reticle appears, the player with aggro must prepare to perform the JUST GUARD."
          },
          {
            es: "Mantén pulsada la tecla G durante el primer JUST GUARD; no basta con pulsarla una sola vez.",
            en: "Hold down the G key during the first JUST GUARD; pressing it just once is not enough."
          },
          {
            es: "Si se completa correctamente el primer JUST GUARD, prepárate para realizar el segundo y provocar STAGGER a Belgardin.",
            en: "If the first JUST GUARD is successful, prepare to perform the second one and STAGGER Belgardin."
          }
        ],
        tips: [
          {
            es: "Si se falla el primer JUST GUARD, no habrá segundo JUST GUARD.",
            en: "If the first JUST GUARD fails, there will be no second JUST GUARD."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 593,
        videoEnd: 600,
      },
      {
        id: "g1-pattern-butterfly",
        title: {
          es: "BUTTERFLY",
          en: "BUTTERFLY"
        },
        summary: {
          es: "Belgardin indica dónde golpeará con el primer ataque, cubriendo los laterales. Después, se gira y golpea de nuevo, pero esta vez no se puede ver hacia dónde ataca. Si el primer golpe alcanza a alguien, el segundo se dirigirá hacia el jugador golpeado y el único lugar seguro será su espalda.",
          en: "Belgardin shows where he will strike with the first attack, covering the sides. He then turns and attacks again, but this time the attack direction is not visible. If the first hit strikes someone, the second attack will target the player who was hit, and the only safe spot will be behind him."
        },
        instructions: [
          {
            es: "Observa dónde golpeará Belgardin durante el primer ataque y esquiva los laterales.",
            en: "Watch where Belgardin will strike during the first attack and dodge the side areas."
          },
          {
            es: "Prepárate para el segundo golpe, ya que no podrás ver hacia dónde atacará.",
            en: "Prepare for the second strike, as you will not be able to see where he will attack."
          },
          {
            es: "Si el primer golpe alcanza a alguien, el jugador golpeado debe tener cuidado: Belgardin se girará hacia él y el único lugar seguro será su espalda.",
            en: "If the first strike hits someone, the player who was hit must be careful: Belgardin will turn toward them, and the only safe spot will be behind him."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 601,
        videoEnd: 612,
      },
      {
        id: "g1-pattern-red-pizza",
        title: {
          es: "RED PIZZA",
          en: "RED PIZZA"
        },
        summary: {
          es: "Belgardin brilla de color rojo y negro y realiza dos golpes. Después, se desplaza hacia atrás y ejecuta un patrón de pizza que causa daño de one-shot.",
          en: "Belgardin glows red and black and performs two strikes. He then moves backward and performs a pizza pattern that deals one-shot damage."
        },
        instructions: [
          {
            es: "Cuando Belgardin brille de color rojo y negro, prepárate para esquivar los dos golpes.",
            en: "When Belgardin glows red and black, prepare to dodge the two strikes."
          },
          {
            es: "Después de los dos golpes, aléjate de su trayectoria cuando se desplace hacia atrás.",
            en: "After the two strikes, move away from his path as he moves backward."
          },
          {
            es: "Prepárate para esquivar el patrón de pizza. Sus zonas de impacto pueden causar daño de one-shot.",
            en: "Prepare to dodge the pizza pattern. Its impact zones can deal one-shot damage."
          }
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 613,
        videoEnd: 621,
      },
      {
        id: "g1-pattern-run-and-counter",
        title: {
          es: "RUN & COUNTER",
          en: "RUN & COUNTER"
        },
        summary: {
          es: "Belgardin crea una pantalla y se desplaza hacia delante. Tendremos que ir detrás de él, esquivando los charcos, para realizar un COOP COUNTER.",
          en: "Belgardin creates a screen and moves forward. We must follow behind him, dodging the puddles, to perform a COOP COUNTER."
        },
        instructions: [
          {
            es: "Sigue a Belgardin por detrás mientras se desplaza hacia delante.",
            en: "Follow behind Belgardin as he moves forward."
          },
          {
            es: "Esquiva los charcos durante el desplazamiento.",
            en: "Dodge the puddles as he moves."
          },
          {
            es: "Alcanza a Belgardin y realiza el COOP COUNTER.",
            en: "Reach Belgardin and perform the COOP COUNTER."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 622,
        videoEnd: 630,
      },
      {
        id: "g1-pattern-space-bar",
        title: {
          es: "SPACE BAR",
          en: "SPACE BAR"
        },
        summary: {
          es: "Aparecen ataúdes que tendremos que esquivar. Después, Belgardin desaparece y vuelve a caer en una ubicación. Cuando caiga, genera un pulso blanco que tendremos que saltar.",
          en: "Coffins appear and must be dodged. Belgardin then disappears and lands at a location. When he lands, he creates a white pulse that we must jump over."
        },
        instructions: [
          {
            es: "Esquiva los ataúdes que aparecen.",
            en: "Dodge the coffins that appear."
          },
          {
            es: "Cuando Belgardin desaparezca, presta atención a dónde vuelve a caer.",
            en: "When Belgardin disappears, pay attention to where he lands."
          },
          {
            es: "Cuando caiga, salta para esquivar el pulso blanco.",
            en: "When he lands, jump to dodge the white pulse."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 630,
        videoEnd: 639,
      },
      {
        id: "g1-pattern-side-slash",
        title: {
          es: "SIDE SLASH",
          en: "SIDE SLASH"
        },
        summary: {
          es: "Belgardin golpea hacia un lado, realiza un ataque similar al de Souleater y aparecen espadas.",
          en: "Belgardin strikes to one side, performs a Souleater-like attack, and swords appear."
        },
        instructions: [
          {
            es: "Identifica hacia qué lado golpea Belgardin.",
            en: "Identify which side Belgardin attacks."
          },
          {
            es: "Ten cuidado con el ataque posterior y con las espadas que aparecen.",
            en: "Watch out for the follow-up attack and the swords that appear."
          }
        ],
        tips: [
          {
            es: "Quédate en el otro lado del abanico para evitar el ataque.",
            en: "Stay on the opposite side of the fan-shaped attack to avoid it."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 640,
        videoEnd: 647,
      },
      {
        id: "g1-pattern-velganus-pizza",
        title: {
          es: "VELGANUS PIZZA",
          en: "VELGANUS PIZZA"
        },
        summary: {
          es: "Belgardin realiza un uppercut y aparece una mirilla sobre un jugador, indicando que tiene el aggro. Le lanzará cuatro pizzas de Velganos que deberá colocar fuera del grupo. Después, todos tendremos que colocarnos detrás de Belgardin.",
          en: "Belgardin performs an uppercut, and a targeting reticle appears above one player, indicating they have aggro. He will throw four Velganos-style pizza attacks at them, which they must place away from the group. Afterwards, everyone must move behind Belgardin."
        },
        instructions: [
          {
            es: "Cuando aparezca la mirilla, el jugador marcado debe alejarse del grupo y colocar las cuatro pizzas de Velganos fuera.",
            en: "When the targeting reticle appears, the marked player must move away from the group and place all four Velganos-style pizza attacks away from everyone."
          },
          {
            es: "El resto del grupo debe mantenerse alejado de las pizzas para evitar recibir daño.",
            en: "The rest of the group must stay away from the pizza attacks to avoid taking damage."
          },
          {
            es: "Cuando termine la secuencia, todo el grupo debe colocarse detrás de Belgardin.",
            en: "Once the sequence ends, the entire group must move behind Belgardin."
          }
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 647,
        videoEnd: 659,
      },
      {
        id: "g1-pattern-imprison-and-grab",
        title: {
          es: "IMPRISON & GRAB",
          en: "IMPRISON & GRAB"
        },
        summary: {
          es: "Belgardin realiza dos veces un patrón de pizzas que deja atrapados a los jugadores. Después, agarra a los jugadores que estén dentro y solicita un JUST GUARD cuando estemos en el aire. Si Belgardin se mueve antes de mostrar las pizzas, realizará el agarre desde fuera.",
          en: "Belgardin performs a pizza pattern twice that traps players caught inside. He then grabs players who are inside and requires a JUST GUARD while they are airborne. If Belgardin moves before showing the pizza patterns, he will perform the grab from outside."
        },
        instructions: [
          {
            es: "Esquiva las dos secuencias de pizzas para evitar quedar atrapado.",
            en: "Dodge both pizza sequences to avoid getting trapped."
          },
          {
            es: "Si Belgardin os agarra y os lanza por los aires, realiza el JUST GUARD cuando estén arriba.",
            en: "If Belgardin grabs you and throws you into the air, perform the JUST GUARD when they reach the top."
          },
          {
            es: "Si Belgardin se mueve antes de mostrar las pizzas, ten en cuenta que realizará el agarre desde fuera.",
            en: "If Belgardin moves before showing the pizza patterns, be aware that he will perform the grab from outside."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 659,
        videoEnd: 678,
      },
      {
        id: "g1-pattern-back-and-head",
        title: {
          es: "BACK & HEAD",
          en: "BACK & HEAD"
        },
        summary: {
          es: "Belgardin se gira hacia el jugador con aggro y absorbe a los jugadores que estén detrás de él. Después, absorbe a los que estén delante y realiza un ataque en forma de donut.",
          en: "Belgardin turns toward the player with aggro and pulls in players standing behind him. He then pulls in players in front of him and performs a donut-shaped attack."
        },
        instructions: [
          {
            es: "Cuando Belgardin se gire hacia el jugador con aggro, ten cuidado si estás detrás de él, ya que te absorberá.",
            en: "When Belgardin turns toward the player with aggro, be careful if you are behind him, as he will pull you in."
          },
          {
            es: "Después, presta atención a la parte frontal de Belgardin, ya que absorberá a los jugadores que estén delante.",
            en: "Next, watch Belgardin's front, as he will pull in players standing in front of him."
          },
          {
            es: "Prepárate para esquivar el ataque en forma de donut que realiza al final.",
            en: "Prepare to dodge the donut-shaped attack he performs at the end."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 679,
        videoEnd: 690,
      },
      {
        id: "g1-pattern-aeo-x5",
        title: {
          es: "AEO x5",
          en: "AEO x5"
        },
        summary: {
          es: "Belgardin puede realizar uno de estos tres patrones: DONUT, PIZZA o MARIPOSA GIRATORIA. La secuencia se repite hasta un total de 5 veces.",
          en: "Belgardin can perform one of three patterns: DONUT, PIZZA, or SPINNING BUTTERFLY. The sequence repeats up to a total of 5 times."
        },
        instructions: [
          {
            es: "Identifica qué patrón realiza Belgardin en cada repetición: DONUT, PIZZA o MARIPOSA GIRATORIA.",
            en: "Identify which pattern Belgardin performs in each repetition: DONUT, PIZZA, or SPINNING BUTTERFLY."
          },
          {
            es: "Prepárate para esquivar el patrón correspondiente y mantente atento durante las 5 repeticiones.",
            en: "Be ready to dodge the corresponding pattern and stay alert throughout all 5 repetitions."
          }
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 691,
        videoEnd: 703,
      },
      {
        id: "g1-pattern-guard-and-dps",
        title: {
          es: "GUARD & DPS",
          en: "GUARD & DPS",
        },
        summary: {
          es: "Belgardin baila y se teletransporta antes de envolverse, indicando que debes prepararte para un JUST GUARD. Después, aparece una zona roja que requiere hacer DPS a Belgardin para crear un safe spot.",
          en: "Belgardin dances and teleports before wrapping himself up, signaling that you must prepare for a JUST GUARD. Afterwards, a red zone appears, requiring you to DPS Belgardin to create a safe spot.",
        },
        instructions: [
          {
            es: "Espera a que Belgardin baile y se teletransporte.",
            en: "Wait for Belgardin to dance and teleport.",
          },
          {
            es: "Cuando se envuelva, prepárate para ejecutar el JUST GUARD.",
            en: "When he wraps himself up, prepare to perform the JUST GUARD.",
          },
          {
            es: "Después del JUST GUARD, aparecerá una zona roja.",
            en: "After the JUST GUARD, a red zone will appear.",
          },
          {
            es: "Haz DPS a Belgardin para crear un safe spot dentro de la zona roja.",
            en: "DPS Belgardin to create a safe spot inside the red zone.",
          },
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 704,
        videoEnd: 717,
      },
      {
        id: "g1-pattern-spacebar-and-counter",
        title: {
          es: "SPACE BAR & COUNTER",
          en: "SPACE BAR & COUNTER",
        },
        summary: {
          es: "Aparece humo morado alrededor de Belgardin. Cuando veas caer al fantasma, utiliza SPACE BAR. Después, será necesario realizar un COOP COUNTER entre tres personas.",
          en: "Purple smoke appears around Belgardin. When you see the ghost fall, use SPACE BAR. Afterwards, three players must perform a COOP COUNTER.",
        },
        instructions: [
          {
            es: "Observa el humo morado que aparece alrededor de Belgardin.",
            en: "Watch for the purple smoke that appears around Belgardin.",
          },
          {
            es: "Cuando veas caer al fantasma, utiliza SPACE BAR.",
            en: "When you see the ghost fall, use SPACE BAR.",
          },
          {
            es: "Después, tres personas deben realizar el COOP COUNTER.",
            en: "Afterwards, three players must perform the COOP COUNTER.",
          },
        ],
        tips: [
          {
            es: "Quienes fallen el SPACE BAR no podrán realizar el COUNTER.",
            en: "Players who fail the SPACE BAR will not be able to perform the COUNTER.",
          },
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 717,
        videoEnd: 725,
      },
      {
        id: "g1-pattern-spacebar-and-holding-guard",
        title: {
          es: "SPACE BAR & HOLDING GUARD",
          en: "SPACE BAR & HOLDING GUARD",
        },
        summary: {
          es: "La pantalla se vuelve borrosa y Belgardin carga una espada. Cuando vaya a golpear, utiliza SPACE BAR. Después, aparecerá una mirilla con un patrón amarillo que requiere un JUST GUARD en la dirección correcta.",
          en: "The screen becomes blurry and Belgardin charges a sword. When he is about to strike, use SPACE BAR. Afterwards, an aiming reticle and a yellow pattern appear, requiring a JUST GUARD in the correct direction.",
        },
        instructions: [
          {
            es: "Cuando la pantalla se vuelva borrosa y Belgardin cargue una espada, prepárate.",
            en: "When the screen becomes blurry and Belgardin charges a sword, get ready.",
          },
          {
            es: "Justo cuando vaya a golpear, utiliza SPACE BAR.",
            en: "Use SPACE BAR just as he is about to strike.",
          },
          {
            es: "Después, aparecerá una mirilla junto con un patrón amarillo.",
            en: "Afterwards, an aiming reticle and a yellow pattern will appear.",
          },
          {
            es: "Cuando el patrón llegue al final, mantén pulsado JUST GUARD hacia la dirección desde la que comenzó.",
            en: "When the pattern reaches the end, hold JUST GUARD in the direction where it started.",
          },
        ],
        tips: [
          {
            es: "Quien falle el SPACE BAR no verá el patrón amarillo. Haz ping a la dirección correcta para ayudar a esos jugadores.",
            en: "Players who fail SPACE BAR will not see the yellow pattern. Ping the correct direction to help them.",
          },
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 726,
        videoEnd: 750,
      },
      {
        id: "g1-pattern-boomerang",
        title: {
          es: "BOOMERANG",
          en: "BOOMERANG",
        },
        summary: {
          es: "Belgardin saca tres espadas y las unifica para lanzar tres boomerangs hacia cada lado. Después, se teletransporta hacia un jugador y realiza un ataque de pizza que explota en sentido horario.",
          en: "Belgardin draws three swords and merges them to launch three boomerangs in each direction. Afterwards, he teleports to a player and performs a pizza attack that explodes clockwise.",
        },
        instructions: [
          {
            es: "Cuando Belgardin saque tres espadas y las unifique, prepárate para los boomerangs.",
            en: "When Belgardin draws three swords and merges them, prepare for the boomerangs.",
          },
          {
            es: "Esquiva los tres boomerangs que lanza hacia cada lado.",
            en: "Dodge the three boomerangs he launches in each direction.",
          },
          {
            es: "Después, Belgardin se teletransportará hacia un jugador.",
            en: "Afterwards, Belgardin will teleport to a player.",
          },
          {
            es: "Prepárate para el ataque de pizza y esquiva siguiendo el sentido horario de la explosión.",
            en: "Prepare for the pizza attack and dodge according to the clockwise direction of the explosion.",
          },
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 751,
        videoEnd: 762,
      },
      {
        id: "g1-pattern-back-step-pizza",
        title: {
          es: "BACK STEP PIZZA",
          en: "BACK STEP PIZZA",
        },
        summary: {
          es: "Belgardin alza las manos y absorbe un aura lila antes de retroceder y ejecutar dos ataques de pizza. Finalmente, lanza espinas hacia el jugador con el aggro.",
          en: "Belgardin raises his hands and absorbs a purple aura before stepping backwards and performing two pizza attacks. Finally, he launches spikes at the player with aggro.",
        },
        instructions: [
          {
            es: "Cuando Belgardin alce las manos y absorba el aura lila, prepárate para el ataque.",
            en: "When Belgardin raises his hands and absorbs the purple aura, prepare for the attack.",
          },
          {
            es: "Esquiva los dos ataques de pizza que realiza después de retroceder.",
            en: "Dodge the two pizza attacks he performs after stepping backwards.",
          },
          {
            es: "Tras las pizzas, Belgardin lanzará espinas hacia el jugador con el aggro.",
            en: "After the pizza attacks, Belgardin will launch spikes at the player with aggro.",
          },
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 762,
        videoEnd: 774,
      },
      {
        id: "g1-pattern-teleport-grab",
        title: {
          es: "TELEPORT GRAB",
          en: "TELEPORT GRAB",
        },
        summary: {
          es: "Belgardin salta hacia delante y se teletransporta hacia un jugador para agarrarlo. Si no consigue agarrar a nadie, vuelve a teletransportarse y prepara un ataque ONE-SHOT que requiere un JUST GUARD y una reacción rápida.",
          en: "Belgardin jumps forward and teleports to a player to grab them. If he fails to grab anyone, he teleports again and prepares a ONE-SHOT attack that requires a JUST GUARD and a quick reaction.",
        },
        instructions: [
          {
            es: "Cuando Belgardin salte hacia delante y se teletransporte, prepárate para que intente agarrar a un jugador.",
            en: "When Belgardin jumps forward and teleports, prepare for his attempt to grab a player.",
          },
          {
            es: "Si consigue agarrar a alguien, el patrón continúa con esa acción.",
            en: "If he successfully grabs someone, the pattern continues with that action.",
          },
          {
            es: "Si no agarra a nadie, volverá a teletransportarse. Haz un JUST GUARD hacia Belgardin.",
            en: "If he fails to grab anyone, he will teleport again. Perform a JUST GUARD towards Belgardin.",
          },
          {
            es: "Inmediatamente después del JUST GUARD, muévete rápidamente a su espalda para evitar el ataque ONE-SHOT.",
            en: "Immediately after the JUST GUARD, quickly move behind him to avoid the ONE-SHOT attack.",
          },
        ],
        tips: [
          {
            es: "Después del JUST GUARD, no te quedes delante de Belgardin. Muévete rápidamente a su espalda para evitar el ONE-SHOT.",
            en: "After the JUST GUARD, do not stay in front of Belgardin. Quickly move behind him to avoid the ONE-SHOT.",
          },
        ],
        severity: "wipe",
        videoId: "wyY55AEN63E",
        videoStart: 775,
        videoEnd: 802,
      },
      {
        id: "x-attack",
        title: {
          es: "X",
          en: "X",
        },
        summary: {
          es: "Belgardin brilla por encima de su cabeza y saca una espada con la mano derecha. Golpea dos veces hacia delante, se teletransporta y termina con un ataque en forma de X también frontal.",
          en: "Belgardin glows above his head and draws a sword with his right hand. He strikes forward twice, teleports, and finishes with a frontal X-shaped attack.",
        },
        instructions: [
          {
            es: "Cuando Belgardin brille por encima de la cabeza y saque una espada con la mano derecha, prepárate para el patrón.",
            en: "When Belgardin glows above his head and draws a sword with his right hand, prepare for the pattern.",
          },
          {
            es: "Esquiva los dos golpes frontales.",
            en: "Dodge the two frontal strikes.",
          },
          {
            es: "Después de teletransportarse, prepárate para el ataque en forma de X.",
            en: "After he teleports, prepare for the X-shaped attack.",
          },
          {
            es: "Evita el ataque en X manteniéndote fuera de su frontal.",
            en: "Avoid the X-shaped attack by staying out of his frontal area.",
          },
        ],
        severity: "normal",
        videoId: "wyY55AEN63E",
        videoStart: 803,
        videoEnd: 810,
      },
      {
        id: "g1-pattern-spacebar-and-medusa",
        title: {
          es: "SPACE BAR & MEDUSA",
          en: "SPACE BAR & MEDUSA",
        },
        summary: {
          es: "Belgardin se mueve con un charco bajo sus pies y un halo a su espalda. Aléjate y utiliza SPACE BAR al ver el pulso blanco. Después, observa el tamaño del halo para saber hacia dónde mirar.",
          en: "Belgardin moves with a puddle below his feet and a halo behind his back. Move away and use SPACE BAR when you see the white pulse. Then, watch the halo's size to determine which direction to face.",
        },
        instructions: [
          {
            es: "Cuando Belgardin empiece a moverse con un charco bajo sus pies y un halo a su espalda, aléjate.",
            en: "When Belgardin starts moving with a puddle below his feet and a halo behind his back, move away.",
          },
          {
            es: "Utiliza SPACE BAR cuando veas el pulso blanco.",
            en: "Use SPACE BAR when you see the white pulse.",
          },
          {
            es: "Observa el halo que aparece a su espalda.",
            en: "Watch the halo behind his back.",
          },
          {
            es: "Si el halo se hace más pequeño, mira hacia Belgardin.",
            en: "If the halo gets smaller, look towards Belgardin.",
          },
          {
            es: "Si el halo se hace más grande, mira hacia fuera, alejándote de Belgardin.",
            en: "If the halo gets bigger, look outward, away from Belgardin.",
          },
        ],
        tips: [
          {
            es: "Fíjate en cómo cambia el tamaño del halo para saber hacia dónde mirar y evitar el patrón.",
            en: "Watch how the halo changes size to determine which direction to face and avoid the pattern.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 811,
        videoEnd: 828,
      },
      {
        id: "g1-pattern-back-step-coop-counter",
        title: {
          es: "Back step + COOP COUNTER",
          en: "Back Step + COOP COUNTER",
        },
        summary: {
          es: "Belgardin brillará con el aura azul de counter y se moverá dos veces hacia atrás.",
          en: "Belgardin will glow with the blue counter aura and move backwards twice.",
        },
        instructions: [
          {
            es: "Prepárate para hacer COOP COUNTER cuando Belgardin brille con el aura azul.",
            en: "Prepare to perform the COOP COUNTER when Belgardin glows with the blue aura.",
          },
          {
            es: "Belgardin se moverá dos veces hacia atrás. Es muy difícil reaccionar a tiempo, así que ten cuidado.",
            en: "Belgardin will move backwards twice. It is very difficult to react in time, so be careful.",
          },
          {
            es: "Si se falla el counter, Belgardin realizará un ataque de lluvia mientras se mueve.",
            en: "If the counter fails, Belgardin will perform a rain attack while moving.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 828,
        videoEnd: 839,
      },
    ],

    rumble: [
      {
        id: "g1-rumble-first-dps-check",
        title: {
          es: "Después de la primera barra de DPS Check",
          en: "After the first DPS Check bar",
        },
        summary: {
          es: "Tras completar la primera barra de DPS Check, Belgardin ejecuta una mecánica de JUST GUARD seguida de un COOP COUNTER de cuatro personas.",
          en: "After completing the first DPS check bar, Belgardin performs a JUST GUARD mechanic followed by a four-player COOP COUNTER.",
        },
        recognition: {
          es: "Aparece una mirilla que indica la mecánica de JUST GUARD.",
          en: "A targeting reticle appears, indicating the JUST GUARD mechanic.",
        },
        instructions: [
          {
            es: "Mira hacia Belgardin y mantén pulsado el botón de JUST GUARD durante la mecánica.",
            en: "Face Belgardin and hold the JUST GUARD button during the mechanic.",
          },
          {
            es: "Después, realiza el COOP COUNTER con los cuatro jugadores requeridos.",
            en: "Then perform the COOP COUNTER with all four required players.",
          },
        ],
        tips: [
          {
            es: "Si un jugador falla el JUST GUARD, no podrá realizar el COUNTER posterior.",
            en: "If a player fails the JUST GUARD, they will be unable to perform the subsequent COUNTER.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 482,
        videoEnd: 500,
      },

      {
        id: "g1-rumble-second-dps-check",
        title: {
          es: "Después de la segunda barra de DPS Check",
          en: "After the second DPS Check bar",
        },
        summary: {
          es: "Tras completar la segunda barra de DPS Check, Belgardin prepara un JUST GUARD indicado por un brillo amarillo.",
          en: "After completing the second DPS check bar, Belgardin prepares a JUST GUARD indicated by a yellow flash.",
        },
        recognition: {
          es: "Observa el brillo amarillo de Belgardin.",
          en: "Watch for Belgardin's yellow flash.",
        },
        instructions: [
          {
            es: "Cuando veas el brillo amarillo, espera 1 segundo.",
            en: "When you see the yellow flash, wait 1 second.",
          },
          {
            es: "Realiza JUST GUARD después de ese segundo.",
            en: "Perform JUST GUARD after that one-second delay.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 508,
        videoEnd: 516,
      },
    ],

    cheatsheet: {
      image: "/images/belgardin/gate-one/belgardin-gate1-belgardin.webp",
      alt: {
        es: "Cheatsheet de la puerta 1",
        en: "Gate 1 cheatsheet",
      },
    },
  },

  2: {
    number: 2,
    bossName: { es: "Phetus an Kragma", en: "Phetus an Kragma" },
    subtitle: { es: "Colosos de la Tempestad", en: "Colossi of the Tempest" },
    hpBarsTotal: 360,
    image: "/images/gate-2.webp",

    summary: {
      es: "Todo lo que necesitas saber para superar la puerta 2: mecánicas, patrones de ataque, consumibles y puntos críticos del combate.",
      en: "Everything you need to clear gate 2: mechanics, attack patterns, battle items, and critical moments of the fight.",
    },

    overviewInfo: {
      weakness: {
        title: {
          es: "DEBILIDAD ELEMENTAL",
          en: "ELEMENTAL WEAKNESS",
        },
        value: {
          es: "Luz",
          en: "Holy",
        },
        description: {
          es: "Lleva el set LoS (Light of Salvation).",
          en: "Bring the LoS (Light of Salvation) card set.",
        },
      },
      consumables: {
        title: {
          es: "CONSUMIBLES",
          en: "BATTLE ITEMS",
        },
        items: {
          es: [
            "Atropina / Poción de despertar",
            "Bombas oscuras",
            "Objeto de Serca / Belgardin",
          ],
          en: [
            "Atropine / Stimulant",
            "Dark Grenades",
            "Serca/Belgardin item",
          ],
        },
      },
    },

    sections: gate2Sections,

    mechanics: [
      {
        id: "g2-mechanic-dps-check-360-clones",
        hpBar: 360,
        title: {
          es: "DPS Check de los 4 clones",
          en: "4-Clone DPS Check",
        },
        summary: {
          es: "Aparecerán cuatro clones y el grupo se dividirá para superar sus respectivos DPS Checks. Después, tendrás que coordinar COUNTERS y JUST GUARDS para dirigir los ataques y las bolas hacia los clones correctos, mientras esquivas patrones de líneas.",
          en: "Four clones will appear, and the group must split up to complete their respective DPS checks. Afterwards, you must coordinate COUNTERS and JUST GUARDS to direct attacks and orbs towards the correct clones while dodging line patterns.",
        },
        instructions: [
          {
            es: "DPS Check — Aparecerán cuatro clones. La Party 1 se encargará de los clones de la izquierda y la Party 2 de los de la derecha. Cada grupo deberá superar el DPS Check de sus clones.",
            en: "DPS Check — Four clones will appear. Party 1 handles the clones on the left, while Party 2 handles those on the right. Each group must pass the DPS check for its clones.",
          },
          {
            es: "COUNTERS — Aparecerán dos clones, situados a la 1 y a las 7. Hacedles COUNTER para activar un ataque dirigido hacia la persona que lo haya realizado. Esa persona deberá orientar el ataque hacia los clones correspondientes.",
            en: "COUNTERS — Two clones will appear at 1 and 7 o'clock. COUNTER them to trigger an attack aimed at the player who performed the COUNTER. That player must direct the attack towards the corresponding clones.",
          },
          {
            es: "Orientación de los ataques — El jugador que haga el COUNTER al clon de la 1 deberá apuntar entre las 12 y el boss. El jugador que haga el COUNTER al clon de las 7 deberá apuntar entre las 3 y las 6.",
            en: "Attack direction — The player who COUNTERS the clone at 1 o'clock must aim between 12 o'clock and the boss. The player who COUNTERS the clone at 7 o'clock must aim between 3 and 6 o'clock.",
          },
          {
            es: "JUST GUARDS y bolas — Justo después de los COUNTERS aparecerán dos bolas grandes. Tendréis que realizar dos JUST GUARDS: el primero para detener una bola y hacer que os siga, y el segundo para hacerla explotar encima de un clon.",
            en: "JUST GUARDS and orbs — Immediately after the COUNTERS, two large orbs will appear. You must perform two JUST GUARDS: the first to stop an orb and make it follow you, and the second to make it explode on top of a clone.",
          },
          {
            es: "Segunda ronda — Se repetirá la mecánica de COUNTERS y JUST GUARDS, pero los clones estarán ahora situados a las 5 y a las 11.",
            en: "Second round — The COUNTER and JUST GUARD mechanics will repeat, but the clones will now be positioned at 5 and 11 o'clock.",
          },
          {
            es: "Durante toda la mecánica — Esquiva los patrones de líneas mientras completas los DPS Checks, COUNTERS y JUST GUARDS.",
            en: "Throughout the mechanic — Dodge the line patterns while completing the DPS checks, COUNTERS, and JUST GUARDS.",
          },
        ],
        severity: "wipe",
        videoId: "8tSIChVEYwg",
        videoStart: 32,
      },
      {
        id: "g2-mechanic-dps-check-320",
        hpBar: 320,
        title: {
          es: "DPS Check + DR Mobs",
          en: "DPS Check + Mobs DR",
        },
        summary: {
          es: "Phetus exige un STAGGER mientras el grupo esquiva una pizza. Después, cuatro jefes enlazados a Phetus reciben reducción de daño (DR) de sus propios mobs. Algunos jugadores quedarán enlazados a un jefe y deberán salir de la zona indicada a tiempo o quedarán stuneados durante 5 segundos.",
          en: "Phetus requires a STAGGER while the group dodges a pizza. Afterwards, four bosses linked to Phetus receive damage reduction (DR) from their own mobs. Some players will be linked to a boss and must leave the marked area in time or be stunned for 5 seconds.",
        },
        instructions: [
          {
            es: "Realiza el STAGGER a Phetus mientras esquivas la pizza.",
            en: "Stagger Phetus while dodging the pizza.",
          },
          {
            es: "Phetus estará enlazado a cuatro jefes, cada uno conectado a otros cuatro mobs que le proporcionan reducción de daño (DR). Elimina primero los mobs y después a los jefes para completar el DPS Check.",
            en: "Phetus will be linked to four bosses, each connected to four additional mobs that provide damage reduction (DR). Kill the mobs first, then the bosses, to complete the DPS check.",
          },
          {
            es: "Algunos jugadores tendrán un enlace con un jefe y deberán salir de la zona indicada antes de que termine el tiempo. Si no lo hacen, quedarán stuneados durante 5 segundos.",
            en: "Some players will be linked to a boss and must leave the marked area before time runs out. Otherwise, they will be stunned for 5 seconds.",
          },
          {
            es: "Estrategia: matad solo dos de los cuatro jefes para reducir las acumulaciones de DR y así completar el DPS Check sin perder tanto tiempo.",
            en: "Strategy: kill only two of the four bosses to reduce the DR stacks and complete the DPS check without wasting as much time.",
          },
        ],
        severity: "wipe",
        videoId: "8tSIChVEYwg",
        videoStart: 196,
      },
      {
        id: "g2-mechanic-red-zone-dps-check-280",
        hpBar: 280,
        title: {
          es: "RED ZONE DPS Check",
          en: "RED ZONE DPS Check",
        },
        summary: {
          es: "El objetivo es superar el DPS Check de Phetus para generar una zona segura frente a los láseres. Durante la mecánica, Phetus repetirá tres veces la secuencia de JUST GUARD seguida de COUNTER.",
          en: "The goal is to pass Phetus's DPS check to create a safe zone against the lasers. During the mechanic, Phetus will repeat the JUST GUARD followed by COUNTER sequence three times.",
        },
        instructions: [
          {
            es: "Phetus realizará un JUST GUARD y luego un COUNTER tres veces. Si haces el COUNTER se termina la mecánica y golpearán unos láseres.",
            en: "Phetus will perform a JUST GUARD and then a COUNTER three times. If you do the COUNTER, the mechanic will end and lasers will strike.",
          },
          {
            es: "Tendrás que hacer suficiente DPS a Phetus para conseguir una zona segura frente a los láseres.",
            en: "You will have to deal enough DPS to Phetus to obtain a safe zone against the lasers.",
          },
        ],
        tips: [
          {
            es: "Podéis saltaros esta mecánica utilizando el hiperdespertar del support junto con una gran cantidad de escudo. Usad el hiperdespertar justo al realizar el primer JUST GUARD. Esta es la mejor estrategia para conseguir dos rumbles.",
            en: "You can skip this mechanic by using the support's hyper awakening skill together with a large amount of shielding. Use the support's hyper awakening skill as soon as you perform the first JUST GUARD. This is the best strategy for getting two rumbles.",
          },
        ],
        severity: "wipe",
        videoId: "8tSIChVEYwg",
        videoStart: 352,
      },
      {
        id: "g2-mechanic-stagger-200",
        hpBar: 200,
        title: {
          es: "STAGGER",
          en: "STAGGER",
        },
        summary: {
          es: "La cámara se alejará y tendrás que hacer STAGGER a Phetus mientras esquivas tres patrones diferentes: GRAB, GREEN LINES y BEAM.",
          en: "The camera will zoom out, and you must STAGGER Phetus while dodging three different patterns: GRAB, GREEN LINES, and BEAM.",
        },
        instructions: [
          {
            es: "GRAB — Phetus hará brillar una de sus manos, a la izquierda o a la derecha. Ese será el lado en el que realizará el GRAB, así que esquívalo.",
            en: "GRAB — One of Phetus's hands will glow, either on the left or right. He will perform the GRAB on that side, so dodge it.",
          },
          {
            es: "GREEN LINES — Aparecerán líneas verdes en el centro de la pantalla. Esquiva las líneas mientras continúas haciendo STAGGER a Phetus.",
            en: "GREEN LINES — Green lines will appear in the center of the screen. Dodge them while continuing to STAGGER Phetus.",
          },
          {
            es: "BEAM — Aparecerán láseres desde el fondo de la plataforma. Esquiva los láseres mientras continúas con el STAGGER. Si te dan, reduce el STAGGER.",
            en: "BEAM — Lasers will emerge from the back of the platform. Dodge the beams while continuing to STAGGER Phetus. If you get hit, it reduces your STAGGER.",
          },
        ],
        severity: "wipe",
        videoId: "8tSIChVEYwg",
        videoStart: 557,
      },
      {
        id: "g2-mechanic-landing-stagger-100",
        hpBar: 100,
        title: {
          es: "LANDING STAGGER",
          en: "LANDING STAGGER",
        },
        summary: {
          es: "Phetus se teletransportará a un extremo de la plataforma y comenzará a generar charcos que tendrás que esquivar. Después aparecerá un charco grande que te permitirá elevarte en el aire para realizar el STAGGER.",
          en: "Phetus will teleport to one side of the platform and begin spawning puddles that you must dodge. Afterwards, a large puddle will appear, allowing you to launch yourself into the air and perform the STAGGER.",
        },
        instructions: [
          {
            es: "Esquiva los charcos que aparecen mientras Phetus permanece en un extremo de la plataforma.",
            en: "Dodge the puddles that appear while Phetus remains at one side of the platform.",
          },
          {
            es: "Cuando aparezca el charco grande, entra en él para elevarte en el aire y comenzar la secuencia del STAGGER.",
            en: "When the large puddle appears, enter it to launch yourself into the air and begin the STAGGER sequence.",
          },
          {
            es: "La secuencia funciona como el tirachinas de Kazeros. Cuando el primer círculo se vuelva rojo, pulsa y mantén el botón del ratón para cargar el lanzamiento.",
            en: "The sequence works like Kazeros's slingshot. When the first circle turns red, click and hold the mouse button to charge the launch.",
          },
          {
            es: "Después, apunta en la dirección contraria a Phetus y lánzate hacia él. Cuando el segundo círculo se vuelva rojo, realiza el lanzamiento para completar el STAGGER.",
            en: "Next, aim in the opposite direction from Phetus and launch yourself towards him. When the second circle turns red, release the launch to complete the STAGGER.",
          },
          {
            es: "Tendrás dos oportunidades para completar el STAGGER. Si no lo consigues dentro de esos dos intentos, será wipe.",
            en: "You have two attempts to complete the STAGGER. If you fail within those two attempts, it results in a wipe.",
          },
        ],
        severity: "wipe",
        videoId: "8tSIChVEYwg",
        videoStart: 616,
      },
    ],

    specialPatterns: [
      {
        id: "g2-special-pattern-three-grabs",
        title: {
          es: "3 GRABS",
          en: "3 GRABS",
        },
        summary: {
          es: "La cámara se alejará y Phetus intentará realizar tres agarres. Alternará entre dos variantes, identificables por el brillo que realiza antes de atacar.",
          en: "The camera will zoom out, and Phetus will attempt three grabs. He will alternate between two variants, identifiable by the glow before each attack.",
        },
        instructions: [
          {
            es: "GRAB lateral — Phetus hará brillar uno de sus lados para indicar dónde agarrará. Este ataque cubre una zona amplia, así que aléjate del lado señalado.",
            en: "Side GRAB — Phetus will glow on one side to indicate where he will grab. This attack covers a wide area, so move away from the indicated side.",
          },
          {
            es: "GRAB a ambos lados — Phetus hará brillar ambos lados antes de agarrar. Esta variante cubre una zona más pequeña.",
            en: "Both-sides GRAB — Phetus will glow on both sides before grabbing. This variant covers a smaller area.",
          },
          {
            es: "Cuidado con los bordes — Después del segundo agarre, los bordes de la plataforma se destruirán. No te quedes cerca de ellos.",
            en: "Watch the edges — After the second grab, the platform edges will be destroyed. Do not stay near them.",
          },
        ],
        tips: [
          {
            es: "Quédate en el frente o en la espalda para poder desplazarte rápidamente hacia un lado o alejarte según la variante del agarre.",
            en: "Stay in front or in back to quickly move to either side or retreat depending on the grab variant.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 469,
      },
      {
        id: "g2-special-pattern-cone-green-flames",
        title: {
          es: "CONO + LLAMAS VERDES",
          en: "CONE + GREEN FLAMES",
        },
        summary: {
          es: "La cámara se alejará y aparecerán llamas verdes por la plataforma que infligen mucho daño. Al mismo tiempo, Phetus apuntará con un cono a un jugador e intentará empujarlo fuera de la plataforma. Repetirá el ataque tres veces.",
          en: "The camera will zoom out, and green flames will appear across the platform, dealing heavy damage. At the same time, Phetus will target a player with a cone-shaped attack and attempt to knock them off the platform. He will repeat the attack three times.",
        },
        instructions: [
          {
            es: "Esquiva las llamas verdes que aparecen por la plataforma, ya que infligen mucho daño.",
            en: "Dodge the green flames that appear across the platform, as they deal heavy damage.",
          },
          {
            es: "Phetus apuntará con un cono a un jugador. El objetivo debe evitar que el ataque lo empuje fuera de la plataforma.",
            en: "Phetus will aim a cone-shaped attack at one player. The target must avoid being knocked off the platform.",
          },
          {
            es: "El ataque de cono se repetirá tres veces. Mantente atento a quién está siendo objetivo en cada ocasión.",
            en: "The cone attack will repeat three times. Keep track of who is being targeted each time.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 538,
      },
    ],

    patterns: [
      {
        id: "g2-pattern-grab-coop-counter",
        title: {
          es: "GRAB + COOP COUNTER",
          en: "GRAB + COOP COUNTER",
        },
        summary: {
          es: "Phetus clava dos tentáculos y se desplaza hacia atrás. Después, carga hacia delante intentando agarrar a los jugadores. Al terminar el agarre, pide un COOP COUNTER en la dirección desde la que comenzó el agarre.",
          en: "Phetus embeds two tentacles and moves backward. He then charges forward, attempting to grab players. After the grab ends, he requires a COOP COUNTER in the direction from which the grab started.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave los dos tentáculos y retroceda, prepárate para su siguiente ataque.",
            en: "When Phetus embeds both tentacles and moves backward, prepare for his next attack.",
          },
          {
            es: "Phetus cargará hacia delante intentando agarrarte. La zona segura para evitar el agarre es detrás de él.",
            en: "Phetus will charge forward and attempt to grab you. The safe spot to avoid the grab is behind him.",
          },
          {
            es: "Cuando termine el agarre, realiza el COOP COUNTER en la dirección desde la que comenzó el agarre.",
            en: "When the grab ends, perform the COOP COUNTER in the direction from which the grab started.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 739,
        videoEnd: 756,
      },
      {
        id: "g2-pattern-front-grab",
        title: {
          es: "FRONT GRAB",
          en: "FRONT GRAB",
        },
        summary: {
          es: "Phetus extiende un tentáculo hacia delante y otro hacia atrás, y gira para intentar agarrar a los jugadores. Si no consigue agarrar a nadie, pero recibe un golpe, intentará agarrar de nuevo al jugador que le golpeó. Si consigue agarrar a alguien, retrocederá y pedirá un JUST GUARD.",
          en: "Phetus extends one tentacle forward and another backward, then spins to grab players. If he fails to grab anyone but gets hit, he will attempt another grab targeting the player who hit him. If he successfully grabs someone, he will move backward and require a JUST GUARD.",
        },
        instructions: [
          {
            es: "Cuando Phetus extienda un tentáculo hacia delante y otro hacia atrás, prepárate para que gire e intente agarrarte.",
            en: "When Phetus extends one tentacle forward and another backward, prepare for him to spin and attempt a grab.",
          },
          {
            es: "Si no consigue agarrar a nadie, pero recibe un golpe, intentará agarrar de nuevo al jugador que le haya golpeado.",
            en: "If he fails to grab anyone but gets hit, he will attempt another grab targeting the player who hit him.",
          },
          {
            es: "Si consigue agarrar a alguien, se desplazará hacia atrás y pedirá un JUST GUARD.",
            en: "If he successfully grabs someone, he will move backward and require a JUST GUARD.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 757,
        videoEnd: 765,
      },
      {
        id: "g2-pattern-grab-and-walk",
        title: {
          es: "GRAB & WALK",
          en: "GRAB & WALK",
        },
        summary: {
          es: "Phetus golpea con sus tentáculos por la espalda e intenta agarrar a los jugadores cercanos. Si consigue agarrar a alguien, empieza a caminar y seguirá intentando agarrar a cualquiera que se interponga en el recorrido de sus tentáculos.",
          en: "Phetus strikes with his tentacles behind him and attempts to grab nearby players. If he successfully grabs someone, he starts walking and continues attempting to grab anyone who gets in the path of his tentacles.",
        },
        instructions: [
          {
            es: "Cuando Phetus golpee con sus tentáculos por la espalda, mantente alerta ante el intento de agarre cercano.",
            en: "When Phetus strikes with his tentacles behind him, watch out for the close-range grab attempt.",
          },
          {
            es: "Si consigue agarrar a alguien, empezará a caminar.",
            en: "If he successfully grabs someone, he will start walking.",
          },
          {
            es: "Mientras camina, evita ponerte en el recorrido de sus tentáculos, ya que seguirá intentando agarrarte.",
            en: "While he walks, avoid getting in the path of his tentacles, as he will keep attempting to grab you.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 765,
        videoEnd: 774,
      },
      {
        id: "g2-pattern-clockwise-grab",
        title: {
          es: "CLOCK-WISE GRAB",
          en: "CLOCK-WISE GRAB",
        },
        summary: {
          es: "Phetus se encoge sobre sus tentáculos y hace dos brilos, uno blanco y otro lila. Después, abre los tentáculos mostrando dos lilas y dos blancos. Tendrás que moverte una hora en sentido horario desde los tentáculos lilas y alejarte de ellos, ya que la zona cercana no es segura. Al terminar, pedirá un JUST GUARD.",
          en: "Phetus curls up over his tentacles and makes two glows, one white and one purple. He then spreads his tentacles, revealing two purple and two white ones. Move one clock position clockwise from the purple tentacles and keep your distance, as the nearby area is not a safe spot. Afterward, he will require a JUST GUARD.",
        },
        instructions: [
          {
            es: "Cuando Phetus se encoja sobre sus tentáculos y brille en blanco y lila, prepárate para identificar sus colores.",
            en: "When Phetus curls up over his tentacles and glows white and purple, prepare to identify their colors.",
          },
          {
            es: "Cuando abra los tentáculos, localiza los dos lilas. Muévete una hora en sentido horario desde su posición.",
            en: "When he spreads his tentacles, locate the two purple ones. Move one clock position clockwise from their position.",
          },
          {
            es: "Aléjate de los tentáculos lilas: la zona cercana no es un lugar seguro.",
            en: "Keep your distance from the purple tentacles: the nearby area is not safe.",
          },
          {
            es: "Después de esquivar el agarre, prepárate para realizar JUST GUARD.",
            en: "After avoiding the grab, prepare to perform JUST GUARD.",
          },
          {
            es: "Versión mejorada: después de la mecánica de las 100 barras, Phetus realizará el agarre dos veces. En la segunda, los tentáculos lilas intercambiarán su posición con los blancos. Después, pedirá JUST GUARD.",
            en: "Enhanced version: after the 100-bar mechanic, Phetus will perform the grab twice. On the second attempt, the purple tentacles will swap positions with the white ones. He will then require JUST GUARD.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 774,
        videoEnd: 797,
      },
      {
        id: "g2-pattern-purple-grab",
        title: {
          es: "PURPLE GRAB",
          en: "PURPLE GRAB",
        },
        summary: {
          es: "Phetus coloca dos tentáculos sobre tu cabeza, brillando en blanco, y extiende otros dos tentáculos en lila. Debes colocarte en la zona de los tentáculos blancos y entre los lilas para evitar el agarre. Si no consigue agarrar a nadie, golpeará dos veces hacia delante. Si agarra a alguien, lo lanzará.",
          en: "Phetus positions two tentacles above your head, glowing white, and extends two other tentacles glowing purple. You must position yourself at the white tentacles and between the purple ones to avoid the grab. If he fails to grab anyone, he will strike forward twice. If he grabs someone, he will throw them.",
        },
        instructions: [
          {
            es: "Identifica los dos tentáculos blancos colocados sobre tu cabeza y los dos tentáculos lilas extendidos.",
            en: "Identify the two white tentacles positioned above your head and the two extended purple tentacles.",
          },
          {
            es: "Colócate en la zona de los tentáculos blancos y entre los lilas. Evita acercarte a los tentáculos lilas, ya que agarra a su alrededor.",
            en: "Position yourself at the white tentacles and between the purple ones. Avoid getting close to the purple tentacles, as he grabs around them.",
          },
          {
            es: "Si Phetus no consigue agarrar a nadie, golpeará dos veces hacia delante.",
            en: "If Phetus fails to grab anyone, he will strike forward twice.",
          },
          {
            es: "Si consigue agarrar a alguien, lo lanzará.",
            en: "If he successfully grabs someone, he will throw them.",
          },
          {
            es: "Versión mejorada: después de la mecánica de las 100 barras, Phetus realizará el agarre dos veces. En el segundo intento, cambiará la posición de los tentáculos lilas.",
            en: "Enhanced version: after the 100-bar mechanic, Phetus will perform the grab twice. On the second attempt, the purple tentacles will change position.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 797,
        videoEnd: 820,
      },
      {
        id: "g2-pattern-holding-guard-coop-counter",
        title: {
          es: "HOLDING GUARD + COOP COUNTER",
          en: "HOLDING GUARD + COOP COUNTER",
        },
        summary: {
          es: "Aparece la mirilla sobre Phetus y tendrás que mantener pulsado JUST GUARD. Cuando termine, pedirá un COOP COUNTER.",
          en: "A targeting reticle appears over Phetus, and you must hold JUST GUARD. When it ends, he will require a COOP COUNTER.",
        },
        instructions: [
          {
            es: "Cuando aparezca la mirilla sobre Phetus, mantén pulsado JUST GUARD durante la mecánica.",
            en: "When the targeting reticle appears over Phetus, hold JUST GUARD throughout the mechanic.",
          },
          {
            es: "Cuando termine, preparaos para realizar el COOP COUNTER.",
            en: "When it ends, prepare to perform the COOP COUNTER.",
          },
        ],
        tips: [
          {
            es: "Si se realiza bien el COOP COUNTER, se reduce el STAGGER a Phetus.",
            en: "If performed correctly the COOP COUNTER, it reduces Phetus' STAGGER.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 821,
        videoEnd: 829,
      },
      {
        id: "g2-pattern-holding-guard-guard",
        title: {
          es: "HOLDING GUARD + GUARD",
          en: "HOLDING GUARD + GUARD",
        },
        summary: {
          es: "Phetus extiende los tentáculos desde atrás hacia delante y después retrocede mientras aparece la mirilla. Tendrás que mantener JUST GUARD y, al terminar, realizar otro JUST GUARD normal. Solo quienes hayan completado el HOLDING GUARD podrán realizar el segundo JUST GUARD.",
          en: "Phetus extends his tentacles from back to front, then moves backward as the targeting reticle appears. You must hold JUST GUARD and then perform another normal JUST GUARD. Only players who completed the HOLDING GUARD can perform the second JUST GUARD.",
        },
        instructions: [
          {
            es: "Cuando Phetus extienda los tentáculos desde atrás hacia delante y retroceda, prepárate para la mirilla.",
            en: "When Phetus extends his tentacles from back to front and moves backward, prepare for the targeting reticle.",
          },
          {
            es: "Mantén pulsado JUST GUARD durante la primera parte de la mecánica.",
            en: "Hold JUST GUARD during the first part of the mechanic.",
          },
          {
            es: "Al terminar, realiza otro JUST GUARD normal. Solo pueden hacerlo los jugadores que hayan completado el HOLDING GUARD.",
            en: "When it ends, perform another normal JUST GUARD. Only players who completed the HOLDING GUARD can perform it.",
          },
        ],
        tips: [
          {
            es: "Si se realiza bien, reduce el STAGGER a Phetus.",
            en: "If performed correctly, it reduces Phetus' STAGGER.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 829,
        videoEnd: 837,
      },
      {
        id: "g2-pattern-holding-guard-counter-green-safe-spot",
        title: {
          es: "HOLDING GUARD + COUNTER (GREEN SAFE SPOT)",
          en: "HOLDING GUARD + COUNTER (GREEN SAFE SPOT)",
        },
        summary: {
          es: "Phetus crea un torbellino verde sobre sí mismo y aparece una zona segura verde. Entra en ella y mantén JUST GUARD cuando Phetus vaya a golpearla. Si cuatro jugadores realizan el JUST GUARD perfectamente, Phetus pedirá un COUNTER.",
          en: "Phetus creates a green whirlwind above himself and a green safe spot appears. Move into it and hold JUST GUARD when Phetus is about to strike it. If four players perform JUST GUARD perfectly, Phetus will require a COUNTER.",
        },
        instructions: [
          {
            es: "Cuando Phetus genere el torbellino verde y aparezca la zona segura, muévete dentro de ella.",
            en: "When Phetus creates the green whirlwind and the safe spot appears, move into it.",
          },
          {
            es: "Mantén pulsado JUST GUARD cuando Phetus vaya a golpear la zona segura.",
            en: "Hold JUST GUARD when Phetus is about to strike the safe spot.",
          },
          {
            es: "Si cuatro jugadores realizan el JUST GUARD perfectamente, preparaos para hacerle COUNTER.",
            en: "If four players perform JUST GUARD perfectly, prepare to COUNTER him.",
          },
        ],
        tips: [
          {
            es: "Si se realiza bien el JUST GUARD, se reduce el STAGGER a Phetus.",
            en: "If performed correctly the JUST GUARD, it reduces Phetus' STAGGER.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 838,
        videoEnd: 852,
      },
      {
        id: "g2-pattern-holding-guard-two-man-counter",
        title: {
          es: "HOLDING GUARD + 2-MAN COUNTER",
          en: "HOLDING GUARD + 2-MAN COUNTER",
        },
        summary: {
          es: "Aparece la mirilla sobre Phetus y extiende los tentáculos para avanzar dos pasos. Después, pide un JUST GUARD mantenido. Si dos jugadores lo realizan correctamente, Phetus pedirá un 2-MAN COUNTER mientras gira. Si nadie lo realiza correctamente, golpeará en amplio alcance.",
          en: "A targeting reticle appears over Phetus, and he extends his tentacles to take two steps. He then requires a holding JUST GUARD. If two players perform it correctly, Phetus will require a 2-MAN COUNTER while he spins. If nobody performs the JUST GUARD correctly, he hits in wide range.",
        },
        instructions: [
          {
            es: "Cuando aparezca la mirilla, fíjate en cómo Phetus extiende los tentáculos y avanza dos pasos.",
            en: "When the targeting reticle appears, watch as Phetus extends his tentacles and takes two steps.",
          },
          {
            es: "Realiza el JUST GUARD mantenido cuando lo pida.",
            en: "Perform the holding JUST GUARD when prompted.",
          },
          {
            es: "Si entre uno y tres jugadores realizan correctamente el JUST GUARD, preparaos para hacer un 2-MAN COUNTER mientras Phetus gira.",
            en: "If one to three players perform JUST GUARD correctly, prepare to perform a 2-MAN COUNTER while Phetus spins.",
          },
          {
            es: "Si ningún jugador realiza correctamente el JUST GUARD, aléjate para evitar el golpe en amplio alcance.",
            en: "If no player performs the JUST GUARD correctly, move away to avoid the wide-range strike.",
          },
        ],
        tips: [
          {
            es: "Si se realiza bien el JUST GUARD mantenido, se reduce el STAGGER a Phetus.",
            en: "If performed correctly the holding JUST GUARD, it reduces Phetus' STAGGER.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 852,
        videoEnd: 863,
      },
      {
        id: "g2-pattern-coop-counter",
        title: {
          es: "COOP COUNTER",
          en: "COOP COUNTER",
        },
        summary: {
          es: "Phetus invierte la posición de los tentáculos para golpear en la espalda y después se desplaza hacia atrás. A continuación, pide un COOP COUNTER y luego otro COUNTER.",
          en: "Phetus reverses his tentacles to strike in the back, then moves backward. He then requires a COOP COUNTER followed by another COUNTER.",
        },
        instructions: [
          {
            es: "Cuando Phetus invierta los tentáculos, ten cuidado con los golpes en la espalda.",
            en: "When Phetus reverses his tentacles, watch out for the strikes in the back.",
          },
          {
            es: "Cuando se desplace hacia atrás, preparaos para realizar el COOP COUNTER.",
            en: "When he moves backward, prepare to perform the COOP COUNTER.",
          },
          {
            es: "Después del COOP COUNTER, realiza otro COUNTER.",
            en: "After the COOP COUNTER, perform another COUNTER.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 864,
        videoEnd: 873,
      },
      {
        id: "g2-pattern-puddles-guard",
        title: {
          es: "PUDDLES & GUARD",
          en: "PUDDLES & GUARD",
        },
        summary: {
          es: "Phetus coloca los tentáculos formando una mariposa y aparecen charcos. Tendrás que hacer JUST GUARD a la bola que sostiene delante. Después, se desplazará mientras aparecen más charcos y pedirá otro JUST GUARD cuando vaya a golpear la bola, aproximadamente 1,5 segundos después del brillo. En la versión mejorada, tras la mecánica de las 100 barras, el orden de los JUST GUARDS se invierte.",
          en: "Phetus positions his tentacles in a butterfly shape, and puddles appear. You must perform JUST GUARD on the orb he holds in front of him. Then, he moves while more puddles appear and requires another JUST GUARD when he is about to strike the orb, approximately 1.5 seconds after the flash. In the enhanced version, after the 100-bar mechanic, the order of the JUST GUARDS is reversed.",
        },
        instructions: [
          {
            es: "Cuando Phetus coloque los tentáculos formando una mariposa, esquiva los charcos que aparezcan.",
            en: "When Phetus positions his tentacles in a butterfly shape, dodge the puddles that appear.",
          },
          {
            es: "Realiza JUST GUARD a la bola que sostiene delante.",
            en: "Perform JUST GUARD on the orb he holds in front of him.",
          },
          {
            es: "Después, Phetus se desplazará mientras aparecen más charcos. Cuando brille, espera aproximadamente 1,5 segundos y realiza el siguiente JUST GUARD justo cuando vaya a golpearla.",
            en: "Phetus will then move while more puddles appear. When it flashes, wait approximately 1.5 seconds and perform the next JUST GUARD just as he is about to strike it.",
          },
          {
            es: "Versión mejorada: después de la mecánica de las 100 barras, el orden de los JUST GUARDS se invierte. Primero tendrás que hacer el JUST GUARD lento y después el rápido.",
            en: "Enhanced version: after the 100-bar mechanic, the order of the JUST GUARDS is reversed. You must perform the slow JUST GUARD first, followed by the fast one.",
          },
        ],
        tips: [
          {
            es: "Cuando este mejorado, ten cuidado con los charcos que pueden stunearte.",
            en: "When it's enhanced, watch out for puddles that can stun you.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 874,
        videoEnd: 897,
      },
      {
        id: "g2-pattern-hole",
        title: {
          es: "HOLE",
          en: "HOLE",
        },
        summary: {
          es: "Phetus encoge los tentáculos y lanza cuatro bolas en cada dirección. Mira hacia una de ellas y golpea a ambos lados, pudiendo empujarte. Después, recoge esa bola y golpea el suelo, creando un agujero por el que puedes caer y morir.",
          en: "Phetus retracts his tentacles and launches four orbs in each direction. He looks toward one of them and strikes on both sides, potentially knocking you back. Then, he picks up that orb and slams it into the ground, creating a hole you can fall into and die.",
        },
        instructions: [
          {
            es: "Cuando Phetus encoja los tentáculos y lance las bolas, prepárate para los golpes laterales.",
            en: "When Phetus retracts his tentacles and launches the orbs, prepare for the side strikes.",
          },
          {
            es: "Fíjate en la bola hacia la que mira Phetus. Golpeará a ambos lados y puede empujarte, así que evita los ataques.",
            en: "Watch which orb Phetus looks toward. He will strike on both sides and can knock you back, so avoid the attacks.",
          },
          {
            es: "Después, Phetus recogerá esa bola y golpeará el suelo, creando un agujero. Aléjate del agujero para evitar caer y morir.",
            en: "Phetus will then pick up that orb and slam it into the ground, creating a hole. Stay away from the hole to avoid falling in and dying.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 898,
        videoEnd: 910,
      },
      {
        id: "g2-pattern-bulldoze",
        title: {
          es: "BULLDOZE",
          en: "BULLDOZE",
        },
        summary: {
          es: "Phetus clava cuatro tentáculos en el suelo y carga dos veces, empujando a los jugadores a su paso. Después, golpea los laterales. En la versión mejorada, tras la mecánica de las 100 barras, carga tres veces, aparecen charcos verdes que te levantan y termina con un ataque en abanico cuya única zona segura es la espalda.",
          en: "Phetus plants four tentacles into the ground and charges twice, pushing players in his path. He then strikes the sides. In the enhanced version, after the 100-bar mechanic, he charges three times, green puddles appear that launch you into the air, and he finishes with a fan-shaped attack whose only safe spot is behind him.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave los cuatro tentáculos en el suelo, prepárate para sus dos cargas.",
            en: "When Phetus plants all four tentacles into the ground, prepare for his two charges.",
          },
          {
            es: "Evita las cargas, ya que pueden empujarte. Después, ten cuidado con los golpes laterales.",
            en: "Avoid the charges, as they can knock you back. Then, watch out for the side strikes.",
          },
          {
            es: "Versión mejorada: después de la mecánica de las 100 barras, Phetus cargará tres veces.",
            en: "Enhanced version: after the 100-bar mechanic, Phetus will charge three times.",
          },
          {
            es: "Durante la versión mejorada, esquiva los charcos verdes que te levantan.",
            en: "During the enhanced version, dodge the green puddles that launch you into the air.",
          },
          {
            es: "Al terminar, Phetus golpeará en abanico. La espalda es la única zona segura.",
            en: "At the end, Phetus will perform a fan-shaped attack. Behind him is the only safe spot.",
          },
        ],
        tips: [
          {
            es: "Cuando se mejora solo es la espalda zona segura, en su forma normal también lo es. Acostumbrate a ir a la espalda siempre en este ataque.",
            en: "",
          }
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 911,
        videoEnd: 931,
      },
      {
        id: "g2-pattern-holes-guard",
        title: {
          es: "HOLES + GUARD",
          en: "HOLES + GUARD",
        },
        summary: {
          es: "Phetus encoge los tentáculos y brilla de color blanco. Después, provoca una lluvia de charcos que genera varios agujeros en el suelo y pide realizar dos JUST GUARDS consecutivos.",
          en: "Phetus retracts his tentacles and glows white. He then unleashes a rain of puddles that creates several holes in the ground and requires two consecutive JUST GUARDS.",
        },
        instructions: [
          {
            es: "Cuando Phetus encoja los tentáculos y brille de color blanco, prepárate para la lluvia de charcos.",
            en: "When Phetus retracts his tentacles and glows white, prepare for the rain of puddles.",
          },
          {
            es: "Esquiva los charcos y ten cuidado con los agujeros que aparecen en el suelo para evitar caer en ellos.",
            en: "Dodge the puddles and watch out for the holes that appear in the ground to avoid falling into them.",
          },
          {
            es: "Después, realiza los dos JUST GUARDS consecutivos que pide Phetus.",
            en: "Then, perform the two consecutive JUST GUARDS required by Phetus.",
          },
        ],
        tips: [
          {
            es: "Ponte donde no hayan agujeros, si fallas el JUST GUARD podrias caerte de la plataforma o por los agujeros.",
            en: "Position yourself away from any holes, if you miss the JUST GUARD, you could fall off the platform or into one of the holes.",
          }
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 932,
        videoEnd: 945,
      },
      {
        id: "g2-pattern-back-tumble",
        title: {
          es: "BACK TUMBLE",
          en: "BACK TUMBLE",
        },
        summary: {
          es: "Phetus clava dos tentáculos y se desplaza hacia atrás dos veces, golpeando en círculo y empujando a los jugadores que reciben el impacto. Después, golpea el suelo y crea una zona segura cerca de él.",
          en: "Phetus plants two tentacles and moves backward twice, performing circular attacks that knock any players hit. He then slams the ground, creating a safe zone close to him.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave los dos tentáculos, prepárate para sus dos desplazamientos hacia atrás.",
            en: "When Phetus plants both tentacles, prepare for his two backward movements.",
          },
          {
            es: "Esquiva los golpes circulares durante ambos desplazamientos para evitar que te empujen.",
            en: "Dodge the circular attacks during both movements to avoid being knocked.",
          },
          {
            es: "Después del segundo desplazamiento, Phetus golpeará el suelo. Acércate a él para colocarte en la zona segura.",
            en: "After the second movement, Phetus will slam the ground. Move close to him to reach the safe zone.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 946,
        videoEnd: 954,
      },
      {
        id: "g2-pattern-squid",
        title: {
          es: "SQUID",
          en: "SQUID",
        },
        summary: {
          es: "Phetus clava dos tentáculos cerca de él y golpea hacia delante dos veces. Cada golpe genera una onda que se desplaza hacia ambos lados y puede empujarte. En la versión mejorada, después de la mecánica de las 100 barras, golpea tres veces.",
          en: "Phetus plants two tentacles near himself and strikes forward twice. Each strike generates a wave that travels to both sides and can knock you back. In the enhanced version, after the 100-bar mechanic, he strikes three times.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave los dos tentáculos cerca de él, prepárate para los golpes frontales.",
            en: "When Phetus plants both tentacles near himself, prepare for the forward strikes.",
          },
          {
            es: "Esquiva las ondas laterales que genera cada golpe para evitar que te empujen.",
            en: "Dodge the side waves generated by each strike to avoid being knocked back.",
          },
          {
            es: "Versión mejorada: después de la mecánica de las 100 barras, Phetus golpeará tres veces en lugar de dos.",
            en: "Enhanced version: after the 100-bar mechanic, Phetus will strike three times instead of twice.",
          },
        ],
        tips: [
          {
            es: "Quédate detrás de Phetus para evitar los ataques frontales.",
            en: "Stay behind Phetus to avoid the forward attacks.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 955,
        videoEnd: 973,
      },
      {
        id: "g2-pattern-teleport",
        title: {
          es: "TELEPORT",
          en: "TELEPORT",
        },
        summary: {
          es: "Phetus clava cuatro tentáculos y brilla de color verde, atrayendo olas verdes desde una dirección. Después, se teletransporta y lanza las olas en esa misma dirección, empujando a los jugadores que reciban el impacto.",
          en: "Phetus plants four tentacles and glows green, attracting green waves from one direction. He then teleports and launches the waves in that same direction, knocking back any players hit.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave los cuatro tentáculos y brille de color verde, fíjate en la dirección desde la que llegan las olas verdes.",
            en: "When Phetus plants all four tentacles and glows green, watch the direction from which the green waves arrive.",
          },
          {
            es: "Phetus se teletransportará y lanzará las olas en la misma dirección.",
            en: "Phetus will teleport and launch the waves in the same direction.",
          },
          {
            es: "Evita las olas para que no te empujen.",
            en: "Avoid the waves to prevent being knocked back.",
          },
        ],
        severity: "wipe",
        videoId: "8tSIChVEYwg",
        videoStart: 973,
        videoEnd: 989,
      },
      {
        id: "g2-pattern-jump-charge",
        title: {
          es: "JUMP CHARGE",
          en: "JUMP CHARGE",
        },
        summary: {
          es: "Phetus clava dos tentáculos y se levanta sobre ellos. Después, salta y golpea al objetivo, empujándolo. Tras el golpe, muévete hacia el frente o colócate muy cerca de su espalda.",
          en: "Phetus plants two tentacles and raises himself on them. He then jumps and slams down on his aggro, knocking them. After the slam, move to his front or position yourself very close to his back.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave los dos tentáculos y se levante sobre ellos, prepárate para el salto.",
            en: "When Phetus plants both tentacles and raises himself on them, prepare for the jump.",
          },
          {
            es: "Esquiva el salto y el golpe sobre el objetivo, ya que puede empujarte.",
            en: "Dodge the jump and the slam on the aggro, as it can knock you.",
          },
          {
            es: "Después del golpe, muévete hacia el frente de Phetus o colócate muy cerca de su espalda.",
            en: "After the slam, move to Phetus's front or position yourself very close to his back.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 989,
        videoEnd: 997,
      },
      {
        id: "g2-pattern-portal-stagger",
        title: {
          es: "PORTAL STAGGER",
          en: "PORTAL STAGGER",
        },
        summary: {
          es: "Phetus envuelve sus tentáculos y aparecen portales. Tendrás que hacer STAGGER hasta superar el 70% y después moverte a los portales negros. Cuando aparezca el efecto verde, termina el STAGGER. Si te alcanza el rayo de los portales verdes, quedarás SILENCIADO.",
          en: "Phetus wraps his tentacles around himself and portals appear. You must build up STAGGER past 70%, then move to the black portals. Once the green effect appears, finish the STAGGER. If the beam from the green portals hits you, you will be SILENT.",
        },
        instructions: [
          {
            es: "Cuando Phetus envuelva sus tentáculos y aparezcan los portales, empieza a hacer STAGGER.",
            en: "When Phetus wraps his tentacles and the portals appear, start building STAGGER.",
          },
          {
            es: "Supera el 70% del STAGGER y muévete hacia los portales negros.",
            en: "Build up more than 70% STAGGER, then move to the black portals.",
          },
          {
            es: "Espera a que aparezca el efecto verde antes de terminar el STAGGER.",
            en: "Wait for the green effect to appear before finishing the STAGGER.",
          },
          {
            es: "Evita los rayos de los portales verdes, ya que puedes quedarte SILENCIADO.",
            en: "Avoid the beams from the green portals, as they can SILENT you.",
          },
        ],
        tips: [
          {
            es: "No completes el STAGGER demasiado rápido o Phetus nos hará mucho daño.",
            en: "Do not complete the STAGGER too quickly, or Phetus will deal heavy damage.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 998,
        videoEnd: 1009,
      },
      {
        id: "g2-pattern-crab",
        title: {
          es: "CRAB",
          en: "CRAB",
        },
        summary: {
          es: "Phetus clava un tentáculo para desplazarse lateralmente y golpea hacia delante, empujando a los jugadores alcanzados. Repite el ataque dos veces.",
          en: "Phetus plants a tentacle to move and strikes forward, knocking back any players hit. He repeats the attack twice.",
        },
        instructions: [
          {
            es: "Cuando Phetus clave un tentáculo para desplazarse laterlamente, prepárate para el golpe frontal.",
            en: "When Phetus plants a tentacle to move, prepare for the forward strike.",
          },
          {
            es: "Esquiva el golpe frontal para evitar que te empuje.",
            en: "Dodge the forward strike to avoid being knocked back.",
          },
          {
            es: "Ten en cuenta que repetirá el ataque dos veces.",
            en: "Keep in mind that he will repeat the attack twice.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 1009,
        videoEnd: 1018,
      },
      {
        id: "g2-pattern-puddles",
        title: {
          es: "PUDDLES",
          en: "PUDDLES",
        },
        summary: {
          es: "Phetus levanta los tentáculos y forma una bola. Después, lanza charcos dos veces que te levantan por el aire y golpea hacia el frente y hacia atrás, empujando a los jugadores alcanzados.",
          en: "Phetus raises his tentacles and creates an orb. He then throws puddles twice that launch you into the air, followed by strikes to the front and back that knock any players hit.",
        },
        instructions: [
          {
            es: "Cuando Phetus levante los tentáculos y forme una bola, prepárate para esquivar los charcos.",
            en: "When Phetus raises his tentacles and forms a ball, prepare to dodge the puddles.",
          },
          {
            es: "Esquiva las dos tandas de charcos, ya que pueden levantarte por el aire.",
            en: "Dodge both waves of puddles, as they can launch you into the air.",
          },
          {
            es: "Después, ten cuidado con los golpes hacia el frente y hacia atrás, que pueden empujarte.",
            en: "Afterward, watch out for the strikes to the front and back, as they can knock you.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 1019,
        videoEnd: 1029,
      },
      {
        id: "g2-pattern-wall",
        title: {
          es: "WALL",
          en: "WALL",
        },
        summary: {
          es: "Phetus encoge dos tentáculos de su espalda, que brillan de color verde. Después, crea un muro que te lanza y te arrastra. A continuación, golpea hacia delante con un ataque en forma de cono y después golpea hacia atrás con otro ataque en forma de cono. Importante: si te golpea el muro, recibirás mucho daño.",
          en: "Phetus retracts two tentacles on his back, which glow green. He then creates a wall that launches and drags you. Next, he strikes forward with a cone-shaped attack, followed by another cone-shaped attack toward his back. Important: if the wall hits you, you will take heavy damage.",
        },
        instructions: [
          {
            es: "Cuando Phetus encoja los dos tentáculos de su espalda y brillen en verde, prepárate para el muro.",
            en: "When Phetus retracts the two tentacles on his back and they glow green, prepare for the wall.",
          },
          {
            es: "Evita el muro, ya que puede lanzarte y arrastrarte, además de infligir mucho daño si te golpea.",
            en: "Avoid the wall, as it can launch and drag you, and it deals heavy damage if it hits you.",
          },
          {
            es: "Después del muro, esquiva el ataque frontal en forma de cono, que también puede empujarte.",
            en: "After the wall, dodge the frontal cone-shaped attack, which can also knock you.",
          },
          {
            es: "A continuación, ten cuidado con el segundo ataque en forma de cono, que golpea hacia la espalda de Phetus.",
            en: "Next, watch out for the second cone-shaped attack, which strikes toward Phetus's back.",
          },
        ],
        tips: [
          {
            es: "Los golpes en cono no pueden alcanzar al muro o Phetus nos hará mucho daño.",
            en: "The cone-shaped attacks must not hit the wall, or Phetus will deal heavy damage.",
          }
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 1030,
        videoEnd: 1043,
      },

      {
        id: "g2-pattern-stone-henge",
        title: {
          es: "STONE HENGE",
          en: "STONE HENGE",
        },
        summary: {
          es: "Phetus hace brillar dos tentáculos por encima de su cabeza y avanza dos veces, creando donuts que te levantan. Después, dispara láseres hacia los lados que empujan. Cada vez que avanza, crea una piedra. Los rayos no deben tocar las piedras, ya que explotarán e infligirán mucho daño.",
          en: "Phetus makes two tentacles above his head glow and moves forward twice, creating donuts that launch you into the air. He then fires lasers to the sides that knock you. Each time he moves forward, he creates a stone. The lasers must not hit the stones, as they will explode and deal heavy damage.",
        },
        instructions: [
          {
            es: "Cuando Phetus haga brillar dos tentáculos por encima de su cabeza, prepárate para esquivar los donuts que crea al avanzar dos veces.",
            en: "When Phetus makes two tentacles above his head glow, prepare to dodge the donuts he creates as he moves forward twice.",
          },
          {
            es: "Cada vez que avance, aparecerá una piedra. Evita que los láseres posteriores impacten contra las piedras, ya que explotarán e infligirán mucho daño.",
            en: "Each time Phetus moves forward, a stone will appear. Make sure the subsequent lasers do not hit the stones, as they will explode and deal heavy damage.",
          },
          {
            es: "Cuando termine de avanzar, dirígete a una de las piedras y colócate de forma que los láseres pasen por el espacio entre ambas piedras.",
            en: "Once Phetus finishes moving forward, move toward one of the stones and position yourself so the lasers pass through the space between the two stones.",
          },
          {
            es: "Ten cuidado con los láseres laterales, ya que pueden empujarte.",
            en: "Watch out for the side lasers, as they can knock you.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 1044,
        videoEnd: 1061,
      },
      {
        id: "g2-pattern-front-back",
        title: {
          es: "FRONT & BACK",
          en: "FRONT & BACK",
        },
        summary: {
          es: "Phetus golpea dos veces hacia delante, empujándote, y después ataca tanto por delante como por detrás.",
          en: "Phetus strikes forward twice, knocking you, and then attacks both in front of and behind him.",
        },
        instructions: [
          {
            es: "Quédate cerca de Phetus para poder reaccionar a los ataques.",
            en: "Stay close to Phetus so you can react to the attacks.",
          },
          {
            es: "Esquiva los dos golpes frontales iniciales, ya que pueden empujarte.",
            en: "Dodge the two initial frontal strikes, as they can knock you.",
          },
          {
            es: "Después, ten cuidado con los ataques que golpean tanto delante como detrás de Phetus.",
            en: "Afterward, watch out for the attacks that hit both in front of and behind Phetus.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 1062,
        videoEnd: 1069,
      },

      {
        id: "g2-pattern-swipe",
        title: {
          es: "SWIPE",
          en: "SWIPE",
        },
        summary: {
          es: "Phetus golpea dos veces hacia delante, empujándote. Después, golpea en un círculo exterior y, por último, vuelve a atacar hacia delante.",
          en: "Phetus strikes forward twice, knocking you. He then attacks in an outer circle and finally slam forward again.",
        },
        instructions: [
          {
            es: "Quédate cerca de Phetus para evitar el ataque circular exterior.",
            en: "Stay close to Phetus to avoid the outer circular attack.",
          },
          {
            es: "Esquiva los dos golpes frontales iniciales, ya que pueden empujarte.",
            en: "Dodge the two initial frontal strikes, as they can knock you.",
          },
          {
            es: "Después del ataque circular exterior, prepárate para esquivar el último golpe frontal.",
            en: "After the outer circular attack, prepare to dodge the final frontal slam.",
          },
        ],
        severity: "normal",
        videoId: "8tSIChVEYwg",
        videoStart: 1070,
        videoEnd: 1076,
      },
    ],

    rumble: [
      {
        id: "g2-rumble-just-guard-left-right",
        title: {
          es: "JUST GUARD IZQUIERDA/DERECHA",
          en: "JUST GUARD LEFT/RIGHT",
        },
        summary: {
          es: "Al completar cada DPS Check, Phetus clavará uno de sus tentáculos hacia un lado de la plataforma. Tendrás que moverte hacia ese lado y realizar JUST GUARD cuando llegue el momento.",
          en: "After completing each DPS Check, Phetus will slam one of his tentacles toward one side of the platform. You must move to that side and perform JUST GUARD at the right moment.",
        },
        instructions: [
          {
            es: "Cuando completes el DPS Check, fíjate en qué lado clava Phetus el tentáculo y muévete hacia ese lado.",
            en: "After completing the DPS Check, watch which side Phetus slams his tentacle toward and move to that side.",
          },
          {
            es: "Realiza JUST GUARD cuando Phetus llegue.",
            en: "Perform JUST GUARD when Phetus arrives.",
          },
        ],
        tips: [
          {
            es: "Quédate un poco antes del tentáculo clavado para realizar el JUST GUARD.",
            en: "Stand slightly before the embedded tentacle to perform JUST GUARD.",
          },
        ],
        severity: "important",
        videoId: "8tSIChVEYwg",
        videoStart: 710,
      },
    ],

    cheatsheet: {
      image: "/images/belgardin/gate-two/belgardin-gate2-phetus-an-kragma.webp",
      alt: {
        es: "Cheatsheet de la puerta 2",
        en: "Gate 2 cheatsheet",
      },
    },
  },
};
