
import './App.css'
import StarRating from './StarRating'

function App() {
  const handleRatingChange = (rating: number) => {
    console.log('Rating changed to:', rating);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Star Rating Component
        </h1>
        <StarRating
          totalStars={5}
          initialRating={0}
          onRatingChange={handleRatingChange}
        />
      </div>
    </div>
  );
}

export default App;



