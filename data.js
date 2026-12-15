// HYH: ejercicios y rutina. La biblioteca viene de Rutina (mismo gimnasio) más los ejercicios de pierna
// y glúteo de HYH. Equipo: multiestación de poleas (el cruce solo arriba o abajo), jalón, remo bajo, barras,
// rack, bancos, máquinas de pierna (prensa, curl femoral, extensión, hip thrust), elíptica y bici.
// sets: número de series; reps: [mín, máx]; unit: 'reps' | 's' (segundos);
// load (en EXERCISES): 'none' = sin peso; por defecto kg.
// ill (en EXERCISES): reutiliza la ilustración de otro ejercicio.
// cue: técnica corta (en el ítem, la propia de ese día; si no hay, la del ejercicio).
// how: técnica completa
//   setup: preparación paso a paso; move: el movimiento paso a paso;
//   tempo: ritmo de la repetición; breath: respiración (si falta, se usa BREATH);
//   feel: dónde se debe sentir; errors: [error, corrección].
// rest: texto de descanso; restSec: segundos que corre el temporizador.
// kind: 'c' = ejercicio pesado (sube ~2.5 kg); g: grupos para el volumen semanal.
// load 'lastre' = peso corporal más peso extra opcional.
// pair: true → superserie con el ejercicio siguiente (sin descanso entre los dos).
// drop: true → drop set en la última serie desde la semana 3.

const BREATH = 'Suelta el aire en el esfuerzo y toma aire al regresar.';

const EXERCISES = {
  // ---- pecho
  press_inclinado_barra: {
    kind: 'c', g: ['pecho'], noFail: true,
    name: 'Press inclinado con barra', alt: 'banco a 30°, o en multipower', muscle: 'Pecho superior',
    cue: 'Baja la barra a la parte alta del pecho, con control.',
    how: {
      setup: [
        'Banco a unos 30°. Más inclinado trabaja más el hombro que el pecho.',
        'Acuéstate con los ojos justo debajo de la barra y los pies firmes en el suelo.',
        'Agarre un poco más ancho que los hombros, con las muñecas rectas sobre los antebrazos.',
        'Junta y baja los omóplatos antes de sacar la barra; mantenlos así toda la serie.',
      ],
      move: [
        'Saca la barra y colócala sobre la parte alta del pecho con los brazos estirados.',
        'Bájala hasta rozar el pecho justo debajo de la clavícula, con los codos en diagonal (unos 45–60° del torso).',
        'Empuja hacia arriba hasta casi estirar los brazos, sin despegar los omóplatos del banco.',
      ],
      tempo: '2–3 s bajando · empuje firme',
      breath: 'Toma aire arriba, aguántalo al bajar y suéltalo al pasar la parte difícil del empuje.',
      feel: 'Parte alta del pecho y frente del hombro. Si lo sientes sobre todo en el hombro, baja la inclinación.',
      errors: [
        ['Rebotar la barra en el pecho', 'Baja controlado y toca suave.'],
        ['Despegar la cadera del banco', 'Glúteos apoyados toda la serie.'],
        ['Abrir los codos a 90°', 'Codos en diagonal, un poco hacia el cuerpo.'],
        ['Entrenar sin seguros', 'Pon los seguros del rack a la altura del pecho o usa el multipower.'],
      ],
    },
  },
  press_banca: {
    kind: 'c', g: ['pecho'], noFail: true, short: 'Press de banca',
    name: 'Press de banca con barra', alt: 'banco plano con soportes, con seguros', muscle: 'Pecho · tríceps',
    cue: 'Omóplatos juntos; baja la barra a la mitad del pecho, con control.',
    how: {
      setup: [
        'Barra en los soportes a la altura de tus brazos casi estirados. Si el banco tiene seguros, ponlos a la altura del pecho.',
        'Acuéstate con los ojos justo debajo de la barra y los pies firmes en el suelo.',
        'Agarre un poco más ancho que los hombros, muñecas rectas sobre los antebrazos.',
        'Junta y baja los omóplatos antes de sacar la barra; mantenlos así toda la serie.',
      ],
      move: [
        'Saca la barra y colócala sobre la mitad del pecho con los brazos estirados.',
        'Bájala hasta rozar el pecho, un poco abajo de la línea de los pezones, con los codos en diagonal (unos 45–70° del torso).',
        'Empuja hacia arriba y un poco hacia la cara hasta casi estirar los brazos.',
      ],
      tempo: '2 s bajando · empuje firme',
      breath: 'Toma aire arriba, aguántalo al bajar y suéltalo al pasar la parte difícil del empuje.',
      feel: 'Pecho, frente del hombro y tríceps.',
      errors: [
        ['Rebotar la barra en el pecho', 'Baja controlado y toca suave.'],
        ['Despegar la cadera del banco', 'Glúteos apoyados toda la serie.'],
        ['Abrir los codos a 90°', 'Codos en diagonal, un poco hacia el cuerpo.'],
        ['Entrenar sin seguros ni quien te cuide', 'Seguros puestos o alguien detrás de la barra.'],
      ],
    },
  },
  press_inclinado: {
    kind: 'c', g: ['pecho'],
    name: 'Press inclinado con mancuernas', muscle: 'Pecho superior',
    cue: 'Si hay banco, inclinación de 20–35°. Baja con control.',
    how: {
      setup: [
        'Banco a 20–35°. Siéntate con las mancuernas apoyadas sobre los muslos.',
        'Recuéstate y súbelas con ayuda de las rodillas hasta la altura del pecho.',
        'Omóplatos juntos y abajo, pies firmes, palmas hacia los pies o un poco giradas hacia adentro.',
      ],
      move: [
        'Empuja las mancuernas hacia arriba y un poco hacia el centro hasta casi estirar los brazos.',
        'Baja despacio hasta que queden a los lados del pecho y sientas el estiramiento.',
        'Al terminar, lleva las mancuernas al pecho y siéntate subiendo las rodillas; no las sueltes de lado.',
      ],
      tempo: '2–3 s bajando · empuje firme',
      feel: 'Parte alta del pecho; el estiramiento abajo es parte del trabajo.',
      errors: [
        ['Chocar las mancuernas arriba', 'Detente cuando estén a un palmo de distancia.'],
        ['Codos a 90° del torso', 'Llévalos a unos 45°.'],
        ['Recortar la bajada', 'Baja hasta la altura del pecho en cada repetición.'],
      ],
    },
  },
  press_plano: {
    kind: 'c', g: ['pecho'],
    name: 'Press plano con mancuernas', muscle: 'Pecho',
    cue: 'Baja con control hasta sentir el estiramiento del pecho.',
    how: {
      setup: [
        'Banco plano. Siéntate en la punta con las mancuernas apoyadas sobre los muslos.',
        'Recuéstate y súbelas con ayuda de las rodillas hasta la altura del pecho.',
        'Omóplatos juntos y abajo, pies firmes en el suelo.',
      ],
      move: [
        'Empuja las mancuernas hacia arriba hasta casi estirar los brazos, sobre la mitad del pecho.',
        'Baja despacio hasta que queden a los lados del pecho, con los codos a unos 45° del torso.',
        'Al terminar, lleva las mancuernas al pecho y siéntate subiendo las rodillas; no las sueltes de lado.',
      ],
      tempo: '2–3 s bajando · empuje firme',
      feel: 'Pecho y tríceps; el estiramiento abajo es parte del trabajo.',
      errors: [
        ['Chocar las mancuernas arriba', 'Detente cuando estén a un palmo de distancia.'],
        ['Abrir los codos a 90°', 'Llévalos a unos 45°.'],
        ['Despegar la cadera o los omóplatos', 'Glúteos y espalda alta apoyados en el banco.'],
      ],
    },
  },
  apertura_baja: {
    name: 'Apertura en polea baja', alt: 'cruce de poleas, de abajo hacia arriba', muscle: 'Pecho superior', g: ['pecho'],
    cue: 'Sube en arco hasta juntar las manos a la altura del pecho; codos fijos.',
    how: {
      setup: [
        'Las dos poleas del cruce en la posición más baja, con agarre de mano.',
        'Toma un agarre en cada mano y da un paso al frente, al centro, con un pie adelante para quedar firme.',
        'Pecho arriba, hombros abajo y codos un poco flexionados.',
      ],
      move: [
        'Empieza con las manos abajo y a los lados, un poco detrás de la cadera, palmas al frente.',
        'Sube las dos manos en arco hacia el centro hasta juntarlas a la altura de la clavícula.',
        'Aprieta el pecho un segundo con las manos juntas.',
        'Regresa por el mismo arco hasta sentir el estiramiento.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2 s bajando',
      feel: 'Parte alta del pecho, cerca de la clavícula.',
      errors: [
        ['Doblar y estirar los codos', 'El ángulo del codo no cambia; si cambia, se vuelve un press.'],
        ['Subir por encima de la cara', 'Detente a la altura de la clavícula.'],
        ['Echar el cuerpo hacia atrás', 'Torso quieto; solo se mueven los brazos.'],
      ],
    },
  },
  apertura_inclinada: {
    short: 'Aperturas inclinadas', g: ['pecho'],
    name: 'Aperturas inclinadas con mancuernas', alt: 'banco a 30°', muscle: 'Pecho superior',
    cue: 'Codos un poco doblados y fijos; baja en arco hasta sentir el estiramiento.',
    how: {
      setup: [
        'Banco a unos 30°. Siéntate con las mancuernas apoyadas sobre los muslos.',
        'Recuéstate y súbelas con ayuda de las rodillas hasta tenerlas arriba del pecho, palmas enfrentadas.',
        'Omóplatos juntos y abajo, pies firmes y codos un poco doblados; ese ángulo no cambia en toda la serie.',
      ],
      move: [
        'Abre los brazos en arco hacia los lados, como si abrazaras un barril.',
        'Baja hasta que las mancuernas queden a la altura del pecho y sientas el estiramiento; no más abajo.',
        'Regresa por el mismo arco apretando el pecho, hasta que las mancuernas queden a un palmo una de otra.',
        'Al terminar, junta las mancuernas sobre el pecho y siéntate subiendo las rodillas; no las sueltes de lado.',
      ],
      tempo: '3 s bajando · 1 s abajo · 1–2 s subiendo',
      feel: 'Parte alta del pecho, con un estiramiento fuerte abajo. No debe doler el frente del hombro.',
      errors: [
        ['Doblar y estirar los codos', 'El ángulo del codo no cambia; si cambia, se vuelve un press.'],
        ['Bajar por debajo del pecho', 'Detente a la altura del pecho; más abajo carga el hombro.'],
        ['Usar mucho peso', 'Peso moderado y bajada lenta; aquí manda el estiramiento, no la carga.'],
      ],
    },
  },
  cruce_poleas: {
    g: ['pecho'],
    name: 'Cruce de poleas', alt: 'a la altura del pecho, con las dos poleas', muscle: 'Pecho',
    cue: 'Codos fijos y algo flexionados; junta las manos frente al centro del pecho.',
    how: {
      setup: [
        'Las dos poleas del cruce a la altura del pecho, con agarre de mano.',
        'Toma un agarre en cada mano y da un paso al frente, al centro, con un pie adelante.',
        'Brazos abiertos a los lados a la altura del hombro, codos un poco flexionados y fijos; pecho arriba.',
      ],
      move: [
        'Empieza con los brazos abiertos, sintiendo el estiramiento del pecho.',
        'Lleva las dos manos en arco hasta juntarlas frente al centro del pecho, como si abrazaras un árbol.',
        'Aprieta un segundo con las manos juntas.',
        'Abre despacio por el mismo arco hasta volver al estiramiento.',
      ],
      tempo: '1 s cerrando · 1 s pausa · 2 s abriendo',
      feel: 'Centro y parte media del pecho.',
      errors: [
        ['Doblar y estirar los codos', 'Los brazos son un arco fijo; si cambian, se vuelve un press.'],
        ['Echar el cuerpo adelante para ayudarte', 'Torso quieto; solo se mueven los brazos.'],
        ['Abrir de golpe', 'La vuelta dura el doble que la ida.'],
      ],
    },
  },
  cruce_alto: {
    g: ['pecho'],
    name: 'Cruce de poleas de arriba hacia abajo', alt: 'con las dos poleas arriba', muscle: 'Pecho medio y bajo',
    cue: 'Codos fijos y algo flexionados; baja las manos en arco hasta juntarlas frente a la cadera.',
    how: {
      setup: [
        'Las dos poleas del cruce arriba, con agarre de mano.',
        'Toma un agarre en cada mano y da un paso al frente, al centro, con un pie adelante.',
        'Inclina el torso un poco al frente, pecho arriba, y abre los brazos arriba y a los lados con los codos un poco flexionados.',
      ],
      move: [
        'Empieza con los brazos abiertos, sintiendo el estiramiento del pecho.',
        'Baja las dos manos en arco, hacia abajo y al centro, hasta juntarlas frente a la cadera.',
        'Aprieta el pecho un segundo con las manos juntas.',
        'Sube despacio por el mismo arco hasta volver al estiramiento.',
      ],
      tempo: '1 s bajando · 1 s pausa · 2 s subiendo',
      feel: 'Parte media y baja del pecho.',
      errors: [
        ['Doblar y estirar los codos', 'Los brazos son un arco fijo; si cambian, se vuelve un press.'],
        ['Jalar con los hombros hacia las orejas', 'Hombros abajo y atrás todo el tiempo.'],
        ['Subir de golpe', 'La vuelta dura el doble que la ida.'],
      ],
    },
  },
  press_cerrado: {
    ill: 'press_plano', short: 'Press cerrado', g: ['brazos', 'pecho'],
    name: 'Press cerrado con mancuernas', alt: 'palmas enfrentadas, mancuernas juntas', muscle: 'Tríceps · pecho',
    cue: 'Mancuernas pegadas entre sí y codos cerca del cuerpo.',
    how: {
      setup: [
        'Banco plano. Recuéstate con una mancuerna en cada mano sobre el pecho.',
        'Palmas enfrentadas y las mancuernas tocándose a lo largo.',
        'Omóplatos juntos y abajo, pies firmes en el suelo.',
      ],
      move: [
        'Empuja hacia arriba sin separar las mancuernas hasta casi estirar los brazos.',
        'Baja despacio hasta que toquen la parte baja del pecho, con los codos rozando el torso.',
        'Aprieta las mancuernas entre sí durante toda la serie.',
      ],
      tempo: '2 s bajando · empuje firme',
      feel: 'Parte de atrás del brazo y el centro del pecho.',
      errors: [
        ['Separar las mancuernas', 'Mantenlas juntas; si se abren, el trabajo se va al pecho.'],
        ['Abrir los codos', 'Codos pegados al torso todo el recorrido.'],
        ['Rebotar en el pecho', 'Toca suave y sube.'],
      ],
    },
  },
  fondos: {
    short: 'Fondos',
    load: 'lastre', kind: 'c', g: ['pecho', 'brazos'],
    name: 'Fondos en paralelas', alt: 'con peso extra cuando pases de 12', muscle: 'Pecho · tríceps',
    cue: 'Inclínate un poco al frente y baja hasta que el brazo quede paralelo al suelo.',
    how: {
      setup: [
        'Toma las paralelas con las palmas enfrentadas y súbete con los brazos estirados.',
        'Hombros abajo, lejos de las orejas; dobla las rodillas y cruza los pies.',
        'Inclina el torso un poco al frente: así trabaja más el pecho.',
      ],
      move: [
        'Baja doblando los codos, que van hacia atrás y un poco abiertos.',
        'Detente cuando el brazo quede paralelo al suelo o sientas el estiramiento en el pecho.',
        'Empuja hasta estirar los brazos sin trabar los codos.',
      ],
      tempo: '2 s bajando · empuje firme',
      feel: 'Parte baja del pecho y parte de atrás del brazo.',
      errors: [
        ['Bajar de más', 'Si te molesta el hombro, recorta el rango hasta donde sea cómodo.'],
        ['Encoger los hombros', 'Empuja las paralelas hacia abajo y mantén el cuello largo.'],
        ['Columpiar las piernas', 'Cuerpo quieto; la fuerza sale de los brazos.'],
      ],
    },
  },

  // ---- espalda
  jalon: {
    kind: 'c', g: ['espalda'],
    name: 'Jalón al pecho', alt: 'barra larga, agarre ancho', muscle: 'Dorsal ancho',
    cue: 'Lleva la barra al pecho; nunca detrás del cuello.',
    how: {
      setup: [
        'Ajusta el rodillo para que los muslos queden firmes debajo.',
        'Toma la barra larga un poco más ancho que los hombros, palmas al frente.',
        'Siéntate con el pecho arriba y el torso apenas inclinado hacia atrás.',
      ],
      move: [
        'Empieza con los brazos estirados y deja que los hombros suban para estirar la espalda.',
        'Baja primero los hombros y luego jala llevando los codos hacia abajo y hacia los costados.',
        'Lleva la barra a la parte alta del pecho y sube despacio hasta estirar los brazos por completo.',
      ],
      tempo: '1 s jalando · 2–3 s subiendo',
      feel: 'Costados de la espalda, debajo de las axilas. Si lo sientes sobre todo en los brazos, piensa en jalar con los codos.',
      errors: [
        ['Echarte muy atrás para jalar', 'Torso casi quieto, solo una leve inclinación.'],
        ['Llevar la barra detrás del cuello', 'Siempre al frente, hacia el pecho.'],
        ['Subir a medias', 'Estira los brazos arriba en cada repetición.'],
      ],
    },
  },
  jalon_cerrado: {
    kind: 'c', g: ['espalda'],
    ill: 'jalon',
    name: 'Jalón agarre cerrado', alt: 'agarre en V o palmas enfrentadas', muscle: 'Dorsal ancho',
    cue: 'Codos pegados al cuerpo; estira arriba por completo.',
    how: {
      setup: [
        'En la estación de jalón cambia la barra por el agarre en V (o toma la barra con las manos juntas).',
        'Muslos bajo el rodillo, pecho arriba y torso un poco inclinado hacia atrás.',
      ],
      move: [
        'Empieza con los brazos estirados y los hombros arriba para estirar la espalda.',
        'Jala llevando los codos pegados hacia las costillas hasta que el agarre llegue a la parte alta del pecho.',
        'Sube despacio hasta estirar por completo.',
      ],
      tempo: '1 s jalando · 2–3 s subiendo',
      feel: 'Parte baja y lateral de la espalda.',
      errors: [
        ['Subir a medias', 'El estiramiento de arriba es parte del ejercicio.'],
        ['Abrir los codos', 'Pegados al cuerpo, apuntando al suelo.'],
        ['Columpiar el torso', 'Si necesitas balancearte, baja el peso.'],
      ],
    },
  },
  remo_barra: {
    kind: 'c', g: ['espalda'],
    name: 'Remo con barra', muscle: 'Espalda media · dorsal',
    cue: 'Torso inclinado y quieto; lleva la barra al ombligo.',
    how: {
      setup: [
        'Toma la barra un poco más ancho que los hombros, palmas hacia ti.',
        'De pie, pies al ancho de la cadera y rodillas algo flexionadas.',
        'Lleva la cadera hacia atrás hasta dejar el torso a unos 45°, espalda recta y abdomen firme.',
      ],
      move: [
        'Deja la barra colgando con los brazos estirados, debajo de los hombros.',
        'Jálala hacia el ombligo llevando los codos atrás, cerca del cuerpo, y junta los omóplatos.',
        'Baja despacio hasta estirar los brazos sin cambiar la inclinación del torso.',
      ],
      tempo: '1 s jalando · 2 s bajando',
      breath: 'Abdomen firme toda la serie; suelta el aire al jalar.',
      feel: 'Parte media de la espalda y dorsales. La espalda baja trabaja para sostenerte, pero no debe doler.',
      errors: [
        ['Enderezarte para subir el peso', 'El torso se queda en el mismo ángulo.'],
        ['Redondear la espalda', 'Pecho arriba; si no puedes, baja el peso.'],
        ['Jalar hacia el pecho', 'La barra va al ombligo.'],
      ],
    },
  },
  remo_ancho: {
    ill: 'remo_sentado', kind: 'c', g: ['espalda'],
    name: 'Remo en polea baja con barra ancha', alt: 'agarre abierto, palmas hacia abajo', muscle: 'Espalda alta · dorsal',
    cue: 'Codos abiertos hacia los lados; junta los omóplatos al final.',
    how: {
      setup: [
        'Estación de remo bajo con barra larga en lugar del agarre en V.',
        'Toma la barra con las palmas hacia abajo, un poco más ancho que los hombros.',
        'Siéntate con los pies en la plataforma, rodillas un poco flexionadas y espalda recta.',
      ],
      move: [
        'Empieza con los brazos estirados y los hombros un poco adelante, sintiendo el estiramiento.',
        'Jala la barra hacia la parte baja del pecho con los codos abiertos hacia los lados.',
        'Junta los omóplatos un segundo con el pecho arriba.',
        'Regresa despacio hasta estirar los brazos sin redondear la espalda baja.',
      ],
      tempo: '1 s jalando · 1 s pausa · 2 s regresando',
      feel: 'Parte alta y media de la espalda y la parte de atrás del hombro.',
      errors: [
        ['Echarte hacia atrás para jalar', 'El torso casi no se mueve; si se mueve, baja el peso.'],
        ['Pegar los codos al cuerpo', 'Con barra ancha, los codos van hacia los lados.'],
        ['Encoger los hombros', 'Hombros abajo, lejos de las orejas.'],
      ],
    },
  },
  remo_sentado: {
    kind: 'c', g: ['espalda'],
    name: 'Remo sentado en polea baja', alt: 'agarre en V', muscle: 'Espalda media',
    cue: 'No balancees el torso; guía el movimiento con los codos.',
    how: {
      setup: [
        'En la estación de remo bajo, pon el agarre en V.',
        'Siéntate con los pies en el apoyo y las rodillas un poco flexionadas.',
        'Toma el agarre y siéntate derecho: espalda recta y pecho arriba.',
      ],
      move: [
        'Empieza con los brazos estirados y deja que los hombros se vayan un poco al frente.',
        'Jala el agarre hacia el abdomen llevando los codos atrás y juntando los omóplatos.',
        'Regresa estirando los brazos despacio, sin que el torso se vaya hacia adelante.',
      ],
      tempo: '1 s jalando · 1 s pausa · 2 s regresando',
      feel: 'Centro de la espalda, entre los omóplatos.',
      errors: [
        ['Mecer el torso', 'El torso se queda vertical; se mueven brazos y omóplatos.'],
        ['Encoger los hombros', 'Hombros abajo al jalar.'],
        ['Soltar el peso al regresar', 'Controla la vuelta.'],
      ],
    },
  },
  remo_polea_una: {
    kind: 'c', g: ['espalda'],
    ill: 'remo_sentado',
    name: 'Remo a una mano en polea baja', muscle: 'Dorsal ancho',
    cue: 'Lleva el codo hacia la cadera; estira por completo al regresar.',
    how: {
      setup: [
        'En la estación de remo bajo, pon el agarre de una mano.',
        'Siéntate derecho con los pies en el apoyo; el brazo libre descansa sobre el muslo.',
      ],
      move: [
        'Empieza con el brazo estirado y deja que el hombro se vaya al frente para estirar la espalda.',
        'Jala llevando el codo pegado al cuerpo hacia la cadera, no hacia el techo.',
        'Regresa despacio hasta estirar el brazo por completo.',
        'Haz todas las repeticiones de un lado y luego cambia.',
      ],
      tempo: '1 s jalando · 2 s regresando',
      feel: 'Costado de la espalda del lado que jala, de la axila a la cintura.',
      errors: [
        ['Girar el torso para mover más', 'Pecho al frente; solo se mueve el brazo.'],
        ['Jalar hacia el pecho', 'El codo va hacia la cadera.'],
        ['Recortar la vuelta', 'Estira brazo y hombro en cada repetición.'],
      ],
    },
  },
  pullover_polea: {
    g: ['espalda'],
    name: 'Jalón con brazos rectos en polea alta', alt: 'también llamado pullover en polea; barra o cuerda', muscle: 'Dorsal ancho',
    cue: 'Brazos casi rectos; el movimiento sale del hombro.',
    how: {
      setup: [
        'Polea alta (estación de jalón o polea ajustable arriba) con barra recta o cuerda.',
        'Da uno o dos pasos atrás, pies al ancho de la cadera y rodillas suaves.',
        'Inclina el torso al frente unos 30° con la espalda recta y los brazos casi rectos.',
      ],
      move: [
        'Empieza con los brazos arriba, a la altura de la cabeza, sintiendo el estiramiento en los costados.',
        'Baja el agarre en arco hasta los muslos sin doblar los codos.',
        'Aprieta un segundo y sube despacio por el mismo arco.',
      ],
      tempo: '1 s bajando · 1 s pausa · 2 s subiendo',
      feel: 'Costados de la espalda.',
      errors: [
        ['Doblar los codos', 'Si se doblan, trabaja el tríceps en lugar de la espalda.'],
        ['Mover el torso para ayudarte', 'El torso se queda quieto.'],
        ['Subir solo hasta la mitad', 'Sube hasta la altura de la cabeza.'],
      ],
    },
  },
  face_pull: {
    g: ['hombro'],
    name: 'Face pull en polea alta', alt: 'con cuerda', muscle: 'Deltoide posterior',
    cue: 'Jala la cuerda hacia la frente con los codos altos; pausa de un segundo.',
    how: {
      setup: [
        'Polea en la posición más alta, con cuerda.',
        'Toma un extremo en cada mano y da uno o dos pasos atrás, hasta que el cable baje en diagonal hacia tu cara.',
        'Pies al ancho de la cadera o uno adelante, torso derecho.',
      ],
      move: [
        'Jala la cuerda hacia la frente separando las manos.',
        'Lleva los codos hacia los lados y arriba, a la altura de los hombros.',
        'Pausa un segundo y regresa despacio.',
      ],
      tempo: '1 s jalando · 1 s pausa · 2 s regresando',
      feel: 'Parte de atrás del hombro y entre los omóplatos.',
      errors: [
        ['Jalar hacia el pecho', 'La cuerda va hacia la frente.'],
        ['Echarte hacia atrás', 'Usa un peso que muevas sin balancearte.'],
        ['Bajar los codos', 'Codos a la altura de los hombros.'],
      ],
    },
  },

  // ---- hombros
  press_hombro: {
    kind: 'c', g: ['hombro'],
    name: 'Press de hombro sentado', alt: 'en máquina o con mancuernas', muscle: 'Deltoides',
    cue: 'Empuje firme hacia arriba; baja con control.',
    how: {
      setup: [
        'En máquina, ajusta el asiento para que los agarres queden a la altura de los hombros. Con mancuernas, banco casi vertical.',
        'Espalda apoyada y pies firmes en el suelo.',
        'Antebrazos verticales, codos un poco al frente del cuerpo.',
      ],
      move: [
        'Empuja hacia arriba hasta casi estirar los brazos, sin bloquear los codos.',
        'Baja despacio hasta que las manos queden a la altura de las orejas o un poco más abajo.',
      ],
      tempo: 'Empuje firme · 2 s bajando',
      feel: 'Frente y lado del hombro.',
      errors: [
        ['Arquear la espalda baja', 'Glúteos y espalda pegados al respaldo.'],
        ['Forzar el rango', 'Baja solo hasta donde no duela.'],
        ['Bloquear los codos arriba', 'Deja una pequeña flexión.'],
      ],
    },
  },
  elev_laterales: {
    g: ['hombro'],
    name: 'Elevaciones laterales', alt: 'con mancuernas', muscle: 'Deltoide lateral',
    cue: 'Codos algo flexionados; evita balancearte.',
    how: {
      setup: [
        'De pie, pies al ancho de la cadera, una mancuerna en cada mano a los costados.',
        'Codos un poco flexionados y torso ligeramente inclinado al frente.',
      ],
      move: [
        'Sube los brazos hacia los lados guiando con los codos, hasta la altura de los hombros.',
        'Las manos no suben más que los codos.',
        'Baja despacio hasta casi tocar los muslos.',
      ],
      tempo: '1 s subiendo · 2–3 s bajando',
      feel: 'Parte lateral del hombro. Si se cansa más el cuello, baja el peso.',
      errors: [
        ['Balancearte para subir', 'Peso más ligero y cuerpo quieto.'],
        ['Subir por encima de los hombros', 'Detente a la altura del hombro.'],
        ['Encoger el cuello', 'Hombros abajo, lejos de las orejas.'],
      ],
    },
  },
  lat_polea: {
    g: ['hombro'],
    name: 'Elevación lateral en polea baja', alt: 'un brazo a la vez', muscle: 'Deltoide lateral',
    cue: 'Empieza con la mano cruzada frente a la cadera; sube hasta el hombro.',
    how: {
      setup: [
        'Polea ajustable en la posición más baja, con agarre de mano.',
        'Párate de lado a la polea y toma el agarre con la mano más lejana; el cable cruza frente a tu cadera.',
        'Con la otra mano sostente de la torre para que el torso no se mueva.',
      ],
      move: [
        'Empieza con la mano frente a la cadera contraria.',
        'Sube el brazo hacia el costado, codo un poco flexionado, hasta la altura del hombro.',
        'Baja despacio hasta volver a cruzar frente al cuerpo.',
        'Termina todas las repeticiones y cambia de lado.',
      ],
      tempo: '1 s subiendo · 2–3 s bajando',
      feel: 'Parte lateral del hombro, también al inicio del recorrido.',
      errors: [
        ['Inclinarte para ayudarte', 'Sostente de la torre y quédate vertical.'],
        ['Encoger el trapecio', 'Hombro abajo.'],
        ['Usar mucho peso', 'Funciona con poco peso y control.'],
      ],
    },
  },
  pajaro_polea: {
    g: ['hombro'],
    name: 'Pájaro en polea media', alt: 'un brazo a la vez', muscle: 'Deltoide posterior',
    cue: 'Brazo casi recto; abre hacia atrás sin encoger el hombro.',
    how: {
      setup: [
        'Polea a la altura del hombro, con agarre de mano o tomando solo el cable.',
        'Párate de lado a la polea y toma el agarre con la mano más lejana; el cable cruza frente a tu pecho.',
        'Brazo al frente a la altura del hombro, codo un poco flexionado; la otra mano en la cintura.',
      ],
      move: [
        'Abre el brazo hacia el costado y atrás hasta que quede en línea con los hombros.',
        'Pausa un segundo.',
        'Regresa despacio hasta que la mano cruce frente al pecho.',
        'Termina todas las repeticiones y cambia de lado.',
      ],
      tempo: '1 s abriendo · 1 s pausa · 2 s cerrando',
      feel: 'Parte de atrás del hombro.',
      errors: [
        ['Jalar doblando el codo', 'Brazo casi recto todo el tiempo.'],
        ['Girar el torso', 'Pecho al frente; solo se mueve el brazo.'],
        ['Encoger los hombros', 'Hombros abajo, cuello largo.'],
      ],
    },
  },

  // ---- brazos
  ext_triceps: {
    g: ['brazos'],
    name: 'Tríceps con cuerda en polea alta', muscle: 'Tríceps',
    cue: 'Codos pegados al torso.',
    how: {
      setup: [
        'Polea alta con cuerda.',
        'De frente a la polea, pies al ancho de la cadera y el torso un poco inclinado al frente.',
        'Codos pegados a los costados.',
      ],
      move: [
        'Empieza con los antebrazos horizontales.',
        'Empuja hacia abajo hasta estirar los brazos y separa los extremos de la cuerda al final.',
        'Aprieta un segundo y sube despacio sin mover los codos.',
      ],
      tempo: '1 s empujando · 1 s pausa · 2 s subiendo',
      feel: 'Parte de atrás del brazo.',
      errors: [
        ['Que los codos se muevan', 'Codos fijos a los costados.'],
        ['Usar el peso del cuerpo', 'Si te recargas sobre la cuerda, baja el peso.'],
        ['Subir las manos hasta la cara', 'Para cuando el antebrazo quede horizontal.'],
      ],
    },
  },
  triceps_barra: {
    ill: 'ext_triceps', short: 'Tríceps con barra', g: ['brazos'],
    name: 'Tríceps con barra recta en polea alta', alt: 'agarre con las palmas hacia abajo', muscle: 'Tríceps',
    cue: 'Codos pegados al torso; estira los brazos hasta abajo.',
    how: {
      setup: [
        'Polea alta con barra recta o barra corta.',
        'Toma la barra con las palmas hacia abajo, al ancho de los hombros, y da medio paso atrás.',
        'Torso un poco inclinado al frente y codos pegados a los costados.',
      ],
      move: [
        'Empieza con los antebrazos horizontales.',
        'Empuja la barra hacia abajo hasta estirar los brazos por completo.',
        'Aprieta un segundo y sube despacio sin despegar los codos.',
      ],
      tempo: '1 s empujando · 1 s pausa · 2 s subiendo',
      feel: 'Parte de atrás del brazo, sobre todo cerca del codo.',
      errors: [
        ['Doblar las muñecas', 'Muñecas rectas, en línea con el antebrazo.'],
        ['Que los codos se muevan', 'Codos fijos a los costados.'],
        ['Inclinarte para empujar con el cuerpo', 'Si necesitas el cuerpo, baja el peso.'],
      ],
    },
  },
  ext_sobre_cabeza: {
    short: 'Tríceps sobre cabeza',
    g: ['brazos'],
    name: 'Extensión de tríceps sobre la cabeza', alt: 'en polea con cuerda', muscle: 'Tríceps',
    cue: 'Codos apuntando al frente y quietos; estira por completo.',
    how: {
      setup: [
        'Polea en la posición más baja, con cuerda.',
        'Toma la cuerda, gira de espaldas a la polea y llévala detrás de la cabeza.',
        'Da un paso al frente con un pie adelante y el torso un poco inclinado; codos al frente, junto a la cabeza.',
      ],
      move: [
        'Empieza con los codos doblados y las manos detrás de la cabeza, sintiendo el estiramiento.',
        'Estira los brazos hacia el frente y arriba sin mover los codos.',
        'Regresa despacio doblando solo los codos hasta el estiramiento completo.',
      ],
      tempo: '1 s estirando · 2–3 s regresando',
      feel: 'Parte de atrás del brazo, sobre todo cerca del hombro.',
      errors: [
        ['Abrir los codos hacia los lados', 'Codos al frente, al ancho de los hombros.'],
        ['Arquear la espalda baja', 'Abdomen firme y un pie adelante.'],
        ['Recortar el regreso', 'El estiramiento atrás es lo que hace funcionar este ejercicio.'],
      ],
    },
  },
  press_frances: {
    g: ['brazos'],
    name: 'Press francés con barra', alt: 'barra Z si hay', muscle: 'Tríceps',
    cue: 'Solo se mueven los codos; baja la barra detrás de la frente.',
    how: {
      setup: [
        'Acostada en banco plano con la barra (barra Z si hay), agarre al ancho de los hombros.',
        'Brazos estirados sobre el pecho y luego un poco inclinados hacia la cabeza.',
        'Pies firmes en el suelo.',
      ],
      move: [
        'Dobla solo los codos y baja la barra hacia atrás de la frente.',
        'Cuando sientas el estiramiento en la parte de atrás del brazo, estira de vuelta.',
        'Los brazos no cambian de ángulo; solo se mueven los antebrazos.',
      ],
      tempo: '2–3 s bajando · 1 s subiendo',
      feel: 'Parte de atrás del brazo.',
      errors: [
        ['Abrir los codos', 'Codos al ancho de los hombros, apuntando atrás.'],
        ['Bajar la barra hacia la cara', 'Hacia atrás de la frente.'],
        ['Dolor en los codos', 'Baja el peso y quédate en la parte alta del rango de repeticiones.'],
      ],
    },
  },
  curl_barra: {
    g: ['brazos'],
    name: 'Curl con barra', muscle: 'Bíceps',
    cue: 'Codos quietos; baja lentamente.',
    how: {
      setup: [
        'De pie, pies al ancho de la cadera.',
        'Barra con agarre al ancho de los hombros, palmas al frente.',
        'Codos pegados a los costados y hombros atrás.',
      ],
      move: [
        'Sube la barra doblando solo los codos hasta la altura del pecho.',
        'Aprieta un segundo arriba.',
        'Baja en 2–3 segundos hasta estirar los brazos por completo.',
      ],
      tempo: '1 s subiendo · 2–3 s bajando',
      feel: 'Frente del brazo.',
      errors: [
        ['Balancear la cadera', 'Rodillas suaves y abdomen firme; si te balanceas, baja el peso.'],
        ['Adelantar los codos', 'Se quedan a los costados.'],
        ['No estirar abajo', 'Estira por completo en cada repetición.'],
      ],
    },
  },
  curl_cuerda: {
    g: ['brazos'],
    ill: 'curl_polea',
    name: 'Curl martillo con cuerda', alt: 'polea baja', muscle: 'Bíceps · antebrazo',
    cue: 'Muñecas neutras y movimiento controlado.',
    how: {
      setup: [
        'Polea baja con cuerda.',
        'De frente a la polea, un paso atrás, palmas enfrentadas.',
        'Codos pegados a los costados.',
      ],
      move: [
        'Sube la cuerda doblando solo los codos hasta la altura del pecho, sin girar las muñecas.',
        'Pausa un segundo arriba.',
        'Baja despacio hasta estirar.',
      ],
      tempo: '1 s subiendo · 1 s pausa · 2 s bajando',
      feel: 'Frente del brazo y parte de arriba del antebrazo.',
      errors: [
        ['Usar impulso', 'Cuerpo quieto.'],
        ['Despegar los codos', 'Codos a los costados.'],
        ['Doblar las muñecas', 'Muñecas rectas, en línea con el antebrazo.'],
      ],
    },
  },
  curl_z: {
    ill: 'curl_barra', short: 'Curl barra Z', g: ['brazos'],
    name: 'Curl de pie con barra Z', alt: 'agarre en la parte inclinada', muscle: 'Bíceps',
    cue: 'Codos pegados al cuerpo; sube sin balancear el torso.',
    how: {
      setup: [
        'De pie, pies al ancho de la cadera y rodillas un poco flexionadas.',
        'Toma la barra Z por la parte inclinada, al ancho de los hombros, con las palmas hacia el frente.',
        'Brazos estirados, codos pegados a los costados, pecho arriba y abdomen firme.',
      ],
      move: [
        'Sube la barra doblando solo los codos, sin que se adelanten.',
        'Aprieta el bíceps un segundo arriba, con la barra a la altura del pecho.',
        'Baja despacio hasta estirar los brazos por completo.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2–3 s bajando',
      feel: 'Frente del brazo.',
      errors: [
        ['Balancear el torso para subir', 'Si necesitas impulso, baja el peso.'],
        ['Adelantar los codos arriba', 'Los codos se quedan pegados a los costados.'],
        ['Recortar la bajada', 'Estira por completo en cada repetición.'],
      ],
    },
  },
  curl_polea_z: {
    ill: 'curl_polea', short: 'Curl con barra Z', g: ['brazos'],
    name: 'Curl en polea baja con barra Z', alt: 'agarre inclinado, más cómodo para la muñeca', muscle: 'Bíceps',
    cue: 'Codos pegados al cuerpo; sube sin balancearte y baja lento.',
    how: {
      setup: [
        'Polea baja con barra Z (la que tiene los agarres inclinados).',
        'Toma la barra en la parte inclinada, palmas hacia arriba, y da un paso atrás para que el cable tenga tensión abajo.',
        'Pies al ancho de la cadera, rodillas suaves y codos pegados a los costados.',
      ],
      move: [
        'Sube la barra doblando solo los codos hasta la altura del pecho.',
        'Aprieta el bíceps un segundo arriba.',
        'Baja despacio hasta casi estirar los brazos, sin soltar la tensión.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2–3 s bajando',
      feel: 'Frente del brazo.',
      errors: [
        ['Echar el cuerpo atrás para subir', 'Si te balanceas, baja el peso.'],
        ['Adelantar los codos', 'Los codos se quedan junto a las costillas.'],
        ['Soltar la barra abajo', 'Baja controlado; la tensión no se pierde.'],
      ],
    },
  },
  curl_polea: {
    short: 'Curl en polea',
    g: ['brazos'],
    name: 'Curl en polea baja', alt: 'barra recta', muscle: 'Bíceps',
    cue: 'Codos quietos; aprieta arriba un segundo.',
    how: {
      setup: [
        'Polea baja (estación de remo o polea ajustable abajo) con barra corta.',
        'De frente a la polea, un paso atrás para que el cable tenga tensión abajo.',
        'Agarre al ancho de los hombros, palmas arriba y codos pegados.',
      ],
      move: [
        'Sube doblando solo los codos hasta la altura del pecho.',
        'Aprieta un segundo arriba.',
        'Baja controlado hasta estirar los brazos.',
      ],
      tempo: '1 s subiendo · 1 s pausa · 2–3 s bajando',
      feel: 'Frente del brazo.',
      errors: [
        ['Inclinarte hacia atrás', 'Torso quieto; si no puedes, baja el peso.'],
        ['Adelantar los codos', 'Fijos a los costados.'],
        ['Soltar la bajada', 'Bájala en 2–3 segundos.'],
      ],
    },
  },
  curl_inclinado: {
    short: 'Curl inclinado',
    g: ['brazos'],
    name: 'Curl inclinado con mancuernas', muscle: 'Bíceps',
    cue: 'Baja lentamente para controlar la repetición.',
    how: {
      setup: [
        'Banco a unos 45°.',
        'Siéntate con la espalda y la cabeza apoyadas y una mancuerna en cada mano.',
        'Deja colgar los brazos estirados por detrás de la línea del cuerpo, palmas al frente.',
      ],
      move: [
        'Sube las mancuernas doblando solo los codos, sin adelantarlos.',
        'Aprieta un segundo arriba.',
        'Baja despacio hasta estirar el brazo por completo.',
      ],
      tempo: '1 s subiendo · 3 s bajando',
      feel: 'Frente del brazo, con un estiramiento fuerte abajo.',
      errors: [
        ['Despegar la espalda del banco', 'Espalda y hombros apoyados.'],
        ['Adelantar los codos al subir', 'Los codos apuntan al suelo.'],
        ['Recortar la bajada', 'Estira por completo.'],
      ],
    },
  },
  spider_curl: {
    short: 'Spider curl', g: ['brazos'],
    name: 'Spider curl con mancuernas', alt: 'pecho apoyado en banco inclinado', muscle: 'Bíceps',
    cue: 'Brazos colgando rectos; sube sin mover los codos y aprieta arriba.',
    how: {
      setup: [
        'Banco a unos 45°. Párate detrás del respaldo y recárgate con el pecho sobre él.',
        'La parte de arriba del pecho queda justo en el borde del respaldo; los pies firmes en el suelo.',
        'Una mancuerna en cada mano, brazos colgando rectos hacia el suelo y palmas al frente.',
      ],
      move: [
        'Sube las mancuernas doblando solo los codos; los brazos siguen apuntando al suelo.',
        'Aprieta el bíceps un segundo arriba, con las mancuernas cerca de los hombros.',
        'Baja despacio hasta estirar los brazos por completo.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2–3 s bajando',
      feel: 'Frente del brazo, sobre todo arriba, cuando lo aprietas.',
      errors: [
        ['Despegar el pecho del banco', 'El pecho se queda apoyado; si necesitas impulso, baja el peso.'],
        ['Echar los codos hacia atrás', 'Los codos se quedan quietos, apuntando al suelo.'],
        ['Recortar la bajada', 'Estira por completo en cada repetición.'],
      ],
    },
  },
  spider_curl_z: {
    short: 'Spider curl Z', g: ['brazos'],
    name: 'Spider curl con barra Z', alt: 'pecho apoyado en banco inclinado', muscle: 'Bíceps',
    cue: 'Brazos colgando rectos; sube la barra sin mover los codos y aprieta arriba.',
    how: {
      setup: [
        'Banco a unos 45°. Párate detrás del respaldo y recárgate con el pecho sobre él.',
        'La parte de arriba del pecho queda justo en el borde del respaldo; los pies firmes en el suelo.',
        'Toma la barra Z por la parte inclinada, al ancho de los hombros, con los brazos colgando rectos hacia el suelo.',
      ],
      move: [
        'Sube la barra doblando solo los codos; los brazos siguen apuntando al suelo.',
        'Aprieta el bíceps un segundo arriba, con la barra cerca de la cara.',
        'Baja despacio hasta estirar los brazos por completo.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2–3 s bajando',
      feel: 'Frente del brazo, sobre todo arriba, cuando lo aprietas.',
      errors: [
        ['Despegar el pecho del banco', 'El pecho se queda apoyado; si necesitas impulso, baja el peso.'],
        ['Echar los codos hacia atrás', 'Los codos se quedan quietos, apuntando al suelo.'],
        ['Recortar la bajada', 'Estira por completo en cada repetición.'],
      ],
    },
  },
  curl_predicador: {
    g: ['brazos'],
    name: 'Curl predicador', alt: 'barra Z o recta, en banco predicador', muscle: 'Bíceps',
    cue: 'Brazo pegado al cojín; baja hasta casi estirar, sin rebotar.',
    how: {
      setup: [
        'Ajusta el asiento para que la axila quede justo en el borde de arriba del cojín.',
        'Apoya la parte de atrás de los brazos en el cojín y toma la barra con las palmas hacia arriba, al ancho de los hombros.',
        'Pecho pegado al banco y pies firmes.',
      ],
      move: [
        'Sube la barra doblando solo los codos hasta que los antebrazos queden casi verticales.',
        'Aprieta un segundo arriba.',
        'Baja despacio hasta casi estirar el brazo; frena antes del final para no golpear el codo.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 3 s bajando',
      feel: 'Frente del brazo, sobre todo la parte cercana al codo.',
      errors: [
        ['Despegar los brazos del cojín', 'Los codos se quedan apoyados toda la serie.'],
        ['Soltar la barra abajo', 'Controla el último tramo; ahí es donde el codo se lastima.'],
        ['Levantar la cadera del asiento', 'Baja el peso si necesitas impulso.'],
      ],
    },
  },

  // ---- pierna y glúteo (HYH)
  sentadilla: {
    kind: 'c', g: ['cuadriceps'], noFail: true,
    name: 'Sentadilla con barra', alt: 'en rack con seguros; talones sobre un disco si el tobillo lo pide', muscle: 'Cuádriceps · glúteo',
    cue: 'Baja con control hasta que el muslo quede paralelo; rodillas en la línea de las puntas.',
    how: {
      setup: [
        'Barra en el rack a la altura de la mitad del pecho. Pon los seguros (barras de protección) un poco abajo de donde llegas al bajar.',
        'Métete bajo la barra y apóyala en la parte alta de la espalda, sobre el músculo, no sobre el cuello.',
        'Manos un poco más anchas que los hombros, codos hacia abajo y omóplatos juntos.',
        'Saca la barra con dos pasos cortos hacia atrás. Pies al ancho de los hombros, puntas un poco hacia afuera.',
        'Si el tobillo no te deja bajar con los talones apoyados o te molesta, pon un disco delgado (2.5–5 kg) bajo cada talón.',
      ],
      move: [
        'Toma aire, aprieta el abdomen y baja llevando la cadera atrás y abajo mientras doblas las rodillas.',
        'Baja hasta que el muslo quede paralelo al suelo o un poco más, con todo el pie apoyado.',
        'Sube empujando el suelo con todo el pie; pecho y cadera suben juntos.',
      ],
      tempo: '2–3 s bajando · subida firme',
      breath: 'Toma aire arriba, aguántalo al bajar y suéltalo al pasar la parte difícil de la subida.',
      feel: 'Frente del muslo y glúteos. No debe doler el tobillo ni la rodilla.',
      errors: [
        ['Rodillas hacia adentro al subir', 'Empuja las rodillas hacia afuera, en la línea de las puntas.'],
        ['Levantar los talones', 'Todo el pie apoyado; si se levantan, pon el disco bajo los talones.'],
        ['Que la cadera suba antes que el pecho', 'Sube en bloque; si no puedes, baja el peso.'],
        ['Entrenar sin seguros', 'Siempre con las barras de protección del rack puestas.'],
      ],
    },
  },
  sentadilla_hack: {
    kind: 'c', g: ['cuadriceps'],
    name: 'Sentadilla hack', alt: 'en máquina; si no hay, prensa con los pies altos', muscle: 'Cuádriceps · glúteo',
    cue: 'Pies a media altura de la plataforma; baja profundo sin despegar los talones.',
    how: {
      setup: [
        'Espalda completa pegada al respaldo y hombros debajo de las almohadillas.',
        'Pies al ancho de la cadera, a media altura de la plataforma o un poco más arriba: así el tobillo se dobla menos y trabaja más el glúteo.',
        'Toma las manijas, empuja para subir un poco y quita los seguros.',
      ],
      move: [
        'Baja doblando las rodillas hasta que los muslos queden paralelos a la plataforma o un poco más abajo.',
        'Empuja con todo el pie, sobre todo talón y media planta, hasta casi estirar las piernas.',
        'Al terminar, pon los seguros antes de salir.',
      ],
      tempo: '2–3 s bajando · subida firme',
      feel: 'Frente del muslo y glúteos.',
      errors: [
        ['Despegar los talones', 'Sube los pies en la plataforma.'],
        ['Bloquear las rodillas arriba', 'Deja una pequeña flexión.'],
        ['Despegar la cadera del respaldo abajo', 'Baja solo hasta donde la espalda siga pegada.'],
      ],
    },
  },
  bulgara: {
    kind: 'c', g: ['gluteo', 'cuadriceps'], short: 'Búlgara',
    name: 'Sentadilla búlgara con mancuernas', alt: 'pie de atrás sobre un banco', muscle: 'Glúteo · cuádriceps',
    cue: 'Torso un poco inclinado al frente; baja recto y empuja con el talón de adelante.',
    how: {
      setup: [
        'Banco plano detrás de ti. Una mancuerna en cada mano, brazos a los costados.',
        'Apoya el empeine de un pie sobre el banco y da un paso largo al frente con el otro.',
        'Con el pie de adelante lejos del banco, la rodilla casi no pasa la punta y el tobillo se dobla menos.',
      ],
      move: [
        'Baja recto, doblando la rodilla de adelante, hasta que la rodilla de atrás quede cerca del suelo.',
        'Inclina un poco el torso al frente para cargar más el glúteo.',
        'Sube empujando con el talón y la media planta del pie de adelante.',
        'Haz todas las repeticiones de un lado y luego cambia.',
      ],
      tempo: '2 s bajando · subida firme',
      feel: 'Glúteo y frente del muslo de la pierna de adelante; la de atrás solo te equilibra. Si te molesta el tobillo, baja menos o empieza sin mancuernas.',
      errors: [
        ['Empujar con la pierna de atrás', 'La de atrás descansa; el trabajo es de la de adelante.'],
        ['Rodilla de adelante hacia adentro', 'En la línea de la punta del pie.'],
        ['Pie de adelante muy cerca del banco', 'Aléjalo hasta que al bajar todo el pie siga apoyado.'],
      ],
    },
  },
  patada_polea: {
    g: ['gluteo'], short: 'Patada en polea',
    name: 'Patada de glúteo en polea', alt: 'tobillera en polea baja', muscle: 'Glúteo',
    cue: 'Patea hacia atrás con el glúteo, sin arquear la espalda.',
    how: {
      setup: [
        'Polea en la posición más baja, con tobillera arriba del tobillo, no sobre el hueso.',
        'De frente a la polea, un paso atrás, sosteniéndote de la torre.',
        'Inclina el torso al frente con la espalda recta; la rodilla de apoyo un poco doblada.',
      ],
      move: [
        'Lleva la pierna hacia atrás y un poco hacia afuera, con la rodilla un poco doblada.',
        'Para cuando la pierna quede en línea con el torso y aprieta el glúteo un segundo.',
        'Regresa despacio hasta que el pie quede junto al de apoyo.',
        'Haz todas las repeticiones de un lado y luego cambia.',
      ],
      tempo: '1 s pateando · 1 s pausa · 2 s regresando',
      feel: 'Glúteo de la pierna que patea. Si lo sientes en la espalda baja, sube menos.',
      errors: [
        ['Arquear la espalda para subir más', 'Para cuando la pierna quede en línea con el torso.'],
        ['Girar la cadera', 'Cadera viendo al suelo; el pie no se voltea hacia afuera.'],
        ['Columpiar la pierna', 'Movimiento controlado y pausa arriba.'],
      ],
    },
  },
  abduccion_polea: {
    g: ['gluteo'], short: 'Abducción en polea',
    name: 'Abducción de cadera en polea', alt: 'de pie, tobillera en polea baja; o con liga', muscle: 'Glúteo medio (lado de la cadera)',
    cue: 'Abre la pierna hacia el lado sin inclinar el torso.',
    how: {
      setup: [
        'Polea en la posición más baja, con tobillera arriba del tobillo, no sobre el hueso.',
        'Párate de lado a la polea con la tobillera en la pierna más lejana; el cable cruza frente a tu pierna de apoyo.',
        'Sostente de la torre con la mano más cercana y pon la otra en la cintura.',
      ],
      move: [
        'Abre la pierna hacia el lado, casi recta, con la punta viendo al frente.',
        'Sube hasta donde la cadera no se incline; normalmente es poco recorrido.',
        'Pausa un segundo y regresa despacio hasta cruzar un poco frente a la otra pierna.',
        'Termina todas las repeticiones y cambia de lado.',
      ],
      tempo: '1 s abriendo · 1 s pausa · 2 s regresando',
      feel: 'Lado de la cadera, arriba del bolsillo del pantalón.',
      errors: [
        ['Inclinar el torso hacia el otro lado', 'Torso derecho; sube menos.'],
        ['Girar la punta hacia arriba', 'Punta al frente; si gira, trabaja el frente del muslo.'],
        ['Usar mucho peso', 'Funciona con poco peso y control.'],
      ],
    },
  },
  // ---- pierna
  prensa: {
    kind: 'c', g: ['cuadriceps'],
    name: 'Prensa de pierna', muscle: 'Cuádriceps · glúteo',
    cue: 'Baja hasta 90° de rodilla sin despegar la cadera.',
    how: {
      setup: [
        'Espalda y cadera pegadas al respaldo.',
        'Pies en el centro de la plataforma, al ancho de los hombros, puntas un poco hacia afuera.',
        'Empuja la plataforma y quita los seguros.',
      ],
      move: [
        'Baja la plataforma doblando las rodillas hasta unos 90°, con las rodillas en la dirección de las puntas.',
        'Empuja con todo el pie, sobre todo talón y media planta, hasta casi estirar las piernas.',
        'Al terminar, pon los seguros antes de soltar.',
      ],
      tempo: '2–3 s bajando · empuje firme',
      feel: 'Frente del muslo y glúteos.',
      errors: [
        ['Bloquear las rodillas arriba', 'Deja una pequeña flexión.'],
        ['Que la cadera se despegue abajo', 'Baja solo hasta donde la cadera siga pegada.'],
        ['Rodillas hacia adentro', 'Siguen la línea de las puntas.'],
      ],
    },
  },
  hip_thrust: {
    kind: 'c', g: ['gluteo'],
    name: 'Hip thrust en máquina', alt: 'o con barra y espalda en un banco', muscle: 'Glúteo',
    cue: 'Sube hasta que cadera, hombros y rodillas queden en línea; aprieta arriba.',
    how: {
      setup: [
        'Espalda alta apoyada en el respaldo, justo debajo de los omóplatos.',
        'Cinturón o almohadilla sobre la cadera, no sobre el abdomen.',
        'Pies al ancho de la cadera, a una distancia en la que arriba las espinillas queden verticales.',
      ],
      move: [
        'Aprieta el abdomen y mete un poco la pelvis, como si acercaras el ombligo a las costillas.',
        'Empuja con los talones y sube la cadera hasta que el torso quede paralelo al piso.',
        'Aprieta los glúteos un segundo arriba y baja controlado sin tocar el piso.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2 s bajando',
      feel: 'Glúteos. Si lo sientes en la espalda baja, estás arqueando de más; si lo sientes en el frente del muslo, aleja los pies.',
      errors: [
        ['Arquear la espalda baja arriba', 'Barbilla un poco abajo y costillas cerradas; la cadera termina en línea, no más alto.'],
        ['Empujar con la punta del pie', 'El peso va en los talones.'],
        ['Subir con rebote', 'Pausa arriba en cada repetición.'],
      ],
    },
  },
  ext_cuadriceps: {
    g: ['cuadriceps'],
    name: 'Extensión de cuádriceps', muscle: 'Cuádriceps',
    cue: 'Pausa arriba con la pierna estirada; baja lento.',
    how: {
      setup: [
        'Ajusta el respaldo para que la rodilla quede alineada con el eje de la máquina.',
        'Rodillo sobre la parte baja de la espinilla, arriba del tobillo.',
        'Agárrate de las manijas del asiento.',
      ],
      move: [
        'Estira las piernas por completo.',
        'Aprieta un segundo arriba.',
        'Baja en 2–3 segundos hasta que las rodillas queden un poco más dobladas que 90°.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2–3 s bajando',
      feel: 'Frente del muslo.',
      errors: [
        ['Dejar caer el peso', 'Controla la bajada.'],
        ['Despegar la cadera', 'Sostente de las manijas.'],
        ['Patear con impulso', 'Sube con control.'],
      ],
    },
  },
  curl_femoral: {
    g: ['femoral'],
    name: 'Curl femoral', alt: 'acostada o sentada', muscle: 'Femoral (parte de atrás del muslo)',
    cue: 'Cadera pegada al banco; sube y baja controlado.',
    how: {
      setup: [
        'Acostada: boca abajo con las rodillas justo fuera del borde del banco. Sentada: alinea la rodilla con el eje de la máquina.',
        'Rodillo justo arriba de los talones, sin apretar el tobillo.',
        'Agárrate de las manijas.',
      ],
      move: [
        'Lleva los talones hacia los glúteos.',
        'Aprieta un segundo.',
        'Baja despacio hasta casi estirar las piernas.',
      ],
      tempo: '1 s subiendo · 1 s pausa · 2–3 s bajando',
      feel: 'Parte de atrás del muslo.',
      errors: [
        ['Levantar la cadera del banco', 'Cadera pegada; si se levanta, baja el peso.'],
        ['Soltar la bajada', 'La bajada dura el doble.'],
        ['Mover con impulso', 'Movimiento controlado.'],
      ],
    },
  },
  talones: {
    g: ['pantorrilla'],
    name: 'Elevación de talones en máquina', muscle: 'Pantorrilla',
    cue: 'Pausa arriba y baja despacio.',
    how: {
      setup: [
        'Hombros debajo de las almohadillas.',
        'Punta de los pies en el borde de la plataforma, talones al aire.',
        'Rodillas estiradas sin bloquear.',
      ],
      move: [
        'Baja los talones hasta sentir el estiramiento en la pantorrilla y espera 1–2 s.',
        'Sube sobre las puntas lo más alto que puedas.',
        'Pausa arriba y vuelve a bajar despacio.',
      ],
      tempo: '1 s subiendo · 1 s arriba · 2 s bajando · 1–2 s abajo',
      feel: 'Pantorrilla.',
      errors: [
        ['Rebotar abajo', 'Pausa en el estiramiento.'],
        ['Doblar las rodillas para ayudarte', 'Rodillas quietas.'],
        ['Recortar el recorrido', 'Sube y baja por completo.'],
      ],
    },
  },

  // ---- abdomen
  crunch_polea: {
    g: ['abdomen'],
    name: 'Crunch en polea alta', alt: 'con cuerda', muscle: 'Abdomen',
    cue: 'Si pasas de 15 reps, sube el peso. Flexiona el tronco; no tires del cuello.',
    how: {
      setup: [
        'Polea alta con cuerda.',
        'Arrodíllate frente a la polea, toma la cuerda y lleva los extremos a los lados de la cabeza.',
        'Cadera alta, sin sentarte en los talones.',
      ],
      move: [
        'Enrolla el tronco llevando los codos hacia los muslos, como si quisieras juntar costillas y cadera.',
        'La cadera no se mueve; solo se dobla la columna.',
        'Sube despacio hasta estirar el abdomen.',
      ],
      tempo: '1 s bajando · 1 s pausa · 2 s subiendo',
      breath: 'Suelta todo el aire al enrollarte.',
      feel: 'Abdomen.',
      errors: [
        ['Sentarte sobre los talones', 'Cadera alta y quieta.'],
        ['Jalar con los brazos', 'Los brazos solo sostienen la cuerda junto a la cabeza.'],
        ['Doblar desde la cadera', 'Enrolla la columna; no inclines el torso entero.'],
      ],
    },
  },
  elev_piernas: {
    g: ['abdomen'],
    load: 'none', name: 'Elevación de rodillas en silla', alt: 'estación con respaldo y apoyabrazos (silla del capitán)', muscle: 'Abdomen bajo',
    cue: 'Evita balancearte; elige la variante controlable.',
    how: {
      setup: [
        'Espalda pegada al respaldo, antebrazos sobre los apoyos y manos en las manijas.',
        'Hombros abajo, lejos de las orejas, y piernas colgando quietas.',
      ],
      move: [
        'Sube las rodillas hacia el pecho.',
        'Al final enrolla la pelvis hacia arriba, como si llevaras las rodillas a la cara.',
        'Baja despacio hasta estirar las piernas, sin columpiarte.',
      ],
      tempo: '1 s subiendo · 2 s bajando',
      feel: 'Abdomen bajo.',
      errors: [
        ['Columpiarte', 'Detente un momento abajo antes de subir.'],
        ['Subir las piernas sin enrollar la pelvis', 'El trabajo está en el último tramo.'],
        ['Hundir los hombros', 'Empuja hacia abajo para quedar firme.'],
      ],
    },
  },
  plancha: {
    load: 'none', g: ['abdomen'],
    name: 'Plancha', alt: 'sobre antebrazos', muscle: 'Abdomen · core',
    cue: 'Cuerpo en línea recta de la cabeza a los talones; aprieta glúteos y abdomen.',
    how: {
      setup: [
        'Antebrazos en el suelo, codos justo debajo de los hombros.',
        'Empieza de rodillas para acomodarte y luego estira las piernas, con las puntas de los pies apoyadas.',
        'Pies al ancho de la cadera; mirada al suelo, un poco adelante de las manos.',
      ],
      move: [
        'Aprieta glúteos y abdomen como si fueran a darte un golpe en el estómago.',
        'Lleva el ombligo hacia la columna y mete un poco la pelvis.',
        'Sostén la posición respirando corto, sin soltar el abdomen.',
      ],
      tempo: 'Sostener el tiempo indicado',
      breath: 'Respira corto y constante; no aguantes el aire.',
      feel: 'Todo el abdomen y la parte de abajo de la espalda trabajando juntas, sin dolor de espalda.',
      errors: [
        ['Hundir la cadera', 'Si se te cae, aprieta glúteos o corta la serie.'],
        ['Subir la cadera', 'Una línea recta, no una montaña.'],
        ['Contar segundos con mala forma', 'Cuando ya no puedas mantener la línea, termina la serie.'],
      ],
    },
  },

  // ---- cardio
  eliptica: {
    name: 'Elíptica', muscle: 'Cardio',
    cue: 'Ritmo moderado: debes poder hablar en frases cortas. Empuja con las piernas, no con los brazos.',
    how: {
      setup: [
        'Súbete con la máquina detenida, un pie en cada pedal, y toma las manijas móviles.',
        'Elige una resistencia con la que puedas hablar en frases cortas.',
      ],
      move: [
        'Pedalea hacia adelante con todo el pie apoyado en el pedal.',
        'Cuerpo derecho y abdomen firme; los brazos acompañan y las piernas hacen el trabajo.',
        'Mantén el ritmo constante; si te cuesta hablar, baja la resistencia.',
      ],
      tempo: 'Ritmo constante',
      breath: 'Respiración acelerada pero controlada.',
      feel: 'Piernas y glúteos; el pulso sube.',
      errors: [
        ['Pararte de puntas', 'Todo el pie en el pedal, talón incluido.'],
        ['Recargarte en las manijas', 'Cuerpo derecho; las manos solo acompañan.'],
        ['Ir tan rápido que no puedas hablar', 'Debe ser moderado.'],
      ],
    },
  },
  bici: {
    name: 'Bicicleta', muscle: 'Cardio',
    cue: 'Debes poder hablar en frases cortas.',
    how: {
      setup: [
        'Ajusta el asiento: con el pedal abajo, la rodilla queda casi estirada.',
        'Manubrio a una altura cómoda, espalda neutra.',
      ],
      move: [
        'Pedalea a ritmo constante con resistencia moderada.',
        'Termina con 1–2 minutos suaves.',
      ],
      tempo: 'Ritmo constante',
      breath: 'Respiración acelerada pero controlada.',
      feel: 'Piernas; el pulso sube.',
      errors: [
        ['Asiento muy bajo', 'Molesta las rodillas; súbelo.'],
        ['Tanta resistencia que el cuerpo rebota', 'Baja la resistencia.'],
      ],
    },
  },
};

// Rutina de HYH (diseñada con su cuestionario del 14 dic 2026): 6 días, lunes a sábado; domingo descanso.
// Prioridad: fuerza con básicos al inicio de cada sesión (pocas repeticiones, descanso largo),
// luego glúteo y pierna; abdomen 3 veces; torso 3 días para fuerza y postura.
// Sin peso muerto (no le gusta) y sin saltos ni impacto (molestia de tobillo).
const DAYS = [
  {
    title: 'Pierna · sentadilla', focus: 'Fuerza · cuádriceps · femoral · abdomen',
    items: [
      { ex: 'sentadilla', sets: 4, reps: [5, 7], rest: '3 min', restSec: 180 },
      { ex: 'prensa', sets: 3, reps: [8, 12], rest: '2 min', restSec: 120, cue: 'Pies a media altura o un poco arriba de la plataforma: el tobillo se dobla menos y trabaja más el glúteo.' },
      { ex: 'ext_cuadriceps', sets: 3, reps: [10, 15], rest: '60–90 s', restSec: 75 },
      { ex: 'curl_femoral', sets: 3, reps: [10, 12], rest: '90 s', restSec: 90 },
      { ex: 'crunch_polea', sets: 3, reps: [10, 15], rest: '60 s', restSec: 60 },
      { ex: 'plancha', sets: 2, reps: [30, 45], unit: 's', rest: '60 s', restSec: 60 },
    ],
  },
  {
    title: 'Torso · empuje', focus: 'Fuerza · pecho · espalda · hombro',
    items: [
      { ex: 'press_banca', sets: 4, reps: [5, 7], rest: '3 min', restSec: 180 },
      { ex: 'remo_sentado', sets: 4, reps: [6, 8], rest: '2–3 min', restSec: 150 },
      { ex: 'press_hombro', sets: 3, reps: [8, 10], rest: '2 min', restSec: 120, cue: 'Con mancuernas o en máquina. Baja hasta que las manos queden a la altura de las orejas.' },
      { ex: 'elev_laterales', sets: 3, reps: [12, 15], rest: '60 s', restSec: 60 },
      { ex: 'face_pull', sets: 3, reps: [12, 15], rest: '60 s', restSec: 60 },
    ],
    cardio: { ex: 'eliptica', text: 'Opcional: 15–20 min moderados al terminar', short: 'Elíptica opcional' },
  },
  {
    title: 'Glúteo · hip thrust', focus: 'Fuerza de glúteo · femoral · abdomen',
    items: [
      { ex: 'hip_thrust', sets: 4, reps: [6, 8], rest: '2–3 min', restSec: 150 },
      { ex: 'bulgara', sets: 3, reps: [8, 10], perSide: true, rest: '90 s', restSec: 90 },
      { ex: 'curl_femoral', sets: 3, reps: [10, 12], rest: '90 s', restSec: 90 },
      { ex: 'patada_polea', sets: 3, reps: [12, 15], perSide: true, rest: 'Sin descanso', restSec: 0, pair: true, cue: 'Deja la tobillera puesta: termina la patada y pasa directo a la abducción con la misma pierna.' },
      { ex: 'abduccion_polea', sets: 3, reps: [12, 15], perSide: true, rest: '60 s', restSec: 60 },
      { ex: 'elev_piernas', sets: 3, reps: [8, 12], rest: '60 s', restSec: 60 },
    ],
  },
  {
    title: 'Torso · tirón', focus: 'Fuerza · espalda · pecho · brazos',
    items: [
      { ex: 'jalon', sets: 4, reps: [6, 8], rest: '2–3 min', restSec: 150 },
      { ex: 'press_plano', sets: 3, reps: [8, 10], rest: '2 min', restSec: 120 },
      { ex: 'remo_polea_una', sets: 3, reps: [10, 12], perSide: true, rest: '60–90 s', restSec: 75 },
      { ex: 'apertura_baja', sets: 3, reps: [12, 15], rest: '60 s', restSec: 60 },
      { ex: 'lat_polea', sets: 3, reps: [12, 15], perSide: true, rest: '60 s', restSec: 60 },
      { ex: 'curl_polea', sets: 3, reps: [10, 12], rest: 'Sin descanso', restSec: 0, pair: true },
      { ex: 'ext_triceps', sets: 3, reps: [10, 15], rest: '60–90 s', restSec: 75 },
    ],
    cardio: { ex: 'bici', text: 'Opcional: 15–20 min moderados al terminar', short: 'Bici opcional' },
  },
  {
    title: 'Pierna · volumen', focus: 'Sentadilla · glúteo · femoral · tobillo',
    items: [
      { ex: 'sentadilla', sets: 4, reps: [8, 10], rest: '2–3 min', restSec: 150, cue: 'Más ligera que el lunes (unos 10–15 % menos) y con pausa de 1 s abajo, sin rebotar.' },
      { ex: 'hip_thrust', sets: 3, reps: [10, 12], rest: '90 s', restSec: 90, cue: 'Hoy más repeticiones: menos peso que el miércoles y pausa de 1 s arriba.' },
      { ex: 'curl_femoral', sets: 4, reps: [10, 12], rest: '90 s', restSec: 90 },
      { ex: 'ext_cuadriceps', sets: 3, reps: [12, 15], rest: '60–90 s', restSec: 75 },
      { ex: 'abduccion_polea', sets: 3, reps: [15, 20], perSide: true, rest: '45 s', restSec: 45 },
      { ex: 'talones', sets: 3, reps: [12, 15], rest: '60 s', restSec: 60, cue: 'Bien para el tobillo después de una torcedura: sube y baja despacio, sin rebotar, con todo el rango que no moleste.' },
    ],
  },
  {
    title: 'Torso + abdomen', focus: 'Pecho superior · espalda · hombro · core',
    items: [
      { ex: 'press_inclinado_barra', sets: 4, reps: [6, 8], rest: '2–3 min', restSec: 150 },
      { ex: 'jalon_cerrado', sets: 3, reps: [8, 12], rest: '2 min', restSec: 120 },
      { ex: 'remo_ancho', sets: 3, reps: [10, 12], rest: '90 s', restSec: 90 },
      { ex: 'elev_laterales', sets: 3, reps: [12, 15], rest: '60 s', restSec: 60 },
      { ex: 'curl_cuerda', sets: 2, reps: [10, 15], rest: 'Sin descanso', restSec: 0, pair: true },
      { ex: 'ext_sobre_cabeza', sets: 2, reps: [10, 15], rest: '60 s', restSec: 60 },
      { ex: 'crunch_polea', sets: 3, reps: [10, 15], rest: '60 s', restSec: 60 },
      { ex: 'plancha', sets: 2, reps: [30, 45], unit: 's', rest: '60 s', restSec: 60 },
    ],
    cardio: { ex: 'eliptica', text: 'Opcional: 15–20 min moderados al terminar', short: 'Elíptica opcional' },
  },
];

// subtítulo del Plan
const PLAN_FOCUS = 'Fuerza primero · glúteo y pierna';

// grupos para el volumen semanal (g en EXERCISES)
const GROUPS = [
  ['gluteo', 'Glúteo'], ['cuadriceps', 'Cuádriceps'], ['femoral', 'Femoral'], ['abdomen', 'Abdomen'],
  ['espalda', 'Espalda'], ['pecho', 'Pecho'], ['hombro', 'Hombro'], ['brazos', 'Brazos'],
];
const VOLUME_RANGE = [10, 20];
const VOLUME_NOTE = 'La sentadilla y la prensa también trabajan glúteo, pero aquí cuentan solo para cuádriceps: el glúteo recibe más de lo que marca. Los remos también trabajan la parte de atrás del hombro.';

// fila diaria opcional (no cuenta como serie)
const EXTRA = { name: 'Caminata', text: '20–30 min a paso ligero, opcional' };

const RULES = {
  warmup: '5 min de elíptica o bici suave y 2–3 series ligeras del primer ejercicio, subiendo el peso poco a poco. No cuentan como series efectivas.',
  execution: 'El primer ejercicio de cada día es de fuerza: pocas repeticiones, peso alto y descanso largo; deja 1–2 repeticiones en reserva y, con barra, nunca llegues al fallo. En los demás, la última serie puede ir hasta que ya no puedas sacar otra con buena técnica. Detén cualquier movimiento que cause dolor agudo.',
  firstWeeks: 'Escoge pesos con los que te sobren 2–3 repeticiones y aprende bien la sentadilla, el press de banca y el hip thrust. Anota todo: desde la semana 3 ya tienes con qué comparar.',
  progression: 'Doble progresión: el rango es el mínimo, no un tope. Cuando completes el máximo del rango en todas las series con técnica limpia, sube el peso (unos 2.5 kg en barra e hip thrust; el siguiente disco o mancuerna en los demás) y vuelve al mínimo del rango.',
  superset: 'Haz una serie de cada ejercicio seguidas, sin descanso entre ellas, y descansa al terminar las dos.',
  ankle: 'Nada de saltos ni cuerda. En la sentadilla, un disco delgado bajo los talones si el tobillo no da; en la prensa, pies un poco más arriba en la plataforma. Si algo molesta el tobillo, baja el rango o el peso y avisa para cambiar el ejercicio.',
  stall: 'Si un ejercicio no mejora peso ni repeticiones en 2–3 semanas, revisa sueño y comida antes de cambiarlo. Si se estancan varios a la vez, toca una semana de descarga.',
  deload: 'Cada 6–8 semanas, o si te sientes cansada todo el tiempo: una semana con la mitad de las series y el mismo peso.',
  cardio: 'Opcional y sin impacto: 15–20 min de elíptica o bici a ritmo moderado al terminar los días de torso. En la elíptica empuja con las piernas, no con los brazos.',
  extra: 'Caminar suma sin quitarte energía para la siguiente sesión: 20–30 min a paso ligero cuando puedas. Si el tobillo molesta, cámbialo por bici.',
  measure: 'Tu fuerza se ve aquí mismo: los pesos de los básicos subiendo semana a semana. Para el cuerpo, cintura y cadera cada 2 semanas y fotos cada mes con la misma luz.',
};
