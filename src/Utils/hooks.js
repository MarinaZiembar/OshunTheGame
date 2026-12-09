import {useEffect, useRef, useState} from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** true si el usuario pidió reducir animaciones en su sistema operativo. */
export function usePrefersReducedMotion() {
    const getMatch = () =>
        typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(REDUCED_MOTION_QUERY).matches;

    const [reduced, setReduced] = useState(getMatch);

    useEffect(() => {
        if (!window.matchMedia) return undefined;
        const query = window.matchMedia(REDUCED_MOTION_QUERY);
        const onChange = () => setReduced(query.matches);
        query.addEventListener ? query.addEventListener('change', onChange) : query.addListener(onChange);
        return () => {
            query.removeEventListener ? query.removeEventListener('change', onChange) : query.removeListener(onChange);
        };
    }, []);

    return reduced;
}

const TARGET_VOLUME = 0.6;
const FADE_STEP = 0.015;

/**
 * Sonido ambiente en loop, con fade-in.
 * Se detiene al desmontar la escena (antes el audio de afuera seguía sonando adentro)
 * y, si el navegador bloquea el autoplay, arranca con la primera interacción.
 */
export function useAmbientSound(src, muted) {
    const audioRef = useRef(null);

    useEffect(() => {
        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = 0;
        audioRef.current = audio;

        let frame;
        const fadeIn = () => {
            audio.volume = Math.min(TARGET_VOLUME, audio.volume + FADE_STEP);
            if (audio.volume < TARGET_VOLUME) frame = requestAnimationFrame(fadeIn);
        };

        const removeResumeListeners = () => {
            window.removeEventListener('pointerdown', tryPlay);
            window.removeEventListener('keydown', tryPlay);
        };

        function tryPlay() {
            audio.play()
                .then(() => {
                    removeResumeListeners();
                    fadeIn();
                })
                .catch(() => {
                    window.addEventListener('pointerdown', tryPlay, {once: true});
                    window.addEventListener('keydown', tryPlay, {once: true});
                });
        }

        tryPlay();

        return () => {
            cancelAnimationFrame(frame);
            removeResumeListeners();
            audio.pause();
            audio.removeAttribute('src');
            audio.load();
            audioRef.current = null;
        };
    }, [src]);

    useEffect(() => {
        if (audioRef.current) audioRef.current.muted = muted;
    }, [muted, src]);
}
