

import { api } from "~/trpc/react";
import StudyGroupCard from "./StudyGroupCard";
import LoaderComponent from "../LoaderComponent";
import { BookOpen, Plus, Search, AlertCircle } from "lucide-react";

interface StudyGroupsListProps {
    ownerId: string | undefined;
    searchQuery?: string;
}

const StudyGroupsList = ({ ownerId, searchQuery = "" }: StudyGroupsListProps) => {
    const { data: groups, isLoading, error, refetch } = api.studyGroupRouter.getStudyGroupsByMe.useQuery({ ownerId });

    // Loading state with skeleton
    if (isLoading) {
        return (
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
                            <div className="h-6 bg-purple-500/20 rounded mb-4"></div>
                            <div className="space-y-2 mb-4">
                                <div className="h-4 bg-purple-500/10 rounded"></div>
                                <div className="h-4 bg-purple-500/10 rounded w-3/4"></div>
                                <div className="h-4 bg-purple-500/10 rounded w-1/2"></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="h-16 bg-purple-500/10 rounded"></div>
                                <div className="h-16 bg-purple-500/10 rounded"></div>
                            </div>
                            <div className="h-10 bg-purple-500/20 rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="text-center py-16">
                <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-12 h-12 text-red-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Error Loading Groups</h3>
                <p className="text-red-400 mb-6">
                    {error.message || "Failed to fetch study groups. Please try again."}
                </p>
                <button 
                    onClick={() => refetch()}
                    className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 
                        text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
                        flex items-center gap-2 mx-auto"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Retry
                </button>
            </div>
        );
    }

    // Filter groups based on search query
    const filteredGroups = groups?.filter(group => {
        if (!searchQuery.trim()) return true;
        
        const searchLower = searchQuery.toLowerCase();
        return (
            group.title.toLowerCase().includes(searchLower) ||
            group.description.toLowerCase().includes(searchLower) ||
            group.createdBy.name.toLowerCase().includes(searchLower)
        );
    }) ?? [];

    // Empty state - no groups created yet
    if (!groups || groups.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-12 h-12 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No Study Groups Yet</h3>
                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                    You haven`t created any study groups yet. Create your first group to start collaborating with other learners!
                </p>
                
            </div>
        );
    }

    // No search results
    if (filteredGroups.length === 0 && searchQuery.trim()) {
        return (
            <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No Results Found</h3>
                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                    No study groups match your search &quot;{searchQuery}&quot;. Try different keywords or check your spelling.
                </p>
                <button 
                    onClick={() => {
                        // Clear search - this should be handled by parent component
                        const searchInput = document.querySelector('input[placeholder*="Search"]')!;
                        if (searchInput) {
                            (searchInput as HTMLInputElement).value = '';
                            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
                        }
                    }}
                    className="px-6 py-3 bg-gray-600 hover:bg-gray-700 
                        text-white font-medium rounded-lg transition-all duration-300"
                >
                    Clear Search
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto">
            {/* Search Results Header */}
           
            
            {/* Groups Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredGroups.map((group) => (
                    <StudyGroupCard
                        key={group.id}
                        id={group.id}
                        title={group.title}
                        description={group.description}
                        createdBy={group.createdBy.name}
                        createdAt={group.createdAt.toLocaleDateString()}
                        ownerId={group.createdById}
                        isMember={group.isMember}
                    />
                ))}
            </div>

            {/* Show more message if there are many results */}
            {filteredGroups.length > 9 && (
                <div className="text-center mt-8 p-4">
                    <p className="text-gray-400 text-sm">
                        Showing {filteredGroups.length} groups. Use search to find specific groups more quickly.
                    </p>
                </div>
            )}
        </div>
    );
};

export default StudyGroupsList;