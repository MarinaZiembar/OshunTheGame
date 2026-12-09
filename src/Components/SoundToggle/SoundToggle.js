import React from 'react';
import './style.css';

function SoundToggle({muted, onToggle}) {
    return (
        <button
            type="button"
            className={`sound-toggle ${muted ? 'is-muted' : ''}`}
            onClick={(event) => {
                event.stopPropagation();
                onToggle();
            }}
            aria-pressed={muted}
            aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
            title={muted ? 'Activar sonido' : 'Silenciar sonido'}
        >
            <span className="sound-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
            </span>
        </button>
    );
}

export default SoundToggle;
