import React, {useEffect, useMemo, useRef, useState} from 'react';
import {SCRIPT, START_NODE, POTIONS, fillTemplate, getFutureAnswer} from '../../Utils/Data';
import {useAmbientSound} from '../../Utils/hooks';
import Typewriter from '../Typewriter/Typewriter';
import OshunPoseida from '../../Images/vieja-vision.png';
import Oshun from '../../Images/vieja-mesa.png';
import Diosa from '../../Images/diosa.png';
import pocimaProteccion from '../../Images/pocionproteccion.png';
import pocimaDolor from '../../Images/pociondolor.png';
import pocimaAmor from '../../Images/pocionamor.png';
import pocimaFertilidad from '../../Images/pocionfertilidad.png';
import ambient from '../../Audio/inside.mp3';
import './style.css';
import './style-mobile.css';

const POTION_IMAGES = {
    proteccion: pocimaProteccion,
    dolor: pocimaDolor,
    amor: pocimaAmor,
    fertilidad: pocimaFertilidad,
};

const SPEAKER_NAMES = {
    oshun: 'Oshun',
    diosa: 'La diosa',
};

function PotionModal({potion, onSave}) {
    const buttonRef = useRef(null);

    useEffect(() => {
        buttonRef.current && buttonRef.current.focus();
    }, []);

    return (
        <div className="potion-overlay anim-fade-in">
            <div
                className="popup-pocima anim-zoom-in"
                role="dialog"
                aria-modal="true"
                aria-labelledby="potion-title"
                aria-describedby="potion-text"
            >
                <h2 id="potion-title" className="popup-pocima__eyebrow">Nueva pócima obtenida</h2>
                <div className="popup-pocima__image">
                    <img src={POTION_IMAGES[potion.id]} alt="" />
                </div>
                <h3 className="popup-pocima__name">{potion.name}</h3>
                <p id="potion-text" className="popup-pocima__text">{potion.text}</p>
                <button ref={buttonRef} type="button" className="popup-pocima__button" onClick={onSave}>
                    Guardar
                </button>
            </div>
        </div>
    );
}

function Scene2({name, muted, handleSalir}) {
    useAmbientSound(ambient, muted);

    const [nodeId, setNodeId] = useState(START_NODE);
    const [ready, setReady] = useState(false);
    const [skipSignal, setSkipSignal] = useState(0);
    const [potion, setPotion] = useState(null);
    const [questionDraft, setQuestionDraft] = useState('');
    const [lastQuestion, setLastQuestion] = useState('');
    const [answer, setAnswer] = useState('');

    const node = SCRIPT[nodeId];

    const lines = useMemo(() => {
        const context = {name, answer, question: lastQuestion};
        return node.lines.map((line) => {
            const data = typeof line === 'string' ? {text: line} : line;
            return {
                ...data,
                speaker: data.speaker || node.speaker,
                text: fillTemplate(data.text, context),
            };
        });
    }, [node, name, answer, lastQuestion]);

    const goTo = (next) => {
        setReady(false);
        setNodeId(next);
    };

    const handleOption = (option) => {
        if (option.end) {
            handleSalir();
        } else if (option.potion) {
            setPotion({...POTIONS[option.potion], id: option.potion, next: option.next});
        } else {
            goTo(option.next);
        }
    };

    const handleSavePotion = () => {
        const next = potion.next;
        setPotion(null);
        goTo(next);
    };

    const handleAsk = (event) => {
        event.preventDefault();
        const question = questionDraft.trim();
        if (!question) return;
        setLastQuestion(question);
        setAnswer((previous) => getFutureAnswer(previous));
        setQuestionDraft('');
        goTo(node.input.next);
    };

    // Clic en cualquier parte mientras habla: completar el texto.
    const handleSkip = () => {
        if (!ready) setSkipSignal((value) => value + 1);
    };

    const possessed = !!node.possessed;
    const isGoddess = node.speaker === 'diosa';
    const showOptions = ready && !potion && node.options;
    const showInput = ready && !potion && node.input;

    return (
        <div className={`scene-2 ${possessed ? 'is-possessed' : ''}`}>
            <main className="anim-fade-in" onClick={handleSkip}>
                {possessed && <div className="possession-flash" aria-hidden="true" />}

                {possessed ? (
                    <div className="oshunposeida-scene-2 anim-slide-in-up">
                        <img
                            src={OshunPoseida}
                            className={node.shake ? 'anim-tremble' : undefined}
                            alt="Oshun, poseída por la diosa"
                        />
                    </div>
                ) : (
                    <>
                        <div className="oshun-scene-2 anim-fade-in">
                            <img src={Oshun} alt="Oshun, sentada en su mesa con velas" />
                        </div>
                        <div className="diosa-scene-2">
                            <img src={Diosa} alt="" />
                        </div>
                    </>
                )}

                <section className="scene-2-textblock-oshun" aria-label="Diálogo">
                    <span key={node.speaker} className={`speaker-tag speaker-tag--${node.speaker} anim-fade-in`}>
                        {SPEAKER_NAMES[node.speaker]}
                    </span>
                    <Typewriter key={nodeId} lines={lines} skipSignal={skipSignal} onDone={() => setReady(true)} />
                </section>

                <div className={`scene-2-user-card ${isGoddess ? 'scene-2-user-card--goddess' : ''}`}>
                    {!ready && (
                        <span className="waiting-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                    )}

                    {showOptions && (
                        <ul className="answer-user" key={nodeId}>
                            {node.options.map((option, index) => (
                                <li key={option.label}>
                                    <button
                                        type="button"
                                        className="answer-option anim-fade-in-up"
                                        style={{animationDelay: `${index * 110}ms`}}
                                        onClick={() => handleOption(option)}
                                    >
                                        <span className="answer-option__marker" aria-hidden="true">—</span>
                                        {option.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}

                    {showInput && (
                        <form className="future-form anim-fade-in-up" key={nodeId} onSubmit={handleAsk}>
                            <label htmlFor="futureInput" className="future-form__label">
                                Tu pregunta
                            </label>
                            <div className="future-form__field">
                                <input
                                    id="futureInput"
                                    type="text"
                                    value={questionDraft}
                                    onChange={(event) => setQuestionDraft(event.target.value)}
                                    placeholder="Algo que se responda con sí o no…"
                                    autoComplete="off"
                                    maxLength={90}
                                    autoFocus
                                />
                            </div>
                            <button type="submit" className="future-form__submit" disabled={!questionDraft.trim()}>
                                Preguntar <span aria-hidden="true">→</span>
                            </button>
                        </form>
                    )}
                </div>
            </main>

            {potion && <PotionModal potion={potion} onSave={handleSavePotion} />}
        </div>
    );
}

export default Scene2;
