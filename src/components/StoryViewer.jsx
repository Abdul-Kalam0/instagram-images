import React, { useEffect, useRef } from "react";

const StoryViewer = ({
  stories,
  currentIndex,
  onClose,
  onNext,
  onPrev,
  autoAdvance,
}) => {
  const imageRef = useRef(null);
  const progressRef = useRef(null);
  const timerRef = useRef(null);

  // Reset and start progress animation
  const startProgress = () => {
    if (progressRef.current) {
      progressRef.current.style.transition = "none";
      progressRef.current.style.width = "0%";

      // Force a reflow
      progressRef.current.offsetHeight;

      progressRef.current.style.transition = "width 5s linear";
      progressRef.current.style.width = "100%";
    }
  };

  // Handle auto-advance and progress
  useEffect(() => {
    if (autoAdvance && currentIndex < stories.length) {
      // Clear any existing timer
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      // Start progress animation
      startProgress();

      // Set new timer
      timerRef.current = setTimeout(() => {
        if (currentIndex < stories.length - 1) {
          onNext();
        } else {
          onClose();
        }
      }, 5000);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex, autoAdvance, stories.length, onNext, onClose]);

  // Handle image transition
  useEffect(() => {
    if (imageRef.current) {
      imageRef.current.classList.add("fade-out");
      setTimeout(() => {
        imageRef.current.src = stories[currentIndex].full;
        imageRef.current.classList.remove("fade-out");
      }, 150);
    }
  }, [currentIndex, stories]);

  if (!stories.length || currentIndex < 0) return null;

  const story = stories[currentIndex];

  return (
    <div className="story-viewer d-block d-md-none">
      <div
        className="progress-container"
        style={{
          height: "2px",
          width: "100%",
          background: "rgba(255,255,255,0.3)",
        }}
      >
        <div
          className="progress-bar"
          ref={progressRef}
          style={{ height: "100%", background: "#fff" }}
        ></div>
      </div>

      <button
        className="btn-close position-absolute top-0 start-0 m-3"
        onClick={onClose}
        style={{ color: "#fff", fontSize: "2rem" }}
      ></button>

      <div
        className="nav-zone nav-left"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
      ></div>
      <div
        className="nav-zone nav-right"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
      ></div>

      <img
        ref={imageRef}
        src={story.full}
        alt={`Story ${story.id}`}
        className="story-image"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          if (x < rect.width / 2) {
            onPrev();
          } else {
            onNext();
          }
        }}
      />
    </div>
  );
};

export default StoryViewer;
