
"use client";
import BookRecommendationCard from "./BookRecommendationCard";
import { api } from "~/trpc/react";
import AddNewBookForm from "./AddNewBookForm";

import { useState } from "react";
import {
  Search,
  BookOpen,
  Plus,
  Library,
} from "lucide-react";

function BookRecommendationsPage({ userId }: { userId: string | undefined }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddingBook, setIsAddingBook] = useState(false);

  const {
    data: books,
    isLoading,
    error,
  } = api.mentorsData.getBookByMentorId.useQuery({}) ?? [];

  // Filter books based on search
  const filteredBooks =
    books?.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSearch;
    }) ?? [];

  // Statistics
  const stats = {
    totalBooks: books?.length ?? 0,
    totalGenres: books ? new Set(books.map((book) => book.genre)).size : 0,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
        {/* Header Skeleton */}
        <div className="mx-auto mb-8 max-w-7xl">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 h-12 w-96 animate-pulse rounded-lg bg-purple-500/20"></div>
            <div className="mx-auto h-6 w-2/3 animate-pulse rounded-lg bg-purple-500/10"></div>
          </div>

          {/* Stats Skeleton */}
          <div className="mb-8 flex items-center justify-center gap-6">
            <div className="h-8 w-32 animate-pulse rounded-full bg-purple-500/20"></div>
            <div className="h-6 w-1 animate-pulse rounded bg-purple-500/10"></div>
            <div className="h-8 w-28 animate-pulse rounded-full bg-purple-500/20"></div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="flex-1">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm"
                  >
                    <div className="mb-4 h-6 rounded bg-purple-500/20"></div>
                    <div className="mb-2 h-4 w-1/2 rounded bg-purple-500/10"></div>
                    <div className="mb-4 h-4 w-1/3 rounded bg-purple-500/10"></div>
                    <div className="space-y-2">
                      <div className="h-4 rounded bg-purple-500/10"></div>
                      <div className="h-4 w-3/4 rounded bg-purple-500/10"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-red-500/20">
            <BookOpen className="h-12 w-12 text-red-400" />
          </div>
          <h3 className="mb-2 text-xl font-semibold text-white">
            Error Loading Books
          </h3>
          <p className="mb-6 text-red-400">
            Failed to fetch book recommendations. Please try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
        {/* Book Recommendation Form Modal */}
        {isAddingBook && (
          <AddNewBookForm
            isModal={true}
            onClose={() => setIsAddingBook(false)}
          />
        )}

        {/* Header Section */}
        <div className="mx-auto mb-8 max-w-7xl">
          <div className="mb-8 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
              Book Recommendations
            </h1>
          </div>

          <div className="mb-8 rounded-xl border border-purple-500/20 bg-black/30 p-4 backdrop-blur-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Book Count */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3 rounded-lg border border-purple-400/30 bg-purple-500/10 px-2 py-2 transition hover:scale-[1.02]">
                  <div className="rounded-md bg-purple-500/20 p-2">
                   <BookOpen className="h-5 w-5 text-purple-300" />
                  </div>
                  <div className="flex items-center gap-x-2 font-medium text-purple-300">
                    <div className="text-lg font-bold">{stats.totalBooks}</div>
                    <div className="text-sm text-purple-400/80">
                      {stats.totalBooks === 1 ? "Book" : "Books"}
                    </div>
                  </div>
                </div>

               

                {/* Genre Count */}
                <div className="flex items-center gap-3 rounded-lg border border-purple-400/30 bg-purple-500/10 px-2 py-2 transition hover:scale-[1.02]">
                  <div className="rounded-md bg-purple-500/20 p-2">
                    
                     <Library className="h-5 w-5 text-purple-300" />
                  </div>
                  <div className="flex items-center gap-x-2 font-medium text-purple-300">
                    <div className="text-lg font-bold">{stats.totalGenres}</div>
                    <div className="text-sm text-purple-400/80">
                      {stats.totalGenres === 1 ? "Genre" : "Genres"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search books, authors..."
                  className="h-full w-full rounded-lg border border-purple-500/30 bg-black/50 py-4 pl-10 pr-4 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-400 transition-colors duration-200 hover:text-white"
                    aria-label="Clear search"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Add Book Button */}
              <button
                onClick={() => setIsAddingBook(true)}
                className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:from-purple-700 hover:to-pink-700 hover:shadow-lg hover:shadow-purple-500/25"
              >
                <Plus className="h-5 w-5" />
                <span className="hidden sm:inline">Add Book</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl">
          {!books || books.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
                <BookOpen className="h-12 w-12 text-purple-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">
                No Book Recommendations Yet
              </h3>
              <p className="mb-6 text-gray-400">
                Start building your library by adding your first book
                recommendation!
              </p>
              <button
                onClick={() => setIsAddingBook(true)}
                className="mx-auto flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
              >
                <Plus className="h-5 w-5" />
                Add Book
              </button>
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gray-500/20">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">
                No Books Found
              </h3>
              <p className="mb-6 text-gray-400">
                No books match your search &quot;{searchQuery}&quot;. Try different keywords.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                }}
                className="rounded-lg bg-gradient-to-r from-gray-600 to-gray-700 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div>
              {/* Results Count */}
              

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
          )}
        </div>
      </div>
    </>
  );
}

export default BookRecommendationsPage;