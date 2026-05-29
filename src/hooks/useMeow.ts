import { useCallback, useRef } from 'react';
import { useSound } from '../context/SoundContext';

type SoundName = 'meow-1' | 'meow-2' | 'meow-3' | 'purr';

function getRandomMeow(): SoundName {
  const sounds: SoundName[] = ['meow-1', 'meow-2', 'meow-3'];
  return sounds[Math.floor(Math.random() * sounds.length)];
}

export function useMeow() {
  const { isMuted } = useSound();
  const audioPoolRef = useRef<HTMLAudioElement[]>([]);

  const playMeow = useCallback(() => {
    if (isMuted) return;
    try {
      const audio = new Audio(`/sounds/${getRandomMeow()}.mp3`);
      audio.volume = 0.6;
      audio.play().catch(() => {});
      audioPoolRef.current.push(audio);
      audio.onended = () => {
        audioPoolRef.current = audioPoolRef.current.filter(a => a !== audio);
      };
    } catch {}
  }, [isMuted]);

  const playPurr = useCallback(() => {
    if (isMuted) return;
    try {
      const audio = new Audio('/sounds/purr.mp3');
      audio.volume = 0.4;
      audio.play().catch(() => {});
    } catch {}
  }, [isMuted]);

  return { playMeow, playPurr };
}
