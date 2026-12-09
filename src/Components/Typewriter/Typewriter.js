import React, {useEffect, useRef, useState} from 'react';
import {usePrefersReducedMotion} from '../../Utils/hooks';
import './style.css';

const CHAR_DELAY = 32;
const LINE_PAUSE = 450;
const START_DELAY = 500;

// Pausas extra después de la puntuación, para que el texto "respire".
const pauseAfter = (char) => {
    if ('.!?…—'.includes(char)) return 240;
    if (',:;'.includes(char)) return 120;
    return 0;
};

/**
 * Escribe las líneas letra por letra, una después de la otra.
 * - El texto completo ya ocupa su lugar (invisible), así el layout no salta.
 * - Cambiar `skipSignal` muestra todo de golpe.
 * - Con "reducir movimiento" activado, el texto aparece directamente.
 */
function Typewriter({lines, onDone, skipSignal = 0}) {
    const reducedMotion = usePrefersReducedMotion();
    const [position, setPosition] = useState({line: 0, char: 0});
    const [started, setStarted] = useState(false);
    const initialSkip = useRef(skipSignal);
    const doneRef = useRef(false);
    const onDoneRef = useRef(onDone);
    onDoneRef.current = onDone;

    const finished = position.line >= lines.length;

    const finish = () => setPosition({line: lines.length, char: 0});

    // Delay inicial antes de empezar a escribir
    useEffect(() => {
        if (reducedMotion) {
            finish();
            return undefined;
        }
        const timer = setTimeout(() => setStarted(true), START_DELAY);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reducedMotion]);

    // Saltear la animación
    useEffect(() => {
        if (skipSignal !== initialSkip.current) finish();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [skipSignal]);

    // Avance letra por letra
    useEffect(() => {
        if (!started || finished) return undefined;

        const current = lines[position.line];
        const text = current.text;

        // Las líneas "eco" (la pregunta del jugador) aparecen enteras.
        if (current.kind === 'echo' && position.char < text.length) {
            setPosition({line: position.line, char: text.length});
            return undefined;
        }

        let delay;
        let next;
        if (position.char < text.length) {
            delay = CHAR_DELAY + pauseAfter(text[position.char - 1]);
            next = {line: position.line, char: position.char + 1};
        } else {
            delay = LINE_PAUSE;
            next = {line: position.line + 1, char: 0};
        }

        const timer = setTimeout(() => setPosition(next), delay);
        return () => clearTimeout(timer);
    }, [started, finished, position, lines]);

    useEffect(() => {
        if (finished && !doneRef.current) {
            doneRef.current = true;
            onDoneRef.current && onDoneRef.current();
        }
    }, [finished]);

    return (
        <div className="typewriter">
            {/* Lectores de pantalla: el texto completo, una sola vez */}
            <div className="sr-only" aria-live="polite">
                {lines.map((line) => line.text).join(' ')}
            </div>

            <div aria-hidden="true">
                {lines.map((line, index) => {
                    const visibleChars =
                        index < position.line ? line.text.length : index === position.line ? position.char : 0;
                    const typing = !finished && index === position.line && started;

                    return (
                        <p
                            key={index}
                            className={[
                                'dialog-line',
                                `dialog-line--${line.speaker}`,
                                line.kind ? `dialog-line--${line.kind}` : '',
                                typing ? 'is-typing' : '',
                            ].join(' ')}
                        >
                            <span className="dialog-line__typed">{line.text.slice(0, visibleChars)}</span>
                            <span className="dialog-line__ghost">{line.text.slice(visibleChars)}</span>
                        </p>
                    );
                })}
            </div>
        </div>
    );
}

export default Typewriter;
