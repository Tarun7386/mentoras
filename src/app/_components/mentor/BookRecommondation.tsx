// "use client"
// import BookRecommendationCard from "./BookRecommendationCard";
// import { api } from "~/trpc/react";
// import AddNewBookForm from "./AddNewBookForm";
// import MobileAddBook from "./MobileAddNewBook";
// import LoaderComponent from "../LoaderComponent";



// function BookRecommendationsPage({ }: { userId: string | undefined }) {

//     const { data: books, isLoading, error } = api.mentorsData.getBookByMentorId.useQuery({}) || []


//     if (isLoading) {
//         return <LoaderComponent />;
//     }

//     if (error) {
//         return <p className="text-red-500 text-center mt-4">Error fetching book recommendations.</p>;
//     }

//     return (

//         <div className="min-h-screen p-4 sm:p-6 lg:p-8 rounded-lg">
//             {/* Mobile Add Button */}
//             <MobileAddBook />

//             <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-120px)]">

//                 {!books || books.length === 0 ? <p className="text-gray-500 text-center mt-4">No book recommendations available yet.</p> 
//                 :
//                  <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 
//                         2xl:grid-cols-2 gap-6 max-w-2xl mx-auto">
//                         {books?.map((book, index) => (
//                             <BookRecommendationCard
//                                 key={index}
//                                 title={book.title}
//                                 author={book.author}
//                                 genre={book.genre}
//                                 description={book.description}
//                             />
//                         ))}
//                     </div>
//                 </div>}
//                 {/* Desktop Form */}
//                 <AddNewBookForm />
//             </div>
//         </div>

//     );
// }

// export default BookRecommendationsPage;

// "use client"
// import BookRecommendationCard from "./BookRecommendationCard";
// import { api } from "~/trpc/react";
// import AddNewBookForm from "./AddNewBookForm";
// import MobileAddBook from "./MobileAddNewBook";
// import LoaderComponent from "../LoaderComponent";
// import { useState } from "react";
// import { Search, Filter, BookOpen, Plus, Star, TrendingUp, Users, Library } from "lucide-react";

// function BookRecommendationsPage({ userId }: { userId: string | undefined }) {
//     const [searchQuery, setSearchQuery] = useState("");
//     const [selectedGenre, setSelectedGenre] = useState("all");
    
//     const { data: books, isLoading, error } = api.mentorsData.getBookByMentorId.useQuery({}) || [];

//     // Filter books based on search and genre
//     const filteredBooks = books?.filter(book => {
//         const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                              book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                              book.description.toLowerCase().includes(searchQuery.toLowerCase());
//         const matchesGenre = selectedGenre === 'all' || book.genre.toLowerCase() === selectedGenre.toLowerCase();
        
//         return matchesSearch && matchesGenre;
//     }) || [];

//     // Get unique genres for filter
//     const genres = Array.from(new Set(books?.map(book => book.genre) || []));

//     // Statistics
//     const stats = {
//         totalBooks: books?.length || 0,
//         genres: genres.length,
//         avgRating: 4.2, // This would come from actual ratings
//         totalReviews: 156 // This would come from actual data
//     };

//     if (isLoading) {
//         return (
//             <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//                 {/* Header Skeleton */}
//                 <div className="max-w-7xl mx-auto mb-8">
//                     <div className="text-center mb-8">
//                         <div className="h-12 bg-purple-500/20 rounded-lg mb-4 w-96 mx-auto animate-pulse"></div>
//                         <div className="h-6 bg-purple-500/10 rounded-lg w-2/3 mx-auto animate-pulse"></div>
//                     </div>
                    
//                     {/* Stats Skeleton */}
//                     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
//                         {[...Array(4)].map((_, i) => (
//                             <div key={i} className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
//                                 <div className="h-6 bg-purple-500/20 rounded mb-2"></div>
//                                 <div className="h-4 bg-purple-500/10 rounded w-20"></div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Content Skeleton */}
//                 <div className="max-w-7xl mx-auto">
//                     <div className="flex flex-col lg:flex-row gap-6">
//                         <div className="flex-1">
//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
//                                 {[...Array(6)].map((_, i) => (
//                                     <div key={i} className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
//                                         <div className="h-6 bg-purple-500/20 rounded mb-4"></div>
//                                         <div className="h-4 bg-purple-500/10 rounded mb-2 w-1/2"></div>
//                                         <div className="h-4 bg-purple-500/10 rounded mb-4 w-1/3"></div>
//                                         <div className="space-y-2">
//                                             <div className="h-4 bg-purple-500/10 rounded"></div>
//                                             <div className="h-4 bg-purple-500/10 rounded w-3/4"></div>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                         <div className="hidden lg:block w-96">
//                             <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
//                                 <div className="h-6 bg-purple-500/20 rounded mb-6"></div>
//                                 <div className="space-y-4">
//                                     <div className="h-12 bg-purple-500/10 rounded"></div>
//                                     <div className="h-12 bg-purple-500/10 rounded"></div>
//                                     <div className="h-24 bg-purple-500/10 rounded"></div>
//                                     <div className="h-12 bg-purple-500/20 rounded"></div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 flex items-center justify-center p-4">
//                 <div className="text-center">
//                     <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                         <BookOpen className="w-12 h-12 text-red-400" />
//                     </div>
//                     <h3 className="text-xl font-semibold text-white mb-2">Error Loading Books</h3>
//                     <p className="text-red-400 mb-6">Failed to fetch book recommendations. Please try again.</p>
//                     <button 
//                         onClick={() => window.location.reload()}
//                         className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 
//                             text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
//                     >
//                         Retry
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//             {/* Mobile Add Button */}
//             <MobileAddBook />

//             {/* Header Section */}
//             <div className="max-w-7xl mx-auto mb-8">
//                 <div className="text-center mb-8">
//                     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
//                         bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                         Book Recommendations
//                     </h1>
                    
//                 </div>

//                 {/* Stats Cards */}
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-purple-500/20 rounded-lg">
//                                 <BookOpen className="w-6 h-6 text-purple-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-purple-400">{stats.totalBooks}</div>
//                                 <div className="text-sm text-gray-400">Total Books</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-blue-500/20 rounded-lg">
//                                 <Library className="w-6 h-6 text-blue-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-blue-400">{stats.genres}</div>
//                                 <div className="text-sm text-gray-400">Genres</div>
//                             </div>
//                         </div>
//                     </div>
                    
                    
                    
                    
//                 </div>

//                 {/* Search and Filters */}
//                 <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 mb-8">
//                     <div className="flex flex-col lg:flex-row gap-4">
//                         {/* Search */}
//                         <div className="flex-1 relative">
//                             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                             <input
//                                 type="text"
//                                 placeholder="Search books, authors, or descriptions..."
//                                 value={searchQuery}
//                                 onChange={(e) => setSearchQuery(e.target.value)}
//                                 className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white placeholder-gray-500 focus:outline-none 
//                                     focus:border-purple-500"
//                             />
//                         </div>

//                         {/* Genre Filter */}
//                         <div className="relative">
//                             <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                             <select
//                                 value={selectedGenre}
//                                 onChange={(e) => setSelectedGenre(e.target.value)}
//                                 className="pl-10 pr-8 py-3 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white focus:outline-none focus:border-purple-500
//                                     appearance-none cursor-pointer min-w-[150px]"
//                             >
//                                 <option value="all">All Genres</option>
//                                 {genres.map((genre) => (
//                                     <option key={genre} value={genre}>{genre}</option>
//                                 ))}
//                             </select>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <div className="max-w-7xl mx-auto">
//                 {!books || books.length === 0 ? (
//                     <div className="text-center py-16">
//                         <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <BookOpen className="w-12 h-12 text-purple-400" />
//                         </div>
//                         <h3 className="text-xl font-semibold text-white mb-2">No Book Recommendations Yet</h3>
//                         <p className="text-gray-400 mb-6">
//                             Start building your library by adding your first book recommendation!
//                         </p>
//                         <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
//                             text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
//                             flex items-center gap-2 mx-auto lg:hidden">
//                             <Plus className="w-5 h-5" />
//                             Add First Book
//                         </button>
//                     </div>
//                 ) : filteredBooks.length === 0 ? (
//                     <div className="text-center py-16">
//                         <div className="w-24 h-24 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <Search className="w-12 h-12 text-gray-400" />
//                         </div>
//                         <h3 className="text-xl font-semibold text-white mb-2">No Books Found</h3>
//                         <p className="text-gray-400 mb-6">
//                             No books match your search "{searchQuery}" 
//                             {selectedGenre !== 'all' && ` in ${selectedGenre}`}. 
//                             Try different keywords or browse all genres.
//                         </p>
//                         <button 
//                             onClick={() => {
//                                 setSearchQuery("");
//                                 setSelectedGenre("all");
//                             }}
//                             className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 
//                                 text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
//                         >
//                             Clear Filters
//                         </button>
//                     </div>
//                 ) : (
//                     <div className="flex flex-col lg:flex-row gap-6">
//                         {/* Books Grid */}
//                         <div className="flex-1">
//                             {/* Results Count */}
//                             <div className="mb-6">
//                                 <p className="text-gray-300">
//                                     {filteredBooks.length === books.length 
//                                         ? `Showing all ${books.length} book${books.length !== 1 ? 's' : ''}`
//                                         : `Found ${filteredBooks.length} of ${books.length} book${books.length !== 1 ? 's' : ''}`
//                                     }
//                                     {searchQuery && ` for "${searchQuery}"`}
//                                     {selectedGenre !== 'all' && ` in ${selectedGenre}`}
//                                 </p>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
//                                 {filteredBooks.map((book, index) => (
//                                     <BookRecommendationCard
//                                         key={index}
//                                         title={book.title}
//                                         author={book.author}
//                                         genre={book.genre}
//                                         description={book.description}
//                                     />
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Desktop Add Form Sidebar */}
//                         <div className="hidden lg:block w-96">
//                             <AddNewBookForm />
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default BookRecommendationsPage;

// "use client"
// import BookRecommendationCard from "./BookRecommendationCard";
// import { api } from "~/trpc/react";
// import AddNewBookForm from "./AddNewBookForm";
// import MobileAddBook from "./MobileAddNewBook";
// import LoaderComponent from "../LoaderComponent";
// import { useState } from "react";
// import { Search, Filter, BookOpen, Plus, Star, TrendingUp, Users, Library, Award, Heart } from "lucide-react";

// function BookRecommendationsPage({ userId }: { userId: string | undefined }) {
//     const [searchQuery, setSearchQuery] = useState("");
//     const [selectedGenre, setSelectedGenre] = useState("all");
    
//     const { data: books, isLoading, error } = api.mentorsData.getBookByMentorId.useQuery({}) || [];

//     // Filter books based on search and genre
//     const filteredBooks = books?.filter(book => {
//         const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                              book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                              book.description.toLowerCase().includes(searchQuery.toLowerCase());
//         const matchesGenre = selectedGenre === 'all' || book.genre.toLowerCase() === selectedGenre.toLowerCase();
        
//         return matchesSearch && matchesGenre;
//     }) || [];

//     // Get unique genres for filter
//     const genres = Array.from(new Set(books?.map(book => book.genre) || []));

//     // Enhanced statistics
//     const stats = {
//         totalBooks: books?.length || 0,
//         genres: genres.length,
//         avgRating: 4.2, // This would come from actual ratings
//         totalReviews: 156, // This would come from actual data
//         favorites: 12, // This would come from actual data
//         trending: 8 // This would come from actual data
//     };

//     if (isLoading) {
//         return (
//             <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//                 {/* Header Skeleton */}
//                 <div className="max-w-7xl mx-auto mb-8">
//                     <div className="text-center mb-8">
//                         <div className="h-12 bg-purple-500/20 rounded-lg mb-4 w-96 mx-auto animate-pulse"></div>
//                         <div className="h-6 bg-purple-500/10 rounded-lg w-2/3 mx-auto animate-pulse"></div>
//                     </div>
                    
//                     {/* Stats Skeleton */}
//                     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
//                         {[...Array(6)].map((_, i) => (
//                             <div key={i} className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 animate-pulse">
//                                 <div className="h-4 bg-purple-500/20 rounded mb-2"></div>
//                                 <div className="h-3 bg-purple-500/10 rounded w-16"></div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Content Skeleton */}
//                 <div className="max-w-7xl mx-auto">
//                     <div className="flex flex-col lg:flex-row gap-6">
//                         <div className="flex-1">
//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
//                                 {[...Array(6)].map((_, i) => (
//                                     <div key={i} className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
//                                         <div className="h-6 bg-purple-500/20 rounded mb-4"></div>
//                                         <div className="h-4 bg-purple-500/10 rounded mb-2 w-1/2"></div>
//                                         <div className="h-4 bg-purple-500/10 rounded mb-4 w-1/3"></div>
//                                         <div className="space-y-2">
//                                             <div className="h-4 bg-purple-500/10 rounded"></div>
//                                             <div className="h-4 bg-purple-500/10 rounded w-3/4"></div>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                         <div className="hidden lg:block w-96">
//                             <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
//                                 <div className="h-6 bg-purple-500/20 rounded mb-6"></div>
//                                 <div className="space-y-4">
//                                     <div className="h-12 bg-purple-500/10 rounded"></div>
//                                     <div className="h-12 bg-purple-500/10 rounded"></div>
//                                     <div className="h-24 bg-purple-500/10 rounded"></div>
//                                     <div className="h-12 bg-purple-500/20 rounded"></div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 flex items-center justify-center p-4">
//                 <div className="text-center">
//                     <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                         <BookOpen className="w-12 h-12 text-red-400" />
//                     </div>
//                     <h3 className="text-xl font-semibold text-white mb-2">Error Loading Books</h3>
//                     <p className="text-red-400 mb-6">Failed to fetch book recommendations. Please try again.</p>
//                     <button 
//                         onClick={() => window.location.reload()}
//                         className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 
//                             text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
//                     >
//                         Retry
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//             {/* Mobile Add Button */}
//             <MobileAddBook />

//             {/* Header Section */}
//             <div className="max-w-7xl mx-auto mb-6">
//                 <div className="text-center mb-6">
//                     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
//                         bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                         Book Recommendations
//                     </h1>
//                     <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//                         Discover curated book recommendations to expand your knowledge and inspire your journey
//                     </p>
//                 </div>

//                 {/* Compact Responsive Stats Cards */}
//                 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
//                     <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-2">
//                             <div className="p-1.5 bg-purple-500/20 rounded-md">
//                                 <BookOpen className="w-4 h-4 text-purple-400" />
//                             </div>
//                             <div>
//                                 <div className="text-lg font-bold text-purple-400">{stats.totalBooks}</div>
//                                 <div className="text-xs text-gray-400">Books</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-2">
//                             <div className="p-1.5 bg-blue-500/20 rounded-md">
//                                 <Library className="w-4 h-4 text-blue-400" />
//                             </div>
//                             <div>
//                                 <div className="text-lg font-bold text-blue-400">{stats.genres}</div>
//                                 <div className="text-xs text-gray-400">Genres</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-2">
//                             <div className="p-1.5 bg-yellow-500/20 rounded-md">
//                                 <Star className="w-4 h-4 text-yellow-400" />
//                             </div>
//                             <div>
//                                 <div className="text-lg font-bold text-yellow-400">{stats.avgRating}</div>
//                                 <div className="text-xs text-gray-400">Avg Rating</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-2">
//                             <div className="p-1.5 bg-green-500/20 rounded-md">
//                                 <Users className="w-4 h-4 text-green-400" />
//                             </div>
//                             <div>
//                                 <div className="text-lg font-bold text-green-400">{stats.totalReviews}</div>
//                                 <div className="text-xs text-gray-400">Reviews</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-2">
//                             <div className="p-1.5 bg-pink-500/20 rounded-md">
//                                 <Heart className="w-4 h-4 text-pink-400" />
//                             </div>
//                             <div>
//                                 <div className="text-lg font-bold text-pink-400">{stats.favorites}</div>
//                                 <div className="text-xs text-gray-400">Favorites</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-2">
//                             <div className="p-1.5 bg-orange-500/20 rounded-md">
//                                 <TrendingUp className="w-4 h-4 text-orange-400" />
//                             </div>
//                             <div>
//                                 <div className="text-lg font-bold text-orange-400">{stats.trending}</div>
//                                 <div className="text-xs text-gray-400">Trending</div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Search and Filters */}
//                 <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 mb-6">
//                     <div className="flex flex-col lg:flex-row gap-4">
//                         {/* Search */}
//                         <div className="flex-1 relative">
//                             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                             <input
//                                 type="text"
//                                 placeholder="Search books, authors, or descriptions..."
//                                 value={searchQuery}
//                                 onChange={(e) => setSearchQuery(e.target.value)}
//                                 className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white placeholder-gray-500 focus:outline-none 
//                                     focus:border-purple-500"
//                             />
//                         </div>

//                         {/* Genre Filter */}
//                         <div className="flex gap-3">
//                             <div className="relative">
//                                 <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                                 <select
//                                     value={selectedGenre}
//                                     onChange={(e) => setSelectedGenre(e.target.value)}
//                                     className="pl-10 pr-8 py-3 bg-black/50 border border-purple-500/30 
//                                         rounded-lg text-white focus:outline-none focus:border-purple-500
//                                         appearance-none cursor-pointer min-w-[150px] w-full sm:w-auto"
//                                 >
//                                     <option value="all">All Genres</option>
//                                     {genres.map((genre) => (
//                                         <option key={genre} value={genre}>{genre}</option>
//                                     ))}
//                                 </select>
//                             </div>
                            
//                             {/* Add Book Button for Mobile */}
//                             <button className="lg:hidden flex items-center gap-2 px-4 py-3 bg-gradient-to-r 
//                                 from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
//                                 text-white font-medium rounded-lg transition-all duration-300 
//                                 hover:scale-105 whitespace-nowrap">
//                                 <Plus className="w-4 h-4" />
//                                 <span className="hidden sm:inline">Add Book</span>
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <div className="max-w-7xl mx-auto">
//                 {!books || books.length === 0 ? (
//                     <div className="text-center py-16">
//                         <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <BookOpen className="w-12 h-12 text-purple-400" />
//                         </div>
//                         <h3 className="text-xl font-semibold text-white mb-2">No Book Recommendations Yet</h3>
//                         <p className="text-gray-400 mb-6">
//                             Start building your library by adding your first book recommendation!
//                         </p>
//                         <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
//                             text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
//                             flex items-center gap-2 mx-auto lg:hidden">
//                             <Plus className="w-5 h-5" />
//                             Add First Book
//                         </button>
//                     </div>
//                 ) : filteredBooks.length === 0 ? (
//                     <div className="text-center py-16">
//                         <div className="w-24 h-24 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <Search className="w-12 h-12 text-gray-400" />
//                         </div>
//                         <h3 className="text-xl font-semibold text-white mb-2">No Books Found</h3>
//                         <p className="text-gray-400 mb-6">
//                             No books match your search "{searchQuery}" 
//                             {selectedGenre !== 'all' && ` in ${selectedGenre}`}. 
//                             Try different keywords or browse all genres.
//                         </p>
//                         <button 
//                             onClick={() => {
//                                 setSearchQuery("");
//                                 setSelectedGenre("all");
//                             }}
//                             className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 
//                                 text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
//                         >
//                             Clear Filters
//                         </button>
//                     </div>
//                 ) : (
//                     <div className="flex flex-col lg:flex-row gap-6">
//                         {/* Books Grid */}
//                         <div className="flex-1">
//                             {/* Results Count */}
//                             <div className="mb-6">
//                                 <p className="text-gray-300 text-sm">
//                                     {filteredBooks.length === books.length 
//                                         ? `Showing all ${books.length} book${books.length !== 1 ? 's' : ''}`
//                                         : `Found ${filteredBooks.length} of ${books.length} book${books.length !== 1 ? 's' : ''}`
//                                     }
//                                     {searchQuery && ` for "${searchQuery}"`}
//                                     {selectedGenre !== 'all' && ` in ${selectedGenre}`}
//                                 </p>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
//                                 {filteredBooks.map((book, index) => (
//                                     <BookRecommendationCard
//                                         key={index}
//                                         title={book.title}
//                                         author={book.author}
//                                         genre={book.genre}
//                                         description={book.description}
//                                     />
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Desktop Add Form Sidebar */}
//                         <div className="hidden lg:block w-96">
//                             <AddNewBookForm />
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default BookRecommendationsPage;

"use client"
import BookRecommendationCard from "./BookRecommendationCard";
import { api } from "~/trpc/react";
import AddNewBookForm from "./AddNewBookForm";
import MobileAddBook from "./MobileAddNewBook";
import LoaderComponent from "../LoaderComponent";
import { useState } from "react";
import { Search, Filter, BookOpen, Plus, Star, TrendingUp, Users, Library } from "lucide-react";

function BookRecommendationsPage({ userId }: { userId: string | undefined }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("all");
    
    const { data: books, isLoading, error } = api.mentorsData.getBookByMentorId.useQuery({}) || [];

    // Filter books based on search and genre
    const filteredBooks = books?.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             book.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesGenre = selectedGenre === 'all' || book.genre.toLowerCase() === selectedGenre.toLowerCase();
        
        return matchesSearch && matchesGenre;
    }) || [];

    // Get unique genres for filter
    const genres = Array.from(new Set(books?.map(book => book.genre) || []));

    // Statistics
    const stats = {
        totalBooks: books?.length || 0,
        genres: genres.length,
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
                {/* Header Skeleton */}
                <div className="max-w-7xl mx-auto mb-8">
                    <div className="text-center mb-8">
                        <div className="h-12 bg-purple-500/20 rounded-lg mb-4 w-96 mx-auto animate-pulse"></div>
                        <div className="h-6 bg-purple-500/10 rounded-lg w-2/3 mx-auto animate-pulse"></div>
                    </div>
                    
                    {/* Stats Skeleton */}
                    <div className="flex items-center justify-center gap-6 mb-8">
                        <div className="h-8 bg-purple-500/20 rounded-full w-32 animate-pulse"></div>
                        <div className="h-6 bg-purple-500/10 rounded w-1 animate-pulse"></div>
                        <div className="h-8 bg-purple-500/20 rounded-full w-28 animate-pulse"></div>
                    </div>
                </div>

                {/* Content Skeleton */}
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="flex-1">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
                                        <div className="h-6 bg-purple-500/20 rounded mb-4"></div>
                                        <div className="h-4 bg-purple-500/10 rounded mb-2 w-1/2"></div>
                                        <div className="h-4 bg-purple-500/10 rounded mb-4 w-1/3"></div>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-purple-500/10 rounded"></div>
                                            <div className="h-4 bg-purple-500/10 rounded w-3/4"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="hidden lg:block w-96">
                            <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
                                <div className="h-6 bg-purple-500/20 rounded mb-6"></div>
                                <div className="space-y-4">
                                    <div className="h-12 bg-purple-500/10 rounded"></div>
                                    <div className="h-12 bg-purple-500/10 rounded"></div>
                                    <div className="h-24 bg-purple-500/10 rounded"></div>
                                    <div className="h-12 bg-purple-500/20 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-12 h-12 text-red-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Error Loading Books</h3>
                    <p className="text-red-400 mb-6">Failed to fetch book recommendations. Please try again.</p>
                    <button 
                        onClick={() => window.location.reload()}
                        className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 
                            text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
            {/* Mobile Add Button */}
            <MobileAddBook />

            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
                        bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Book Recommendations
                    </h1>
                </div>

     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 mb-8">
  <div className="flex flex-wrap gap-4">
    {/* Book Count */}
    <div className="flex items-center gap-3 px-4 py-3 bg-purple-500/10 border border-purple-400/30 rounded-lg min-h-[64px] hover:scale-[1.02] transition w-[calc(50%-0.5rem)] sm:w-auto">
      <div className="p-2 bg-purple-500/20 rounded-md">
        <BookOpen className="w-5 h-5 text-purple-300" />
      </div>
      <div className="flex items-center gap-x-2 text-purple-300 font-medium">
  <div className="text-lg font-bold">{stats.totalBooks}</div>
  <div className="text-sm text-purple-400/80">
    {stats.totalBooks === 1 ? 'Book' : 'Books'}
  </div>
</div>

    </div>

    {/* Genre Count */}
    <div className="flex items-center gap-3 px-4 py-3 bg-blue-500/10 border border-blue-400/30 rounded-lg min-h-[64px] hover:scale-[1.02] transition w-[calc(50%-0.5rem)] sm:w-auto">
      <div className="p-2 bg-blue-500/20 rounded-md">
        <Library className="w-5 h-5 text-blue-300" />
      </div>
      <div className="flex items-center gap-x-2 text-blue-300 font-medium">
  <div className="text-lg font-bold">{stats.genres}</div>
  <div className="text-sm text-blue-400/80">
    {stats.genres === 1 ? 'Genre' : 'Genres'}
  </div>
</div>

    </div>

    {/* Search */}
    <div className="relative w-full sm:flex-1 min-h-[64px]">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search books, authors..."
        className="w-full h-full pl-10 pr-4 py-3 rounded-lg bg-black/50 border border-purple-500/30 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
      />
    </div>

    {/* Genre Filter */}
    <div className="relative w-full sm:w-[200px] min-h-[64px]">
      <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
        className="w-full h-full pl-10 pr-8 py-3 rounded-lg bg-black/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-500 appearance-none cursor-pointer"
      >
        <option value="all">All Genres</option>
        {genres.map((genre) => (
          <option key={genre} value={genre}>{genre}</option>
        ))}
      </select>
    </div>
  </div>
</div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto">
                {!books || books.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <BookOpen className="w-12 h-12 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">No Book Recommendations Yet</h3>
                        <p className="text-gray-400 mb-6">
                            Start building your library by adding your first book recommendation!
                        </p>
                        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
                            text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
                            flex items-center gap-2 mx-auto lg:hidden">
                            <Plus className="w-5 h-5" />
                            Add First Book
                        </button>
                    </div>
                ) : filteredBooks.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="w-12 h-12 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">No Books Found</h3>
                        <p className="text-gray-400 mb-6">
                            No books match your search "{searchQuery}" 
                            {selectedGenre !== 'all' && ` in ${selectedGenre}`}. 
                            Try different keywords or browse all genres.
                        </p>
                        <button 
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedGenre("all");
                            }}
                            className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 
                                text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-6">
                        {/* Books Grid */}
                        <div className="flex-1">
                            {/* Results Count */}
                            <div className="mb-6">
                                <p className="text-gray-300">
                                    {filteredBooks.length === books.length 
                                        ? `Showing all ${books.length} book${books.length !== 1 ? 's' : ''}`
                                        : `Found ${filteredBooks.length} of ${books.length} book${books.length !== 1 ? 's' : ''}`
                                    }
                                    {searchQuery && ` for "${searchQuery}"`}
                                    {selectedGenre !== 'all' && ` in ${selectedGenre}`}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                                {filteredBooks.map((book, index) => (
                                    <BookRecommendationCard
                                        key={index}
                                        title={book.title}
                                        author={book.author}
                                        genre={book.genre}
                                        description={book.description}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Desktop Add Form Sidebar */}
                        <div className="hidden lg:block w-96">
                            <AddNewBookForm />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BookRecommendationsPage;