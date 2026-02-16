// import React, { useState } from "react";

// interface BookRecommendationProps {
//   title: string;
//   author: string;
//   genre: string;
//   description: string;
// }

// const BookRecommendationCard: React.FC<BookRecommendationProps> = ({
//   title,
//   author,
//   genre,
//   description,
// }) => {
//   const [isExpanded, setIsExpanded] = useState(false);

//   return (
//     <div className="group rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10">
//       {/* Title */}
//       <h3 className="mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-semibold text-transparent">
//         {title}
//       </h3>

//       {/* Author */}
//       <p className="mb-2 text-sm text-purple-200">by {author}</p>

//       {/* Genre */}
//       <p className="mb-4 text-sm text-purple-200">Genre: {genre}</p>

//       {/* Description */}
//       <p
//         className={`text-sm text-gray-400 transition-all duration-300 ${isExpanded ? "" : "line-clamp-3"
//           }`}
//       >
//         {description}
//       </p>

//       {/* Read More */}
//       <div className="mt-4 flex justify-end">
//         <button
//           onClick={() => setIsExpanded(!isExpanded)}
//           className="text-sm text-purple-400 transition-colors duration-300 hover:text-purple-300"
//         >
//           {isExpanded ? "Show less ↑" : "Read more →"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default BookRecommendationCard;

import React, { useState } from "react";
import { BookOpen, User, Tag, ChevronDown, ChevronUp, Star, ExternalLink, Heart } from "lucide-react";

interface BookRecommendationProps {
  title: string;
  author: string;
  genre: string;
  description: string;
}

const BookRecommendationCard: React.FC<BookRecommendationProps> = ({
  title,
  author,
  genre,
  description,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Get genre color
  const getGenreColor = (genre: string) => {
    const colors = {
      'Fiction': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Non-Fiction': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Technology': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Business': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'Science': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      'History': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Philosophy': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      'Self-Help': 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    };
    return colors[genre as keyof typeof colors] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  

  return (
    <div className="group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
        backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden
        hover:border-purple-500/40 transition-all duration-300 
        hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
        transform-gpu">

      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <BookOpen className="w-5 h-5 text-purple-400" />
            </div>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getGenreColor(genre)}`}>
              {genre}
            </span>
          </div>
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-lg transition-all duration-300 ${
              isLiked 
                ? 'bg-red-500/20 text-red-400' 
                : 'bg-gray-500/20 text-gray-400 hover:bg-red-500/20 hover:text-red-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-transparent bg-clip-text 
            bg-gradient-to-r from-purple-400 to-pink-400 mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Author */}
        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-gray-400" />
          <p className="text-sm text-purple-200 font-medium">by {author}</p>
        </div>

        

        {/* Description */}
        <div className="relative">
          <p className={`text-sm text-gray-400 leading-relaxed transition-all duration-300 ${
            isExpanded ? "" : "line-clamp-3"
          }`}>
            {description}
          </p>

          {description.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1 mt-2 text-sm text-purple-400 
                  transition-all duration-200 hover:text-purple-300 font-medium"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  Read more
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent 
          opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none rounded-xl" />
    </div>
  );
};

export default BookRecommendationCard;