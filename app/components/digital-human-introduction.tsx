"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowPathIcon, PauseIcon, PlayIcon, SpeakerIcon } from "./icons";
import styles from "./digital-human-introduction.module.css";

type DigitalHumanIntroductionProps = {
  videoAvailable: boolean;
  posterAvailable: boolean;
};

type PlaybackState = "playing" | "paused" | "ended" | "error";

export default function DigitalHumanIntroduction({
  videoAvailable,
  posterAvailable,
}: DigitalHumanIntroductionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackState, setPlaybackState] = useState<PlaybackState>("paused");
  const [isMuted, setIsMuted] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !videoAvailable) {
      return;
    }

    let active = true;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const startIntroduction = async () => {
      video.muted = false;

      try {
        await video.play();

        if (active) {
          setIsMuted(false);
          setMessage("");
        }
      } catch {
        if (!active) {
          return;
        }

        video.muted = true;
        setIsMuted(true);

        try {
          await video.play();
          if (active) {
            setMessage("Sound is off. Select the sound button to hear the introduction.");
          }
        } catch {
          if (active) {
            setPlaybackState("paused");
            setMessage("Select play to start the introduction.");
          }
        }
      }
    };

    void startIntroduction();

    return () => {
      active = false;
      video.pause();
    };
  }, [videoAvailable]);

  const playVideo = async () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    setMessage("");
    if (playbackState === "ended") {
      video.currentTime = 0;
    }

    try {
      await video.play();
    } catch {
      setPlaybackState("error");
      setMessage("The introduction couldn’t play. Please try again.");
    }
  };

  const togglePlayback = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused || playbackState === "ended" || playbackState === "error") {
      void playVideo();
    } else {
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = !video.muted;
    setIsMuted(video.muted);
    setMessage(video.muted ? "Sound is off." : "");

    if (video.paused && playbackState !== "ended") {
      void playVideo();
    }
  };

  const replayVideo = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.currentTime = 0;
    void playVideo();
  };

  const handleVideoError = () => {
    setPlaybackState("error");
    setMessage("The introduction video is unavailable. Please try again later.");
  };

  return (
    <div className={styles.companion} role="group" aria-label="Mascot video introduction">
      {videoAvailable ? (
        <div className={styles.videoStage}>
          <div className={styles.ambientGlow} aria-hidden="true" />
          <video
            ref={videoRef}
            className={styles.video}
            playsInline
            muted={isMuted}
            preload="auto"
            poster={posterAvailable ? "/images/jishnu-avatar-poster.webp" : undefined}
            aria-label="Lip-synced introduction from Jishnu Vallabhaneni"
            onPlay={() => setPlaybackState("playing")}
            onPause={(event) =>
              setPlaybackState(event.currentTarget.ended ? "ended" : "paused")
            }
            onEnded={() => setPlaybackState("ended")}
            onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
            onError={handleVideoError}
          >
            <source src="/videos/jishnu-introduction.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/videos/jishnu-introduction.en.vtt"
              srcLang="en"
              label="English"
            />
            Your browser does not support embedded video. The introduction is available in text.
          </video>
          <div className={styles.controls}>
            <button
              className={styles.control}
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? "Enable introduction sound" : "Mute introduction sound"}
              aria-pressed={!isMuted}
              title={isMuted ? "Enable sound" : "Mute"}
            >
              <SpeakerIcon muted={isMuted} />
              <span>{isMuted ? "Enable sound" : "Mute"}</span>
            </button>
            <button
              className={styles.control}
              type="button"
              onClick={togglePlayback}
              aria-label={
                playbackState === "playing"
                  ? "Pause introduction"
                  : playbackState === "ended"
                    ? "Replay introduction"
                    : "Play introduction"
              }
              title={
                playbackState === "playing"
                  ? "Pause introduction"
                  : playbackState === "ended"
                    ? "Replay introduction"
                    : "Play introduction"
              }
            >
              {playbackState === "playing" ? <PauseIcon /> : <PlayIcon />}
            </button>
            {playbackState === "ended" ? (
              <button
                className={`${styles.control} ${styles.replayControl}`}
                type="button"
                onClick={replayVideo}
                aria-label="Replay introduction from the beginning"
              >
                <ArrowPathIcon />
                <span>Replay</span>
              </button>
            ) : null}
          </div>
          <p className={styles.status} role="status" aria-live="polite">
            {message}
          </p>
        </div>
      ) : (
        <div className={styles.videoFallback} role="status">
          <span aria-hidden="true">JV</span>
          <p>Introduction video currently unavailable</p>
        </div>
      )}
    </div>
  );
}
