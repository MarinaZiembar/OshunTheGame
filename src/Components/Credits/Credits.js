import React from 'react';
import leyenda from '../../Utils/La-Leyenda-de-Oshun.pdf';
import ambient from '../../Audio/outside.mp3';
import {useAmbientSound} from '../../Utils/hooks';
import './style.css';
import './style-mobile.css';

function Credits({muted, handleReiniciar}) {
    useAmbientSound(ambient, muted);

    return (
        <div className="credits">
            <main className="anim-fade-in">
                <div className="main-title anim-fade-in-up" style={{'--anim-delay': '0.6s', '--anim-duration': '1.2s'}}>
                    <h1>Diseño Gráfico 1</h1>
                    <h2>Cát. Salomone</h2>
                </div>

                <div className="subtitle anim-fade-in-up" style={{'--anim-delay': '1.2s', '--anim-duration': '1.2s'}}>
                    <p><strong>Arte y sonido</strong> Sol Fusco</p>
                    <p><strong>Desarrollo</strong> Marina Ziembar</p>
                </div>

                <div className="descargar-leyenda anim-fade-in-up" style={{'--anim-delay': '1.8s', '--anim-duration': '1.2s'}}>
                    <h3>¿Querés saber más?<br />Descargá la leyenda de Oshun.</h3>
                    <a href={leyenda} download="La-Leyenda-de-Oshun.pdf">Descargar</a>
                </div>

                <div className="credits-footer anim-fade-in" style={{'--anim-delay': '2.4s'}}>
                    <p className="credits-year">TP Final · 2020</p>
                    <button type="button" className="credits-restart" onClick={handleReiniciar}>
                        Volver a jugar
                    </button>
                </div>
            </main>
        </div>
    );
}

export default Credits;
