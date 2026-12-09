import React, {useCallback, useEffect, useRef, useState} from 'react';
import Home from './Components/Home/Home';
import Scene1 from './Components/Scene1/Scene1';
import Scene2 from './Components/Scene2/Scene2';
import Credits from './Components/Credits/Credits';
import SoundToggle from './Components/SoundToggle/SoundToggle';
import {usePrefersReducedMotion} from './Utils/hooks';
import './App.css';

const SCENE_FADE_MS = 700;

function App() {
    const [scene, setScene] = useState('home');
    const [leaving, setLeaving] = useState(false);
    const [name, setName] = useState('');
    const [muted, setMuted] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const timer = useRef();

    // Fundido a negro entre escenas
    const goTo = useCallback(
        (next) => {
            clearTimeout(timer.current);
            setLeaving(true);
            timer.current = setTimeout(
                () => {
                    setScene(next);
                    setLeaving(false);
                },
                reducedMotion ? 0 : SCENE_FADE_MS
            );
        },
        [reducedMotion]
    );

    useEffect(() => () => clearTimeout(timer.current), []);

    return (
        <div className={`App ${leaving ? 'is-leaving' : ''}`}>
            {scene !== 'home' && <SoundToggle muted={muted} onToggle={() => setMuted((value) => !value)} />}

            {scene === 'home' && (
                <Home name={name} onNameChange={setName} handleEmpezar={() => goTo('outside')} />
            )}
            {scene === 'outside' && <Scene1 muted={muted} handleEntrar={() => goTo('inside')} />}
            {scene === 'inside' && <Scene2 name={name.trim()} muted={muted} handleSalir={() => goTo('credits')} />}
            {scene === 'credits' && <Credits muted={muted} handleReiniciar={() => goTo('home')} />}
        </div>
    );
}

export default App;
