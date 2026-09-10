"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";

/** Adaptado de cuicui.day (`hooks/use-video`) — MIT. Controle de um `<video ref>`. */

export function useVideo(ref: RefObject<HTMLVideoElement | null>) {
  const video = ref.current;

  const [videoState, setVideoState] = useState({
    isPaused: video ? video.paused : true,
    isMuted: video ? video.muted : false,
    currentVolume: video ? video.volume : 100,
    currentTime: video ? video.currentTime : 0,
  });

  const play = useCallback(() => {
    video?.play();
    setVideoState((prev) => ({ ...prev, isPaused: false, isMuted: video ? video.muted : prev.isMuted }));
  }, [video]);

  const pause = useCallback(() => {
    video?.pause();
    setVideoState((prev) => ({ ...prev, isPaused: true }));
  }, [video]);

  const togglePause = useCallback(() => (video?.paused ? play() : pause()), [video, play, pause]);

  const handleMute = useCallback(
    (mute: boolean) => {
      if (!video) return;
      video.muted = mute;
      setVideoState((prev) => ({ ...prev, isMuted: mute }));
    },
    [video]
  );

  const handleVolume = useCallback(
    (delta: number) => {
      if (!video) return;
      const next = Math.min(1, Math.max(0, video.volume + delta / 100));
      video.volume = next;
      setVideoState((prev) => ({ ...prev, currentVolume: next * 100 }));
    },
    [video]
  );

  const handleTime = useCallback(
    (delta = 5) => {
      if (!video) return;
      const next = Math.min(video.duration, Math.max(0, video.currentTime + delta));
      video.currentTime = next;
      setVideoState((prev) => ({ ...prev, currentTime: next }));
    },
    [video]
  );

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      video?.requestFullscreen().catch(() => {
        /* fullscreen negado pelo browser — sem ação */
      });
    }
  }, [video]);

  useEffect(() => {
    return () => {
      pause();
    };
  }, [pause]);

  useEffect(() => {
    if (!video) return;
    const onPlayPause = (e: Event) =>
      setVideoState((prev) => ({ ...prev, isPaused: (e.target as HTMLVideoElement).paused }));
    const onVolume = (e: Event) =>
      setVideoState((prev) => ({ ...prev, currentVolume: (e.target as HTMLVideoElement).volume * 100 }));
    const onTime = (e: Event) =>
      setVideoState((prev) => ({ ...prev, currentTime: (e.target as HTMLVideoElement).currentTime }));

    video.addEventListener("volumechange", onVolume);
    video.addEventListener("play", onPlayPause);
    video.addEventListener("pause", onPlayPause);
    video.addEventListener("timeupdate", onTime);
    return () => {
      video.removeEventListener("volumechange", onVolume);
      video.removeEventListener("play", onPlayPause);
      video.removeEventListener("pause", onPlayPause);
      video.removeEventListener("timeupdate", onTime);
    };
  }, [video]);

  return {
    ...videoState,
    play,
    pause,
    togglePause,
    increaseVolume: (increase = 5) => handleVolume(increase),
    decreaseVolume: (decrease = 5) => handleVolume(decrease * -1),
    mute: () => handleMute(true),
    unmute: () => handleMute(false),
    toggleMute: () => handleMute(!video?.muted),
    forward: (increase = 5) => handleTime(increase),
    back: (decrease = 5) => handleTime(decrease * -1),
    toggleFullscreen,
  };
}
