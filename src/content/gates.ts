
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
};

export type GateSection = {
  id: "overview" | "mechanics" | "patterns" | "rumble" | "cheatsheet";
  title: LocalizedText;
  description: LocalizedText;
};

export type GateContent = {
  number: 1 | 2;
  image: string;
  summary: LocalizedText;
  sections: GateSection[];
  mechanics: GuideEntryData[];
  patterns: GuideEntryData[];
  rumble: GuideEntryData[];
  cheatsheet: {
    image: string | null;
    alt: LocalizedText;
  };
};

const sections: GateSection[] = [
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
    title: { es: "Patrones de ataques", en: "Patterns" },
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
    image: "/images/boss-original.webp",

    summary: {
      es: "Ejemplo de documentación para la primera puerta.",
      en: "Example documentation for the first gate.",
    },

    sections,

    mechanics: [
      {
        id: "g1-mechanic-270-coffins",
        title: {
          es: "Mecánica 270 — Ataúdes",
          en: "270 Mechanic — Coffins",
        },
        summary: {
          es: "Esta mecánica se repite cada 5 minutos y se mejora después de la primera vez. El grupo deberá coordinarse para realizar stagger a los ataúdes y utilizar las líneas para dirigir los fantasmas.",
          en: "This mechanic repeats every 5 minutes and enhances after its first time. The group must coordinate to stagger the coffins and use the beams to direct the ghosts.",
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
            es: "¡Importante! Si los fantasmas llegan hasta Belgardin, explotarán y causarán mucho daño. Evita que lo alcancen.",
            en: "Important! If the ghosts reach Belgardin, they will explode and deal heavy damage. Prevent them from reaching the boss.",
          },
        ],
        severity: "important",
        videoId: "wyY55AEN63E",
        videoStart: 37,
      },


      {
        id: "g1-mechanic-240-coffin-counter-guard",
        title: {
          es: "Mecánica 240 — Counter / Guard a los ataúdes",
          en: "240 Mechanic — Counter / Guard the Coffins",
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
            es: "Tras la cinemática, presta atención a los charcos que aparecen y prepárate para realizar Guard al jefe.",
            en: "After the cinematic, watch for the appearing puddles and prepare to Guard the boss.",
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
        id: "g1-mechanic-190-dps-check",
        title: {
          es: "Mecánica 190 — DPS Check",
          en: "190 Mechanic — DPS Check",
        },
        summary: {
          es: "Al llegar a las 190 barras de vida, la arena queda rodeada de ataúdes y comienza un DPS check. Los patrones aleatorios siguen un orden fijo dentro de las categorías A, B y C.",
          en: "At 190 HP bars, the arena becomes surrounded by coffins and a DPS check begins. Random patterns follow a fixed order within categories A, B and C.",
        },
        recognition: {
          es: "La mecánica se activa al llegar a las 190 barras. Los ataques se agrupan en tres categorías: A, B y C.",
          en: "The mechanic starts at 190 HP bars. Attacks are grouped into three categories: A, B and C.",
        },
        //image: "/images/belgardin/gate-one/patterns-dps-check-190.webp",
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
            es: "Categoría C — Esquiva las líneas cruzadas y el deslizamiento que recorre todo un lado. Para evitar el deslizamiento, permanece en la dirección hacia la que mira el cuerpo del jefe.",
            en: "Category C — Dodge the crossing lines and the slide that travels along an entire side. To avoid the slide, stay in the direction the boss's body is facing.",
          },
        ],
        tips: [
          {
            es: "Importante: cada golpe recibido aplica una desventaja de un 10 % de poder de ataque. Al llegar a 7 acumulaciones, el personaje queda inmovilizado.",
            en: "Important: each hit applies a 10% attack power reduction. At 7 stacks, the character becomes immobilized.",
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
        id: "just-guards-115",
        title: {
          es: "Mecánica 115 - JUST GUARDS",
          en: "115 Bars - JUST GUARDS",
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
        id: "stagger-check-75",
        title: {
          es: "Mecánica 75 - STAGGER Check",
          en: "75 Bars - STAGGER Check",
        },
        summary: {
          es: "Tres clones aparecen en formación de triángulo invertido. Hay que completar el STAGGER de los tres al mismo tiempo o se reinicia el aturdimiento y es wipe.",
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
        id: "stagger-post-75",
        title: {
          es: "STAGGER (post 75 regularmente)",
          en: "STAGGER (post 75 bars, recurring)"
        },
        summary: {
          es: "Belgardin se teletransporta al centro y crea una zona a su alrededor. Debemos hacerle STAGGER mientras esquivamos los charcos y los rayos, ya que infligen muchísimo daño.",
          en: "Belgardin teleports to the center and creates an area around himself. We must STAGGER him while dodging the puddles and lightning strikes, as they deal massive damage."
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
        id: "line-opening-attack",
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
        id: "medusa",
        title: {
          es: "MEDUSA",
          en: "MEDUSA"
        },
        summary: {
          es: "Aparecerá un humo negro debajo de Belgardin. Debemos mirar hacia fuera para evitar que nos aplique STUN. Después, esquiva los otros clones.",
          en: "Dark smoke will appear beneath Belgardin. Look away from him to avoid being STUNNED. Then dodge the other clones."
        },
        instructions: [
          {
            es: "Cuando aparezca el humo negro debajo de Belgardin, mira hacia fuera para evitar el STUN.",
            en: "When dark smoke appears beneath Belgardin, look away from him to avoid the STUN."
          },
          {
            es: "Después, esquiva los ataques de los demás clones.",
            en: "Then dodge the attacks from the other clones."
          }
        ],
        severity: "normal"
      },
      {
        id: "triangle-safe-spot",
        title: {
          es: "TRIANGLE SAFE SPOT",
          en: "TRIANGLE SAFE SPOT"
        },
        summary: {
          es: "Aparecerá un triángulo morado debajo de Belgardin que indicará el safe spot a cada jugador, uno por uno. Primero explota la zona señalada y después se convierte en el lugar seguro. En el último safe spot, Belgardin dispara un láser después de la explosión, salvo que se gire hacia ese último safe spot: en ese caso, el láser se dispara primero y después explota la zona.",
          en: "A purple triangle will appear beneath Belgardin, indicating the safe spot for each player one by one. The marked area explodes first and then becomes the safe spot. At the final safe spot, Belgardin fires a laser after the explosion, unless he turns toward that last safe spot. In that case, the laser fires first and the area explodes afterward."
        },
        instructions: [
          {
            es: "Presta atención al triángulo morado debajo de Belgardin para identificar tu safe spot.",
            en: "Pay attention to the purple triangle beneath Belgardin to identify your safe spot."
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
            es: "IMPORTANTE: No tanquées el daño del láser. Espera a que lo dispare y después entra en el safe spot.",
            en: "IMPORTANT: Do not tank the laser damage. Wait for him to fire it, then enter the safe spot."
          }
        ],
        severity: "important"
      },
      {
        id: "coffin-swing",
        title: {
          es: "COFFIN SWING",
          en: "COFFIN SING"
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
        severity: "normal"
      },
      {
        id: "holding-guard",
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
            es: "IMPORTANTE: Si se falla el primer JUST GUARD, no habrá segundo JUST GUARD.",
            en: "IMPORTANT: If the first JUST GUARD fails, there will be no second JUST GUARD."
          }
        ],
        severity: "normal"
      },
      {
        id: "butterfly",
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
        severity: "normal"
      },
      {
        id: "red-pizza",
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
        severity: "important"
      },
      {
        id: "run-and-counter",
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
        severity: "normal"
      },
      {
        id: "space-bar",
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
        severity: "normal"
      },
      {
        id: "side-slash",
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
        severity: "normal"
      },
      {
        id: "velganus-pizza",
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
        severity: "important"
      },
      {
        id: "imprison-and-grab",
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
        severity: "normal"
      },
      {
        id: "back-and-head",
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
        severity: "normal"
      },
      {
        id: "aeo-x5",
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
        severity: "normal"
      }
    ],

    rumble: [
      {
        id: "rumble-first-dps-check",
        title: {
          es: "Después de la primera barra de DPS Check",
          en: "After the First DPS Check Bar",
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
            es: "IMPORTANTE: si un jugador falla el JUST GUARD, no podrá realizar el COUNTER posterior.",
            en: "IMPORTANT: if a player fails the JUST GUARD, they will be unable to perform the subsequent COUNTER.",
          },
        ],
        severity: "important",
      },

      {
        id: "rumble-second-dps-check",
        title: {
          es: "Después de la segunda barra de DPS Check",
          en: "After the Second DPS Check Bar",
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
        severity: "important"
      },
    ],

    cheatsheet: {
      image: null,
      alt: {
        es: "Cheatsheet de ejemplo para la puerta 1",
        en: "Example cheat sheet for Gate 1",
      },
    },
  },

  2: {
    number: 2,
    image: "/images/gate-2.webp",

    summary: {
      es: "Guía de la segunda puerta. Añade aquí su contenido independiente.",
      en: "Second gate guide. Add its independent content here.",
    },

    sections,

    mechanics: [],
    patterns: [],
    rumble: [],

    cheatsheet: {
      image: null,
      alt: {
        es: "Cheatsheet de la puerta 2",
        en: "Gate 2 cheat sheet",
      },
    },
  },
};
