/*
 * Guion de la escena 2 (dentro de la casa de Oshun).
 *
 * Cada nodo describe un momento de la conversación:
 *  - speaker:   quién habla por defecto ('oshun' | 'diosa')
 *  - lines:     textos que se escriben en orden. Pueden ser strings o
 *               { text, speaker, kind } para cambiar de hablante o de estilo.
 *               Se pueden usar {name}, {answer} y {question}.
 *  - options:   respuestas del jugador → { label, next } | { label, potion, next } | { label, end: true }
 *  - input:     en lugar de opciones, el jugador escribe una pregunta → { next }
 *  - possessed: Oshun está poseída por la diosa
 *  - shake:     la posesión tiembla (la diosa intenta escaparse)
 */

export const START_NODE = 'intro';

export const SCRIPT = {
    intro: {
        speaker: 'oshun',
        lines: [
            'Adelante, {name}. Te estaba esperando.',
            'Me llamo Oshun, aunque si llegaste hasta acá, ya debés saber quién soy.',
        ],
        options: [
            { label: '¿Cómo sabés mi nombre?', next: 'comoSabes' },
            { label: 'Sí, sé quién sos.', next: 'deseo' },
        ],
    },
    comoSabes: {
        speaker: 'oshun',
        lines: [
            'Sé muchas cosas, {name}.',
            'Tu nombre es, por lejos, la menos interesante.',
        ],
        options: [
            { label: 'Eso es... inquietante.', next: 'don' },
            { label: 'Bueno...', next: 'deseo' },
        ],
    },
    don: {
        speaker: 'oshun',
        lines: [
            'No te asustes.',
            'En mi familia, el don de la visión y la sanación pasa de generación en generación.',
        ],
        options: [
            { label: 'Increíble.', next: 'deseo' },
        ],
    },
    deseo: {
        speaker: 'oshun',
        lines: ['¿Y qué te trae por acá esta noche?'],
        options: [
            { label: 'Necesito ayuda con un problema.', next: 'problema' },
            { label: 'Quiero conocer mi futuro.', next: 'reglas' },
        ],
    },
    problema: {
        speaker: 'oshun',
        lines: ['Contame.'],
        options: [
            { label: 'Siento que alguien quiere hacerme daño.', potion: 'proteccion', next: 'masAlgo' },
            { label: 'Tengo unas migrañas horribles que no se me van.', potion: 'dolor', next: 'masAlgo' },
            { label: 'No logro encontrar el amor verdadero.', potion: 'amor', next: 'masAlgo' },
            { label: 'Con mi pareja estamos buscando un bebé...', potion: 'fertilidad', next: 'masAlgo' },
        ],
    },
    masAlgo: {
        speaker: 'oshun',
        lines: ['¿Necesitás algo más?'],
        options: [
            { label: 'Sí, quisiera conocer mi futuro.', next: 'reglas' },
            { label: 'No, gracias. Con esto es más que suficiente.', next: 'despedida' },
        ],
    },
    reglas: {
        speaker: 'oshun',
        lines: [
            'Muy bien. Primero, tenés que conocer las reglas.',
            'Voy a dejar que la diosa Oshun me posea, para que me ayude a ver tu futuro.',
        ],
        options: [
            { label: '¿Poseída, dijiste?', next: 'reglas2' },
        ],
    },
    reglas2: {
        speaker: 'oshun',
        lines: [
            'Así es. Vas a poder hacerle tres preguntas, y solo se responden con sí o no.',
            'Una vez que empecemos, no vas a poder irte hasta que termine la sesión.',
        ],
        options: [
            { label: 'Entendido.', next: 'reglas3' },
        ],
    },
    reglas3: {
        speaker: 'oshun',
        lines: [
            'Y lo más importante: pase lo que pase, no le hables a la deidad. No es de fiar.',
            '¿Comenzamos?',
        ],
        options: [
            { label: 'Em... s-sí.', next: 'pregunta1' },
        ],
    },
    pregunta1: {
        speaker: 'diosa',
        possessed: true,
        lines: ['Preguntame lo que quieras, {name}.'],
        input: { next: 'pregunta2' },
    },
    pregunta2: {
        speaker: 'diosa',
        possessed: true,
        lines: [
            { text: '«{question}»', kind: 'echo' },
            '{answer}.',
            '¿Qué más querés saber?',
        ],
        input: { next: 'pregunta3' },
    },
    pregunta3: {
        speaker: 'diosa',
        possessed: true,
        shake: true,
        lines: [
            { text: '«{question}»', kind: 'echo' },
            '{answer}.',
            '...',
            '¡Escuchame, no tengo mucho tiempo! ¡Necesito que me ayudes!',
        ],
        options: [
            { label: '¡No entiendo! ¿Qué pasa? ¿Y mi última pregunta?', next: 'auxilio' },
        ],
    },
    auxilio: {
        speaker: 'diosa',
        possessed: true,
        shake: true,
        lines: [
            '¡Olvidate de la pregunta!',
            'Hace generaciones que estas brujas me hechizaron. ¡Soy su esclava!',
        ],
        options: [
            { label: '¡Por Dios!', next: 'expulsion' },
        ],
    },
    expulsion: {
        speaker: 'diosa',
        possessed: true,
        shake: true,
        lines: [
            'Por favor... ya me está empujando fuera de su cuerpo. Tenés qu—',
            { text: '...', speaker: 'oshun' },
        ],
        options: [
            { label: '¡Esperá!', next: 'regreso' },
        ],
    },
    regreso: {
        speaker: 'oshun',
        lines: [
            'Uf, qué cansancio. Esta magia me deja sin fuerzas.',
            'No te preocupes por la diosa, a veces delira.',
            '¿Conseguiste lo que buscabas?',
        ],
        options: [
            { label: 'Sí.', next: 'despedida' },
            { label: 'No.', next: 'lastima' },
        ],
    },
    despedida: {
        speaker: 'oshun',
        lines: [
            'Me alegro, entonces.',
            'Ahora, si no te molesta, debo descansar. Fue un placer, {name}. Nos vemos pronto.',
        ],
        options: [
            { label: 'Muchas gracias por todo. Hasta luego.', end: true },
        ],
    },
    lastima: {
        speaker: 'oshun',
        lines: [
            'Qué lástima. Uno no siempre consigue lo que quiere.',
            'Ahora debo pedirte que te vayas: es tarde y estoy agotada. Fue un placer, {name}.',
        ],
        options: [
            { label: 'Muchas gracias por todo. Hasta luego.', end: true },
        ],
    },
};

export const POTIONS = {
    proteccion: {
        name: 'Pócima de protección',
        text: 'Tenés que andar con mucho cuidado. Rociá tu almohada con esta pócima todas las noches y nadie va a poder lastimarte.',
    },
    dolor: {
        name: 'Pócima para los dolores',
        text: 'Nada que un poco de roble y sangre de rana no puedan curar. Tomá esta pócima: mañana vas a empezar a sentirte mejor.',
    },
    amor: {
        name: 'Pócima de amor',
        text: 'Eso ya no va a ser un problema. Lavate el pelo con esta pócima y tu otra mitad no va a tardar en aparecer.',
    },
    fertilidad: {
        name: 'Pócima de fertilidad',
        text: 'No se diga más, acá tenés. Con un trago antes de dormir debería bastar.',
    },
};

export const FUTURE_ANSWERS = [
    'Sí',
    'No',
    'Nunca',
    'Por supuesto',
    'Jamás',
    'Sin ninguna duda',
];

/** Reemplaza {name}, {answer} y {question} en un texto del guion. */
export const fillTemplate = (text, context) =>
    text.replace(/\{(\w+)\}/g, (match, key) => (context[key] ?? match));

/** Respuesta al azar del oráculo, evitando repetir la anterior. */
export const getFutureAnswer = (previous) => {
    const pool = FUTURE_ANSWERS.filter((answer) => answer !== previous);
    return pool[Math.floor(Math.random() * pool.length)];
};
