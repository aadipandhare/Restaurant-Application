import React, { useState } from "react";
import videoReviews from "./../../data/videoReviews";
import "./Reviews.css";

export const VideoReviews = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [selectVideo, setSelectVideo] = useState();

  const total = videoReviews.length;

  const nextVideo = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevVideo = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const getPosition = (index) => {
    const offset = (index - activeIndex + total) % total;

    if (offset === 0) return "center";
    if (offset === 1) return "right";
    if (offset === total - 1) return "left";

    return "hidden";
  };

  return (
    <section className="video-reviews">
      <div className="video-reviews-header">
        <span className="video-reviews-eyebrow">
          SHIVAJIMAYA • GUEST EXPERIENCES
        </span>

        <h2>Hear From Our Guests</h2>

        <p>Real stories from people who made memories with us.</p>
      </div>

      {/* Video Carousel  */}
      <div className="video-carousel">
        {videoReviews.map((review, index) => {
          const position = getPosition(index);

          if (position === "hidden") return null;

          return (
            <div
              key={review.id}
              className={`video-card ${position}`}
              onClick={() => {
                if (position !== "center") {
                  setActiveIndex(index);
                } else {
                  setSelectVideo(review);
                }
              }}
            >
              {/* Video thumbnail */}

              <video
                className="video-thumbnail"
                src={review.video}
                poster={review.poster}
                muted
                loop
                playsInline
                preload="metadata"
                onError={(e) => {
                  console.log("Video error:", e.target.error);
                }}
                onLoadedData={() => {
                  console.log("Video loaded successfully");
                }}
              />

              <div className="video-overlay"></div>

              <div className="phone-speaker"></div>

              <button
                className="video-play-button"
                arial-label={`Play ${review.name}'s video`}
                onClick={(e) => {
                  e.stopPropagation();

                  if (position !== "center") {
                    setActiveIndex(index);
                  } else {
                    setSelectVideo(review);
                  }
                }}
              >
                ▶
              </button>

              {/* navigation */}
              {/* <div className='video-naviation'>

                            <button
                                onClick={prevVideo}
                                className='carausel arrow'
                                arial-label='Previous Video'
                            >
                             ←
                            </button>

                            <span className="video-counter">
                                {String(activeIndex + 1).padStart(2, "0")}
                                {" / "}
                                {String(total).padStart(2, "0")}
                            </span>
                            
                            <button
                                onClick={nextVideo}
                                className='carausel arrow'
                                arial-label='Next Label'
                            >
                               →
                            </button>

                        </div> */}

                        {/* Video Modal */}
                        {/* {selectedVideo && (
                            <VideoPlayerModal
                            review={selectedVideo}
                            onClose={() => setSelectedVideo(null)}
                            />
                        )} */}
            </div>
          );
        })}
      </div>

      {/* navigation */}

            <div className="video-naviation">
                <button
                onClick={prevVideo}
                className="carausel arrow"
                aria-label="Previous Video"
                >
                ←
                </button>

                <span className="video-counter">
                {String(activeIndex + 1).padStart(2, "0")}
                {" / "}
                {String(total).padStart(2, "0")}
                </span>

                <button
                onClick={nextVideo}
                className="carausel arrow"
                arial-label="Next Label"
                >
                →
                </button>
            </div>


    </section>
  );
};
