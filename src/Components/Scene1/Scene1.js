import React from 'react';
import ambient from '../../Audio/outside.mp3';
import {useAmbientSound} from '../../Utils/hooks';
import './style.css';
import './style-mobile.css';

function Scene1({muted, handleEntrar}) {
    useAmbientSound(ambient, muted);

    return (
        <div className="scene-1">
            <main className="anim-fade-in">
                <div className="scene-1-textblock">
                    <p className="scene-1-dialog scene-1-dialog--first">Puedo sentir tu presencia ahí afuera...</p>
                    <p className="scene-1-dialog scene-1-dialog--second">No tengas miedo. Pasá.</p>
                    <button type="button" className="scene-1-enter" onClick={handleEntrar}>
                        Entrar
                    </button>
                </div>
            </main>
        </div>
    );
}

export default Scene1;
