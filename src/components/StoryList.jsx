import React from "react";

const StoryList = ({ stories, onStorySelect, currentIndex }) => {
  return (
    <div className="story-list d-flex overflow-auto gap-3 p-2">
      {stories.map((story, index) => (
        <div
          key={story.id}
          className={`story-item cursor-pointer ${
            index === currentIndex ? "active" : ""
          }`}
          onClick={() => onStorySelect(index)}
        >
          <img
            src={story.thumbnail}
            alt={`Story ${index + 1}`}
            className="rounded-circle"
            style={{ width: "60px", height: "60px", objectFit: "cover" }}
          />
          <small className="d-block text-center mt-1">{story.username}</small>
        </div>
      ))}
    </div>
  );
};

export default StoryList;
