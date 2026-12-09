import React from 'react';
import logo from '../../Images/logo-color-01.png';
import './style.css';
import './style-mobile.css';

function Home({name, onNameChange, handleEmpezar}) {
    const canPlay = name.trim().length > 0;

    const handleSubmit = (event) => {
        event.preventDefault();
        if (canPlay) handleEmpezar();
    };

    return (
        <main className="home anim-fade-in">
            <img className="home__logo" src={logo} alt="Oshun, doctora mágica" />

            <form className="home__form" onSubmit={handleSubmit}>
                <label className="home__label" htmlFor="name">
                    ¿Cómo te llamás?
                </label>
                <div className="home__field">
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(event) => onNameChange(event.target.value)}
                        placeholder="Tu nombre"
                        autoComplete="off"
                        spellCheck="false"
                        maxLength={24}
                        autoFocus
                    />
                </div>

                <button type="submit" className={`home__play ${canPlay ? 'is-visible' : ''}`} disabled={!canPlay}>
                    Jugar
                </button>
            </form>

            <p className="home__hint">
                <span aria-hidden="true">♪</span> Recomendado con sonido
            </p>
        </main>
    );
}

export default Home;
