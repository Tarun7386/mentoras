// // import { useState } from "react";
// // import StudyGroupsList from "./StudyGroupsList";
// // import CreateStudyGroupForm from "./CreateStudyGroupForm";
// // import { ToastContainer } from "react-toastify";

// // const StudyGroupsPage: React.FC = () => {
// //     const [isCreating, setIsCreating] = useState(false);

// //     return (
// //         <div className="p-4 sm:p-6 lg:p-8 ">
// //             <ToastContainer />
// //             { (
// //                 <>
// //                     <div className="mb-8 flex justify-center">
// //                         <button onClick={() => setIsCreating(true)} className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-purple-500/25 flex items-center gap-2">
// //                             Create Study Group
// //                         </button>
// //                     </div>
// //                     <StudyGroupsList ownerId={undefined}  />
// //                 </>
// //             )}
            
// //             {isCreating && <CreateStudyGroupForm onClose={() => setIsCreating(false)}/>}
// //         </div>
// //     );
// // };

// // export default StudyGroupsPage;

// // import { useState } from "react";
// // import StudyGroupsList from "./StudyGroupsList";
// // import CreateStudyGroupForm from "./CreateStudyGroupForm";
// // import { ToastContainer } from "react-toastify";
// // import { Plus, Users, BookOpen, TrendingUp, Search } from "lucide-react";

// // const StudyGroupsPage: React.FC = () => {
// //     const [isCreating, setIsCreating] = useState(false);
// //     const [searchQuery, setSearchQuery] = useState("");

// //     return (
// //         <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
// //             <ToastContainer />
            
// //             {/* Header Section */}
// //             <div className="max-w-7xl mx-auto mb-8">
// //                 <div className="text-center mb-8">
// //                     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
// //                         bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
// //                         Study Groups
// //                     </h1>
// //                     <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
// //                         Create and manage study groups to collaborate with learners and track their progress
// //                     </p>
// //                 </div>

// //                 {/* Stats Cards */}
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
// //                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
// //                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
// //                         <div className="flex items-center gap-3">
// //                             <div className="p-2 bg-purple-500/20 rounded-lg">
// //                                 <Users className="w-6 h-6 text-purple-400" />
// //                             </div>
// //                             <div>
// //                                 <div className="text-2xl font-bold text-purple-400">12</div>
// //                                 <div className="text-sm text-gray-400">Total Groups</div>
// //                             </div>
// //                         </div>
// //                     </div>
                    
// //                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
// //                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
// //                         <div className="flex items-center gap-3">
// //                             <div className="p-2 bg-blue-500/20 rounded-lg">
// //                                 <BookOpen className="w-6 h-6 text-blue-400" />
// //                             </div>
// //                             <div>
// //                                 <div className="text-2xl font-bold text-blue-400">248</div>
// //                                 <div className="text-sm text-gray-400">Total Members</div>
// //                             </div>
// //                         </div>
// //                     </div>
                    
                    
                    
                    
// //                 </div>

// //                 {/* Action Bar */}
// //                 <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 mb-8">
// //                     <div className="flex flex-col lg:flex-row gap-4 items-center">
// //                         {/* Search */}
// //                         <div className="flex-1 w-full relative">
// //                             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
// //                             <input
// //                                 type="text"
// //                                 placeholder="Search study groups..."
// //                                 value={searchQuery}
// //                                 onChange={(e) => setSearchQuery(e.target.value)}
// //                                 className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
// //                                     rounded-lg text-white placeholder-gray-500 focus:outline-none 
// //                                     focus:border-purple-500 transition-colors duration-300"
// //                             />
// //                         </div>

// //                         {/* Create Button */}
// //                         <button
// //                             onClick={() => setIsCreating(true)}
// //                             className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r 
// //                                 from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
// //                                 text-white font-medium rounded-lg transition-all duration-300 
// //                                 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25
// //                                 w-full lg:w-auto justify-center"
// //                         >
// //                             <Plus className="w-5 h-5" />
// //                             <span>Create Study Group</span>
// //                         </button>
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Main Content */}
// //             {!isCreating ? (
// //                 <div className="max-w-7xl mx-auto">
// //                     <StudyGroupsList ownerId={undefined} searchQuery={searchQuery} />
// //                 </div>
// //             ) : null}
            
// //             {isCreating && (
// //                 <div className="max-w-2xl mx-auto">
// //                     <CreateStudyGroupForm onClose={() => setIsCreating(false)} />
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default StudyGroupsPage;

// import { useState } from "react";
// import { Search, Plus, Users, BookOpen, TrendingUp, Filter } from "lucide-react";

// // Mock data for demonstration
// // const mockGroups = [
// //     {
// //         id: "1",
// //         title: "Advanced React Development",
// //         description: "Master React hooks, context, and advanced patterns. Learn to build scalable applications with modern React techniques and best practices for 2024.",
// //         createdBy: "John Doe",
// //         createdAt: "2024-01-15",
// //         ownerId: "owner1",
// //         isMember: true,
// //         memberCount: 24,
// //         tasksCount: 8,
// //         category: "Programming",
// //         difficulty: "Advanced",
// //         isActive: true
// //     },
// //     {
// //         id: "2", 
// //         title: "GATE 2025 Preparation",
// //         description: "Comprehensive GATE preparation with daily practice problems, mock tests, and doubt resolution sessions.",
// //         createdBy: "Sarah Wilson",
// //         createdAt: "2024-01-10",
// //         ownerId: "owner2", 
// //         isMember: false,
// //         memberCount: 156,
// //         tasksCount: 45,
// //         category: "Academic",
// //         difficulty: "Intermediate",
// //         isActive: true
// //     },
// //     {
// //         id: "3",
// //         title: "UI/UX Design Fundamentals", 
// //         description: "Learn design principles, user research, prototyping, and modern design tools.",
// //         createdBy: "Mike Johnson",
// //         createdAt: "2024-01-08",
// //         ownerId: "owner3",
// //         isMember: true,
// //         memberCount: 89,
// //         tasksCount: 12,
// //         category: "Design",
// //         difficulty: "Beginner",
// //         isActive: false
// //     }
// // ];

// const StudyGroupCard = ({ group, onJoin }) => {
//     const [isLoading, setIsLoading] = useState(false);

//     const handleJoin = async () => {
//         setIsLoading(true);
//         await onJoin(group.id);
//         setIsLoading(false);
//     };

//     const getDifficultyColor = (difficulty) => {
//         switch(difficulty) {
//             case 'Beginner': return 'bg-green-500/20 text-green-400 border-green-500/30';
//             case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
//             case 'Advanced': return 'bg-red-500/20 text-red-400 border-red-500/30';
//             default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
//         }
//     };

//     return (
//         <div className="group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
//             backdrop-blur-sm border border-purple-500/20 rounded-xl p-6
//             hover:border-purple-500/40 transition-all duration-300 
//             hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
//             transform-gpu">
            
//             {/* Header */}
//             <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-2 mb-2">
//                         <h3 className="text-xl font-semibold text-transparent bg-clip-text 
//                             bg-gradient-to-r from-purple-400 to-pink-400 truncate">
//                             {group.title}
//                         </h3>
                        
//                     </div>
//                     <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(group.difficulty)}`}>
//                         {group.difficulty}
//                     </span>
//                 </div>
//                 <div className="text-right">
//                     <div className="text-sm text-purple-300">{group.category}</div>
//                 </div>
//             </div>

//             {/* Description */}
//             <p className="text-gray-300 text-sm line-clamp-3 mb-4 leading-relaxed">
//                 {group.description}
//             </p>

//             {/* Stats */}
//             <div className="grid grid-cols-3 gap-4 mb-4">
//                 <div className="text-center p-2 rounded-lg bg-black/20">
//                     <Users className="w-4 h-4 text-blue-400 mx-auto mb-1" />
//                     <div className="text-sm font-semibold text-white">{group.memberCount}</div>
//                     <div className="text-xs text-gray-400">Members</div>
//                 </div>
//                 <div className="text-center p-2 rounded-lg bg-black/20">
//                     <BookOpen className="w-4 h-4 text-green-400 mx-auto mb-1" />
//                     <div className="text-sm font-semibold text-white">{group.tasksCount}</div>
//                     <div className="text-xs text-gray-400">Tasks</div>
//                 </div>
               
//             </div>

//             {/* Footer */}
//             <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
//                 <div className="flex items-center gap-2">
//                     <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 
//                         flex items-center justify-center text-white font-semibold text-sm">
//                         {group.createdBy.charAt(0).toUpperCase()}
//                     </div>
//                     <div>
//                         <div className="text-sm text-gray-300">{group.createdBy}</div>
//                         <div className="text-xs text-gray-500">{group.createdAt}</div>
//                     </div>
//                 </div>

//                 {!group.isMember && (
//                     <button
//                         onClick={handleJoin}
//                         disabled={isLoading}
//                         className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600
//                             hover:from-purple-700 hover:to-pink-700 text-white text-sm font-medium 
//                             rounded-lg transition-all duration-300 hover:scale-105
//                             disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                         {isLoading ? "Joining..." : "Join Group"}
//                     </button>
//                 )}
//                 {group.isMember && (
//                     <span className="px-4 py-2 bg-green-500/20 text-green-400 text-sm font-medium 
//                         rounded-lg border border-green-500/30">
//                         Joined ✓
//                     </span>
//                 )}
//             </div>
//         </div>
//     );
// };

// const CreateGroupModal = ({ isOpen, onClose }) => {
//     const [formData, setFormData] = useState({
//         title: '',
//         description: '',
//         category: '',
//         difficulty: 'Beginner'
//     });

//     if (!isOpen) return null;

//     const handleSubmit = () => {
//         if (!formData.title || !formData.description || !formData.category) {
//             alert('Please fill in all required fields');
//             return;
//         }
        
//         // Handle submission
//         console.log('Creating group:', formData);
//         onClose();
//     };

//     return (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//             <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
//                 rounded-xl p-6 w-full max-w-md border border-purple-500/20">
                
//                 <div className="flex items-center justify-between mb-6">
//                     <h2 className="text-xl font-semibold text-white">Create Study Group</h2>
//                     <button 
//                         onClick={onClose}
//                         className="text-gray-400 hover:text-white transition-colors"
//                     >
//                         <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                         </svg>
//                     </button>
//                 </div>

//                 <div className="space-y-4">
//                     <div>
//                         <label className="block text-sm font-medium text-gray-300 mb-2">
//                             Group Title *
//                         </label>
//                         <input
//                             type="text"
//                             value={formData.title}
//                             onChange={(e) => setFormData({...formData, title: e.target.value})}
//                             className="w-full px-3 py-2 bg-black/50 border border-purple-500/30 
//                                 rounded-lg text-white placeholder-gray-500 focus:outline-none 
//                                 focus:border-purple-500"
//                             placeholder="Enter group title..."
//                         />
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-300 mb-2">
//                             Description *
//                         </label>
//                         <textarea
//                             value={formData.description}
//                             onChange={(e) => setFormData({...formData, description: e.target.value})}
//                             className="w-full px-3 py-2 bg-black/50 border border-purple-500/30 
//                                 rounded-lg text-white placeholder-gray-500 focus:outline-none 
//                                 focus:border-purple-500 resize-none h-24"
//                             placeholder="Describe your study group..."
//                         />
//                     </div>

//                     <div className="grid grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Category *
//                             </label>
//                             <select
//                                 value={formData.category}
//                                 onChange={(e) => setFormData({...formData, category: e.target.value})}
//                                 className="w-full px-3 py-2 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white focus:outline-none focus:border-purple-500"
//                             >
//                                 <option value="">Select...</option>
//                                 <option value="Programming">Programming</option>
//                                 <option value="Academic">Academic</option>
//                                 <option value="Design">Design</option>
//                                 <option value="Business">Business</option>
//                                 <option value="Language">Language</option>
//                             </select>
//                         </div>
                        
//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Difficulty
//                             </label>
//                             <select
//                                 value={formData.difficulty}
//                                 onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
//                                 className="w-full px-3 py-2 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white focus:outline-none focus:border-purple-500"
//                             >
//                                 <option value="Beginner">Beginner</option>
//                                 <option value="Intermediate">Intermediate</option>
//                                 <option value="Advanced">Advanced</option>
//                             </select>
//                         </div>
//                     </div>

//                     <div className="flex gap-3 pt-4">
//                         <button
//                             onClick={handleSubmit}
//                             className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 
//                                 text-white font-medium py-3 px-6 rounded-lg
//                                 transition-all duration-300 hover:scale-[1.02] 
//                                 hover:shadow-lg hover:shadow-purple-500/20"
//                         >
//                             Create Group
//                         </button>
//                         <button
//                             onClick={onClose}
//                             className="flex-1 bg-gray-800/50 text-gray-300 font-medium 
//                                 py-3 px-6 rounded-lg border border-purple-500/20
//                                 transition-all duration-300 hover:scale-[1.02] 
//                                 hover:bg-purple-500/10 hover:text-purple-300"
//                         >
//                             Cancel
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default function EnhancedStudyGroupsPage() {
//     const [isCreating, setIsCreating] = useState(false);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [selectedCategory, setSelectedCategory] = useState('all');
//     const [selectedDifficulty, setSelectedDifficulty] = useState('all');
//     const [groups] = useState(mockGroups);

//     const handleJoinGroup = async (groupId) => {
//         // Simulate API call
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         console.log('Joined group:', groupId);
//     };

//     // Filter groups based on search and filters
//     const filteredGroups = groups.filter(group => {
//         const matchesSearch = group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                              group.description.toLowerCase().includes(searchQuery.toLowerCase());
//         const matchesCategory = selectedCategory === 'all' || group.category === selectedCategory;
//         const matchesDifficulty = selectedDifficulty === 'all' || group.difficulty === selectedDifficulty;
        
//         return matchesSearch && matchesCategory && matchesDifficulty;
//     });

//     const stats = {
//         totalGroups: groups.length,
//         totalMembers: groups.reduce((sum, group) => sum + group.memberCount, 0),
//         myGroups: groups.filter(group => group.isMember).length,
//         activeGroups: groups.filter(group => group.isActive).length
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//             {/* Header Section */}
//             <div className="max-w-7xl mx-auto mb-8">
//                 <div className="text-center mb-8">
//                     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
//                         bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                         Study Groups
//                     </h1>
//                     <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//                         Create and join study groups to collaborate, learn, and achieve your goals together
//                     </p>
//                 </div>

//                 {/* Stats Cards */}
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20">
//                         <div className="text-2xl font-bold text-purple-400">{stats.totalGroups}</div>
//                         <div className="text-sm text-gray-400">Total Groups</div>
//                     </div>
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20">
//                         <div className="text-2xl font-bold text-blue-400">{stats.totalMembers}</div>
//                         <div className="text-sm text-gray-400">Total Members</div>
//                     </div>
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20">
//                         <div className="text-2xl font-bold text-green-400">{stats.myGroups}</div>
//                         <div className="text-sm text-gray-400">My Groups</div>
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
//                                 placeholder="Search study groups..."
//                                 value={searchQuery}
//                                 onChange={(e) => setSearchQuery(e.target.value)}
//                                 className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white placeholder-gray-500 focus:outline-none 
//                                     focus:border-purple-500"
//                             />
//                         </div>

//                         {/* Filters */}
//                         <div className="flex gap-4">
//                             <div className="relative">
//                                 <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                                 <select
//                                     value={selectedCategory}
//                                     onChange={(e) => setSelectedCategory(e.target.value)}
//                                     className="pl-10 pr-8 py-3 bg-black/50 border border-purple-500/30 
//                                         rounded-lg text-white focus:outline-none focus:border-purple-500
//                                         appearance-none cursor-pointer"
//                                 >
//                                     <option value="all">All Categories</option>
//                                     <option value="Programming">Programming</option>
//                                     <option value="Academic">Academic</option>
//                                     <option value="Design">Design</option>
//                                     <option value="Business">Business</option>
//                                     <option value="Language">Language</option>
//                                 </select>
//                             </div>

//                             <select
//                                 value={selectedDifficulty}
//                                 onChange={(e) => setSelectedDifficulty(e.target.value)}
//                                 className="px-4 py-3 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white focus:outline-none focus:border-purple-500
//                                     appearance-none cursor-pointer"
//                             >
//                                 <option value="all">All Levels</option>
//                                 <option value="Beginner">Beginner</option>
//                                 <option value="Intermediate">Intermediate</option>
//                                 <option value="Advanced">Advanced</option>
//                             </select>
//                         </div>

//                         {/* Create Button */}
//                         <button
//                             onClick={() => setIsCreating(true)}
//                             className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r 
//                                 from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
//                                 text-white font-medium rounded-lg transition-all duration-300 
//                                 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
//                         >
//                             <Plus className="w-5 h-5" />
//                             <span className="hidden sm:inline">Create Group</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Groups Grid */}
//             <div className="max-w-7xl mx-auto">
//                 {filteredGroups.length === 0 ? (
//                     <div className="text-center py-16">
//                         <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <BookOpen className="w-12 h-12 text-purple-400" />
//                         </div>
//                         <h3 className="text-xl font-semibold text-white mb-2">No groups found</h3>
//                         <p className="text-gray-400 mb-6">
//                             {searchQuery || selectedCategory !== 'all' || selectedDifficulty !== 'all' 
//                                 ? "Try adjusting your search or filters" 
//                                 : "Create your first study group to get started"}
//                         </p>
//                         <button
//                             onClick={() => setIsCreating(true)}
//                             className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
//                                 text-white font-medium rounded-lg hover:scale-105 transition-all duration-300"
//                         >
//                             Create Study Group
//                         </button>
//                     </div>
//                 ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                         {filteredGroups.map((group) => (
//                             <StudyGroupCard 
//                                 key={group.id} 
//                                 group={group} 
//                                 onJoin={handleJoinGroup}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </div>

//             {/* Create Group Modal */}
//             <CreateGroupModal 
//                 isOpen={isCreating} 
//                 onClose={() => setIsCreating(false)} 
//             />
//         </div>
//     );
// }


// import { useState } from "react";
// import { Search, Plus, Users, BookOpen, TrendingUp, Filter } from "lucide-react";
// import { ToastContainer } from "react-toastify";
// import StudyGroupsList from "./StudyGroupsList";
// import CreateStudyGroupForm from "./CreateStudyGroupForm";
// import { api } from "~/trpc/react";
// import LoaderComponent from "../LoaderComponent";

// const StudyGroupsPage: React.FC = () => {
//     const [isCreating, setIsCreating] = useState(false);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [selectedCategory, setSelectedCategory] = useState('all');
//     const [selectedDifficulty, setSelectedDifficulty] = useState('all');

//     // Fetch user's study groups for stats
//     const { data: userGroups } = api.studyGroupRouter.getStudyGroupsByMe.useQuery({ ownerId: undefined });
//     const { data: memberGroups } = api.studyGroupRouter.getMemberStudyGrp.useQuery();

//     // Calculate stats
//     const stats = {
//         totalGroups: userGroups?.length || 0,
//         totalMembers: userGroups?.reduce((sum, group) => sum + (group.memberCount || 0), 0) || 0,
//         myGroups: memberGroups?.length || 0,
//         activeGroups: userGroups?.filter(group => group.isActive !== false).length || 0
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//             <ToastContainer />
            
//             {/* Header Section */}
//             <div className="max-w-7xl mx-auto mb-8">
//                 <div className="text-center mb-8">
//                     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
//                         bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                         Study Groups
//                     </h1>
//                     <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//                         Create and join study groups to collaborate, learn, and achieve your goals together
//                     </p>
//                 </div>

//                 {/* Stats Cards */}
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-purple-500/20 rounded-lg">
//                                 <Users className="w-6 h-6 text-purple-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-purple-400">{stats.totalGroups}</div>
//                                 <div className="text-sm text-gray-400">Created Groups</div>
//                             </div>
//                         </div>
//                     </div>
                    
                    
                    

                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-yellow-500/20 rounded-lg">
//                                 <Users className="w-6 h-6 text-yellow-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-yellow-400">{stats.totalMembers}</div>
//                                 <div className="text-sm text-gray-400">Total Members</div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Search and Actions Bar */}
//                 <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 mb-8">
//                     <div className="flex flex-col lg:flex-row gap-4">
//                         {/* Search */}
//                         <div className="flex-1 relative">
//                             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                             <input
//                                 type="text"
//                                 placeholder="Search study groups..."
//                                 value={searchQuery}
//                                 onChange={(e) => setSearchQuery(e.target.value)}
//                                 className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
//                                     rounded-lg text-white placeholder-gray-500 focus:outline-none 
//                                     focus:border-purple-500 transition-colors duration-300"
//                             />
//                         </div>

//                         {/* Create Button */}
//                         <button
//                             onClick={() => setIsCreating(true)}
//                             className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r 
//                                 from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
//                                 text-white font-medium rounded-lg transition-all duration-300 
//                                 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25
//                                 w-full lg:w-auto justify-center"
//                         >
//                             <Plus className="w-5 h-5" />
//                             <span>Create Study Group</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <div className="max-w-7xl mx-auto">
//                 <StudyGroupsList 
//                     ownerId={undefined} 
//                     searchQuery={searchQuery}
//                 />
//             </div>
            
//             {/* Create Group Modal */}
//             {isCreating && (
//                 <CreateStudyGroupForm onClose={() => setIsCreating(false)} />
//             )}
//         </div>
//     );
// };

// export default StudyGroupsPage;


import { useState } from "react";
import { Search, Plus, Users, BookOpen, TrendingUp, Filter } from "lucide-react";
import { ToastContainer } from "react-toastify";
import StudyGroupsList from "./StudyGroupsList";
import CreateStudyGroupForm from "./CreateStudyGroupForm";
import { api } from "~/trpc/react";
import LoaderComponent from "../LoaderComponent";

const StudyGroupsPage: React.FC = () => {
    const [isCreating, setIsCreating] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch user's study groups for stats
    const { data: userGroups } = api.studyGroupRouter.getStudyGroupsByMe.useQuery({ ownerId: undefined });
    const { data: memberGroups } = api.studyGroupRouter.getMemberStudyGrp.useQuery();

    // Calculate stats
    const stats = {
        totalGroups: userGroups?.length || 0,
        
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
            <ToastContainer />
            
            {/* Header Section */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="text-center mb-6">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
                        bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Study Groups
                    </h1>
                   
                </div>

                {/* Compact Stats and Search Section */}
                <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        
                        {/* Compact Stats */}
                        <div className="flex gap-3 sm:gap-4 flex-wrap justify-center lg:justify-start">
                            <div className="bg-black/40 rounded-lg p-3 border border-purple-500/30 
                                hover:border-purple-500/50 transition-all duration-300 hover:scale-105 min-w-[110px]">
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 bg-purple-500/20 rounded-md">
                                        <Users className="w-4 h-4 text-purple-400" />
                                    </div>
                                    <div>
                                        {/* <div className="text-lg font-bold text-purple-400">{stats.totalGroups} Created</div> */}
                                        <span className="text-purple-400 text-lg">{stats.totalGroups}</span>{' '}
                                        <span className="text-purple-300 ">Created</span>
                                    </div>
                                </div>
                            </div>
                            
                            
                            
                            
                        </div>

                        {/* Search and Create Button */}
                        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full lg:w-auto">
                            {/* Search */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search study groups..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
                                        rounded-lg text-white placeholder-gray-500 focus:outline-none 
                                        focus:border-purple-500 transition-colors duration-300"
                                />
                            </div>

                            {/* Create Button */}
                            <button
                                onClick={() => setIsCreating(true)}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r 
                                    from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
                                    text-white font-medium rounded-lg transition-all duration-300 
                                    hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25
                                    justify-center whitespace-nowrap"
                            >
                                <Plus className="w-5 h-5" />
                                <span className="hidden sm:inline">Create Study Group</span>
                                <span className="sm:hidden">Create</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto">
                <StudyGroupsList 
                    ownerId={undefined} 
                    searchQuery={searchQuery}
                />
            </div>
            
            {/* Create Group Modal */}
            {isCreating && (
                <CreateStudyGroupForm onClose={() => setIsCreating(false)} />
            )}
        </div>
    );
};

export default StudyGroupsPage;