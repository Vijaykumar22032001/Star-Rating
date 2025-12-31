import { useState } from 'react';

interface StarRatingProps {
  totalStars?: number;
  initialRating?: number;
  onRatingChange?: (rating: number) => void;
}

function StarRating({
  totalStars = 5,
  initialRating = 0,
  onRatingChange
}: StarRatingProps) {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (index: number) => {
    const newRating = index + 1;
    setRating(newRating);
    onRatingChange?.(newRating);
  };

  const handleMouseEnter = (index: number) => {
    setHoverRating(index + 1);
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-1">
        {[...Array(totalStars)].map((_, index) => {
          const isFilled = (hoverRating || rating) > index;

          return (
            <button
              key={index}
              onClick={() => handleClick(index)}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              className="transition-transform hover:scale-110 focus:outline-none"
              aria-label={`Rate ${index + 1} stars`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={isFilled ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                className={`w-10 h-10 transition-colors ${
                  isFilled
                    ? 'text-yellow-400'
                    : 'text-gray-300'
                }`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                />
              </svg>
            </button>
          );
        })}
      </div>
      <p className="text-lg font-semibold text-gray-700">
        {rating > 0 ? `${rating} out of ${totalStars} stars` : 'No rating yet'}
      </p>
    </div>
  );
}

export default StarRating;