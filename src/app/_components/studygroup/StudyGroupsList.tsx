// // import { api } from "~/trpc/react";
// // import StudyGroupCard from "./StudyGroupCard";
// // import LoaderComponent from "../LoaderComponent";

// // const StudyGroupsList = ({ ownerId }: { ownerId: string | undefined }) => {
// //     const { data: groups, isLoading, error } = api.studyGroupRouter.getStudyGroupsByMe.useQuery({ ownerId });

// //     if (error) {
// //         return <p className="text-red-500 text-center mt-4">Error fetching study groups.</p>;
// //     }

// //     if (isLoading) {
// //         return <LoaderComponent />
// //     }

// //     if (!groups || groups.length === 0) {
// //         return <p className="text-gray-500 text-center mt-4">{"You haven't created any study groups yet."}</p>;
// //     }

// //     return (
// //         <div className="max-w-2xl w-full mx-auto space-y-4 sm:space-y-6 pb-20">
// //             {groups.map((group) => (
// //                 <StudyGroupCard
// //                     key={group.id}
// //                     id={group.id}
// //                     title={group.title}
// //                     description={group.description}
// //                     createdBy={group.createdBy.name}
// //                     createdAt={group.createdAt.toLocaleDateString()}
// //                     ownerId={group.createdById}
// //                     isMember={group.isMember}
// //                 />
// //             ))}
// //         </div>
// //     );
// // };

// // export default StudyGroupsList;

// import { api } from "~/trpc/react";
// import StudyGroupCard from "./StudyGroupCard";
// import LoaderComponent from "../LoaderComponent";
// import { BookOpen, Plus } from "lucide-react";

// interface StudyGroupsListProps {
//     ownerId: string | undefined;
//     searchQuery?: string;
// }

// const StudyGroupsList = ({ ownerId, searchQuery = "" }: StudyGroupsListProps) => {
//     const { data: groups, isLoading, error } = api.studyGroupRouter.getStudyGroupsByMe.useQuery({ ownerId });

//     if (error) {
//         return (
//             <div className="text-center py-16">
//                 <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <BookOpen className="w-12 h-12 text-red-400" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white mb-2">Error Loading Groups</h3>
//                 <p className="text-red-400 mb-6">Failed to fetch study groups. Please try again.</p>
//                 <button 
//                     onClick={() => window.location.reload()}
//                     className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 
//                         text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
//                 >
//                     Retry
//                 </button>
//             </div>
//         );
//     }

//     if (isLoading) {
//         return (
//             <div className="max-w-4xl mx-auto">
//                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                     {[...Array(6)].map((_, i) => (
//                         <div key={i} className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 animate-pulse">
//                             <div className="h-6 bg-purple-500/20 rounded mb-4"></div>
//                             <div className="h-4 bg-purple-500/10 rounded mb-2"></div>
//                             <div className="h-4 bg-purple-500/10 rounded mb-4 w-3/4"></div>
//                             <div className="h-8 bg-purple-500/20 rounded"></div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         );
//     }

//     // Filter groups based on search query
//     const filteredGroups = groups?.filter(group => 
//         group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         group.description.toLowerCase().includes(searchQuery.toLowerCase())
//     ) || [];

//     if (!groups || groups.length === 0) {
//         return (
//             <div className="text-center py-16">
//                 <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <BookOpen className="w-12 h-12 text-purple-400" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white mb-2">No Study Groups Yet</h3>
//                 <p className="text-gray-400 mb-6">
//                     You haven't created any study groups yet. Create your first group to get started!
//                 </p>
//                 <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
//                     text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
//                     flex items-center gap-2 mx-auto">
//                     <Plus className="w-5 h-5" />
//                     Create Your First Group
//                 </button>
//             </div>
//         );
//     }

//     if (filteredGroups.length === 0 && searchQuery) {
//         return (
//             <div className="text-center py-16">
//                 <div className="w-24 h-24 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <BookOpen className="w-12 h-12 text-gray-400" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white mb-2">No Results Found</h3>
//                 <p className="text-gray-400 mb-6">
//                     No study groups match your search "{searchQuery}". Try different keywords.
//                 </p>
//             </div>
//         );
//     }

//     return (
//         <div className="max-w-7xl mx-auto">
//             {searchQuery && (
//                 <div className="mb-6">
//                     <p className="text-gray-300">
//                         Found {filteredGroups.length} group{filteredGroups.length !== 1 ? 's' : ''} 
//                         {searchQuery && ` for "${searchQuery}"`}
//                     </p>
//                 </div>
//             )}
            
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                 {filteredGroups.map((group) => (
//                     <StudyGroupCard
//                         key={group.id}
//                         id={group.id}
//                         title={group.title}
//                         description={group.description}
//                         createdBy={group.createdBy.name}
//                         createdAt={group.createdAt.toLocaleDateString()}
//                         ownerId={group.createdById}
//                         isMember={group.isMember}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default StudyGroupsList;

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
                    {[...Array(6)].map((_, i) => (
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
    }) || [];

    // Empty state - no groups created yet
    if (!groups || groups.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-12 h-12 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No Study Groups Yet</h3>
                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                    You haven't created any study groups yet. Create your first group to start collaborating with other learners!
                </p>
                <button 
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
                        text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
                        flex items-center gap-2 mx-auto"
                    onClick={() => {
                        // This should trigger the create modal in the parent component
                        const createButton = document.querySelector('[data-create-group]') as HTMLButtonElement;
                        createButton?.click();
                    }}
                >
                    <Plus className="w-5 h-5" />
                    Create Your First Group
                </button>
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
                    No study groups match your search "{searchQuery}". Try different keywords or check your spelling.
                </p>
                <button 
                    onClick={() => {
                        // Clear search - this should be handled by parent component
                        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
                        if (searchInput) {
                            searchInput.value = '';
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
            {searchQuery.trim() && (
                <div className="mb-6 p-4 bg-black/20 rounded-lg border border-purple-500/20">
                    <p className="text-gray-300">
                        Found <span className="text-purple-400 font-semibold">{filteredGroups.length}</span> group
                        {filteredGroups.length !== 1 ? 's' : ''} matching 
                        <span className="text-purple-400 font-semibold"> "{searchQuery}"</span>
                    </p>
                </div>
            )}
            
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