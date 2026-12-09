import React, { useEffect, useRef, useState } from 'react';
import { buildReplay, renderReplay } from '../drawing/replay.js';

const DrawingReplay = ({ strokes, players, t, playerLabel }) => {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [replay, setReplay] = useState(null);
  const [progress, setProgress] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [owner, setOwner] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [isStatic, setIsStatic] = useState(true);

  useEffect(() => {
    if (!fullscreen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [fullscreen]);

  const toggleFullscreen = () => setFullscreen((value) => !value);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    let previousWidth = 0;
    let previousHeight = 0;
    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const width = Math.round(rect.width), height = Math.round(rect.height);
      if (width === previousWidth && height === previousHeight) return;
      previousWidth = width;
      previousHeight = height;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      setReplay(buildReplay(strokes, width, height));
    };
    resize();
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(resize);
      observer.observe(wrapper);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [strokes]);

  useEffect(() => {
    if (!replay) return;
    setOwner(renderReplay(canvasRef.current.getContext('2d'), replay, progress));
  }, [replay, progress]);

  useEffect(() => {
    if (!playing || !replay?.duration) return;
    let frame;
    let previous;
    const milliseconds = Math.max(3000, Math.min(18000, replay.duration / 140 * 1000));
    const tick = (now) => {
      if (previous !== undefined) {
        const delta = Math.min(100, now - previous);
        setProgress((value) => Math.min(1, value + delta * 2 / milliseconds));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, replay]);

  useEffect(() => {
    if (progress === 1) setPlaying(false);
  }, [progress]);

  const player = owner === null ? null : players[owner];
  const hasDrawing = replay?.layers.length > 0;
  const ended = hasStarted && progress === 1;
  const centerLabel = ended ? t.replayRestart : playing ? t.replayPause : hasStarted ? t.replayResume : t.replayPlay;
  const fullscreenLabel = fullscreen ? t.replayExitFullscreen : t.replayFullscreen;

  const togglePlayback = () => {
    if (progress === 1) setProgress(0);
    setHasStarted(true);
    setPlaying((value) => !value);
  };

  return (
    <div className="drawing-replay">
      <div
        className={`drawing-replay__player${isStatic ? ' drawing-replay__player--static' : ''}${fullscreen ? ' drawing-replay__player--fullscreen' : ''}`}
      >
        <div ref={wrapperRef} className="drawing-board drawing-replay__board">
          <canvas ref={canvasRef} className="drawing-canvas" aria-label={t.boardTitle} />
        </div>
        {!isStatic && (
          <button
            type="button"
            className="drawing-replay__toggle"
            disabled={!hasDrawing}
            onClick={togglePlayback}
            aria-label={centerLabel}
            title={playing ? undefined : centerLabel}
          >
            {!playing && (
              <span className="drawing-replay__center-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {ended ? <path d="M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6" /> : <path d="m9 5 10 7-10 7Z" fill="currentColor" stroke="none" />}
                </svg>
              </span>
            )}
          </button>
        )}
        <div className="drawing-replay__caption">
          {!isStatic && hasDrawing && hasStarted && progress < 1 && player ? (
            <span className="player-tag" style={{ '--player-color': player.color }}>
              {player.name || playerLabel}
            </span>
          ) : !hasDrawing ? <span>{t.replayEmpty}</span> : null}
        </div>
        <div className="drawing-replay__video-controls">
          {!isStatic && (
            <input
              type="range"
              className="drawing-replay__timeline"
              aria-label={t.replayProgress}
              min="0"
              max="1000"
              value={hasStarted ? Math.round(progress * 1000) : 0}
              disabled={!hasDrawing}
              onChange={(event) => {
                setHasStarted(true);
                setProgress(Number(event.target.value) / 1000);
              }}
            />
          )}
          <button
            type="button"
            className="drawing-replay__fullscreen"
            onClick={toggleFullscreen}
            aria-label={fullscreenLabel}
            title={fullscreenLabel}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={fullscreen ? 'M9 9H5V5m0 4 5-5M15 9h4V5m0 4-5-5M9 15H5v4m0-4 5 5M15 15h4v4m0-4-5 5' : 'M4 9V4h5M4 4l6 6M20 9V4h-5m5 0-6 6M4 15v5h5m-5 0 6-6M20 15v5h-5m5 0-6-6'} />
            </svg>
          </button>
        </div>

      </div>
      <div className="drawing-replay__footer">
        <button
          type="button"
          className="primary"
          disabled={!hasDrawing}
          onClick={() => {
            setIsStatic((value) => !value);
            setHasStarted(true);
            setProgress(isStatic ? 0 : 1);
            setPlaying(isStatic);
          }}
        >
          {isStatic ? t.replayAnimation : t.replayFinal}
        </button>
      </div>
    </div>
  );
};

export default DrawingReplay;
