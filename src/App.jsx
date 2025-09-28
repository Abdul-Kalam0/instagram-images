import React, { useState, useEffect } from "react";
import StoryList from "./components/StoryList";
import StoryViewer from "./components/StoryViewer";
import "./App.css";

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // Fetch stories from external JSON
  useEffect(() => {
    fetch("/stories.json")
      .then((response) => response.json())
      .then((data) => {
        setStories(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching stories:", error);
        setLoading(false);
      });
  }, []);

  const handleStorySelect = (index) => {
    setCurrentIndex(index);
    setViewerOpen(true);
    setAutoAdvance(true); // Resume auto-advance
  };

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAutoAdvance(true); // Reset autoAdvance when manually navigating
    } else {
      setViewerOpen(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setAutoAdvance(true); // Reset autoAdvance when manually navigating
    }
  };

  const handleClose = () => {
    setViewerOpen(false);
    setAutoAdvance(false); // Stop timer when closed
  };

  // Update the loading return statement
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Update the main return statement
  return (
    <div className="stories-app">
      <StoryList
        stories={stories}
        currentIndex={viewerOpen ? currentIndex : -1}
        onStorySelect={handleStorySelect}
      />
      {viewerOpen && (
        <StoryViewer
          stories={stories}
          currentIndex={currentIndex}
          onClose={handleClose}
          onNext={handleNext}
          onPrev={handlePrev}
          autoAdvance={autoAdvance}
        />
      )}
    </div>
  );
}

export default App;
