// 'use client'
// import { useState } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import { api } from "~/trpc/react";
// import { 
//     Target, 
//     Plus, 
    
//     Users, 
//     Trophy, 
   
//     Search, 
//     Filter,
//     PlayCircle,
//     CheckCircle,
   
    
   
//     X,
//     Loader,
   
//     Lightbulb
// } from 'lucide-react';

// // Enhanced Challenge Interface
// interface Challenge {
//     id: string;
//     title: string;
//     description: string;
    
//     createdBy: string;
//     createdAt: string;
//     participants?: number;
    
    
//     category: string;
    
//     isActive: boolean;
//     isJoined?: boolean;
// }

// // Sample challenges data
// const sampleChallenges: Challenge[] = [
//     {
//         id: '1',
//         title: '21-Day Coding Streak',
//         description: 'Solve at least one coding problem every day for 21 days. Build consistency in your programming practice and improve your problem-solving skills.',
      
//         createdBy: 'Alex Chen',
//         createdAt: 'January 15, 2025',
//         participants: 156,
        
        
//         category: 'Programming',
        
//         isActive: true,
//         isJoined: false
//     },
//     {
//         id: '2',
//         title: '30-Day Reading Challenge',
//         description: 'Read at least 20 pages every day for a month. Expand your knowledge and develop a strong reading habit.',
      
//         createdBy: 'Sarah Johnson',
//         createdAt: 'January 10, 2025',
//         participants: 234,
       
        
//         category: 'Education',
       
//         isActive: true,
//         isJoined: true
//     },
//     {
//         id: '3',
//         title: '14-Day Fitness Bootcamp',
//         description: 'Complete daily workout routines and track your fitness progress. Perfect for building healthy exercise habits.',
       
//         createdBy: 'Mike Rodriguez',
//         createdAt: 'January 5, 2025',
//         participants: 89,
        
        
//         category: 'Health & Fitness',
        
//         isActive: false,
//         isJoined: false
//     },
//     {
//         id: '4',
//         title: '7-Day Mindfulness Journey',
//         description: 'Practice meditation and mindfulness exercises daily. Reduce stress and improve mental clarity.',
        
//         createdBy: 'Emma Wilson',
//         createdAt: 'January 12, 2025',
//         participants: 178,
      
        
//         category: 'Wellness',
        
//         isActive: true,
//         isJoined: false
//     }
// ];

// // Challenge Card Component
// const ChallengeCard = ({ challenge, onJoin }: { challenge: Challenge; onJoin: (id: string) => void }) => {
//     const [isJoining, setIsJoining] = useState(false);

//     const getColor = (status: string) => {
//         switch(status) {
//             case 'Active': return 'bg-green-500/20 text-green-400 border-green-500/30';
//             case 'Joined': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
//             case 'Ended': return 'bg-red-500/20 text-red-400 border-red-500/30';
//             default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
//         }
//     };


//     const handleJoin = async () => {
//         setIsJoining(true);
//         try {
//             await onJoin(challenge.id);
//         } finally {
//             setIsJoining(false);
//         }
//     };

//     return (
//         <div className="group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
//             backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden
//             hover:border-purple-500/40 transition-all duration-300 
//             hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
//             transform-gpu">
            
//             {/* Header */}
//             <div className="p-6 pb-4">
//                 <div className="flex items-start justify-between mb-3">
//                     <div className="flex items-center gap-2">
//                         <div className="p-2 bg-purple-500/20 rounded-lg">
//                             <Target className="w-5 h-5 text-purple-400" />
//                         </div>
//                         {challenge.isActive && (
//                             <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 
//                                 text-green-400 rounded-full text-xs border border-green-500/30">
//                                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
//                                 Active
//                             </div>
//                         )}
//                         {challenge.isJoined && (
//                             <div className="flex items-center gap-1 px-2 py-1 bg-blue-500/20 
//                                 text-blue-400 rounded-full text-xs border border-blue-500/30">
//                                 <CheckCircle className="w-3 h-3" />
//                                 Joined
//                             </div>
//                         )}
//                     </div>
//                     <div className={`inline-block px-4 py-1  text-xs font-medium border ${getColor(challenge.id.status)}`}>
//                         <Users className="w-4 h-4 text-green-400 mx-auto mb-1" />
//                         <div className="text-sm font-semibold text-white">{challenge.participants}</div>
//                     </div>
//                 </div>

//                 <h3 className="text-xl font-semibold text-transparent bg-clip-text 
//                     bg-gradient-to-r from-purple-400 to-pink-400 mb-2 line-clamp-2">
//                     {challenge.title}
//                 </h3>

//                 <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed mb-0">
//                     {challenge.description}
//                 </p>

                
//             </div>

           

//             {/* Footer */}
//             <div className="border-t border-purple-500/20 p-4">
//                 <div className="flex items-center justify-between mb-3">
//                     <div className="flex items-center gap-2">
//                         <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 
//                             flex items-center justify-center text-white font-semibold text-xs">
//                             {challenge.createdBy.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                             <div className="text-xs text-gray-300">{challenge.createdBy}</div>
//                             <div className="text-xs text-gray-500">{challenge.createdAt}</div>
//                         </div>
//                     </div>
//                     <div className="text-xs text-purple-300">{challenge.category}</div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-2">
//                     {!challenge.isJoined ? (
//                         <button 
//                             onClick={handleJoin}
//                             disabled={isJoining || !challenge.isActive}
//                             className="flex items-center justify-center gap-1 px-3 py-2 
//                                 bg-gradient-to-r from-emerald-600 to-teal-600 
//                                 hover:from-emerald-700 hover:to-teal-700 
//                                 text-white text-xs font-medium rounded-lg transition-all duration-300 hover:scale-105
//                                 disabled:opacity-50 disabled:cursor-not-allowed col-span-2"
//                         >
//                             {isJoining ? (
//                                 <>
//                                     <Loader className="w-3 h-3 animate-spin" />
//                                     Joining...
//                                 </>
//                             ) : (
//                                 <>
//                                     <PlayCircle className="w-3 h-3" />
//                                     {challenge.isActive ? 'Join Challenge' : 'Challenge Ended'}
//                                 </>
//                             )}
//                         </button>
//                     ) : (
//                         <>
//                             <button className="flex items-center justify-center gap-1 px-3 py-2 
//                                 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-lg 
//                                 border border-blue-500/30">
//                                 <CheckCircle className="w-3 h-3" />
//                                 Progress
//                             </button>
//                             <button className="flex items-center justify-center gap-1 px-3 py-2 
//                                 bg-gradient-to-r from-pink-800 to-pink-700 
//                                 hover:from-pink-900 hover:to-pink-800 
//                                 text-gray-200 text-xs font-medium rounded-lg transition-all duration-300 
//                                 hover:scale-105 border border-gray-700 hover:border-gray-600">
//                                 <Trophy className="w-3 h-3" />
//                                 Leaderboard
//                             </button>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// // Create Challenge Modal Component
// const CreateChallengeModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
//     const [formData, setFormData] = useState({
//         title: "",
//         durationDays: "",
//         description: "",
//         category: "",
//         difficulty: "Medium"
//     });

//     const createChallenge = api.challengeRouter.createChallenge.useMutation({
//         onSuccess: () => {
//             toast.success("Challenge created successfully! 🎉");
//             setFormData({
//                 title: "",
//                 durationDays: "",
//                 description: "",
//                 category: "",
//                 difficulty: "Medium"
//             });
//             onClose();
//         },
//         onError: (error) => {
//             toast.error(`Failed to create challenge: ${error.message}`);
//         },
//     });

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = () => {
//         if (!formData.title.trim() || !formData.description.trim() || !formData.durationDays) {
//             toast.error("Please fill in all required fields.");
//             return;
//         }

//         if (Number(formData.durationDays) <= 0 || Number(formData.durationDays) > 365) {
//             toast.error("Duration must be between 1 and 365 days.");
//             return;
//         }

//         createChallenge.mutate({
//             title: formData.title,
//             description: formData.description,
//             durationDays: Number(formData.durationDays)
//         });
//     };

//     if (!isOpen) return null;

//     return (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//             <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
//                 rounded-xl w-full max-w-2xl border border-purple-500/20 
//                 shadow-xl shadow-purple-500/10 animate-in zoom-in-50">
                
//                 {/* Header */}
//                 <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
//                     <div className="flex items-center gap-3">
//                         <div className="p-3 bg-purple-500/20 rounded-lg">
//                             <Target className="w-6 h-6 text-purple-400" />
//                         </div>
//                         <div>
//                             <h2 className="text-xl font-semibold text-white">Create New Challenge</h2>
//                             <p className="text-sm text-gray-400">Design an engaging challenge for the community</p>
//                         </div>
//                     </div>
//                     <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg">
//                         <X className="w-5 h-5" />
//                     </button>
//                 </div>

//                 {/* Form */}
//                 <div className="p-6 space-y-6">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div className="md:col-span-2">
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Challenge Title *
//                             </label>
//                             <input
//                                 type="text"
//                                 name="title"
//                                 value={formData.title}
//                                 onChange={handleChange}
//                                 placeholder="Enter a compelling challenge title..."
//                                 className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
//                                     text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
//                                 maxLength={100}
//                             />
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Duration (Days) *
//                             </label>
//                             <input
//                                 type="number"
//                                 name="durationDays"
//                                 value={formData.durationDays}
//                                 onChange={handleChange}
//                                 placeholder="e.g., 21, 30, 60"
//                                 min="1"
//                                 max="365"
//                                 className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
//                                     text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
//                             />
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Category
//                             </label>
//                             <select
//                                 name="category"
//                                 value={formData.category}
//                                 onChange={handleChange}
//                                 className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
//                                     text-white focus:outline-none focus:border-purple-500"
//                             >
//                                 <option value="">Select Category</option>
//                                 <option value="Programming">Programming</option>
//                                 <option value="Education">Education</option>
//                                 <option value="Health & Fitness">Health & Fitness</option>
//                                 <option value="Wellness">Wellness</option>
//                                 <option value="Productivity">Productivity</option>
//                                 <option value="Creative">Creative</option>
//                             </select>
//                         </div>

//                         <div className="md:col-span-2">
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Description & Rules *
//                             </label>
//                             <textarea
//                                 name="description"
//                                 value={formData.description}
//                                 onChange={handleChange}
//                                 placeholder="Describe the challenge, rules, goals, and what participants will achieve..."
//                                 className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
//                                     text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 
//                                     resize-none h-32"
//                                 maxLength={500}
//                             />
//                         </div>
//                     </div>

//                     {/* Tips */}
//                     <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
//                         <h4 className="text-sm font-medium text-purple-300 mb-2 flex items-center gap-2">
//                             <Lightbulb className="w-4 h-4" />
//                             Challenge Creation Tips:
//                         </h4>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-400">
//                             <div>• Set clear, achievable daily tasks</div>
//                             <div>• Include progress tracking methods</div>
//                             <div>• Define success criteria clearly</div>
//                             <div>• Add motivational elements</div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="flex gap-3 p-6 border-t border-purple-500/20">
//                     <button
//                         onClick={onClose}
//                         className="flex-1 bg-gray-800/50 text-gray-300 font-medium py-3 px-6 rounded-lg 
//                             border border-purple-500/20 transition-all duration-300 hover:scale-[1.02] 
//                             hover:bg-purple-500/10 hover:text-purple-300"
//                     >
//                         Cancel
//                     </button>
//                     <button
//                         onClick={handleSubmit}
//                         disabled={createChallenge.isPending}
//                         className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white 
//                             font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-[1.02] 
//                             hover:shadow-lg hover:shadow-purple-500/20 disabled:opacity-50 
//                             disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                     >
//                         {createChallenge.isPending ? (
//                             <>
//                                 <Loader className="w-4 h-4 animate-spin" />
//                                 Creating...
//                             </>
//                         ) : (
//                             <>
//                                 <Target className="w-4 h-4" />
//                                 Create Challenge
//                             </>
//                         )}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // Main Challenges Page Component
// function MyChallenges() {
//     const [searchQuery, setSearchQuery] = useState('');
//     const [selectedCategory, setSelectedCategory] = useState('all');
//     const [selectedDifficulty, setSelectedDifficulty] = useState('all');
//     const [isCreating, setIsCreating] = useState(false);
//     const [challenges] = useState(sampleChallenges);

//     // Filter challenges based on search and filters
//     const filteredChallenges = challenges.filter(challenge => {
//         const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                              challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
//         const matchesCategory = selectedCategory === 'all' || challenge.category === selectedCategory;
        
        
//         return matchesSearch && matchesCategory ;
//     });

//     const handleJoinChallenge = async (challengeId: string) => {
//         // Simulate API call
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         toast.success('Joined challenge successfully! 🎉');
//         console.log('Joined challenge:', challengeId);
//     };

//     const stats = {
//         totalChallenges: challenges.length,
//         activeChallenges: challenges.filter(c => c.isActive).length,
//         joinedChallenges: challenges.filter(c => c.isJoined).length,
//         completedChallenges: 3 // This would come from API
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
//             <ToastContainer />
            
//             {/* Header */}
//             <div className="max-w-7xl mx-auto mb-8">
//                 <div className="text-center mb-8">
//                     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
//                         bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                         Daily Challenges
//                     </h1>
//                     <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//                         Join engaging challenges to build habits, track progress, and achieve your goals
//                     </p>
//                 </div>

//                 {/* Stats Dashboard */}
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-purple-500/20 rounded-lg">
//                                 <Target className="w-6 h-6 text-purple-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-purple-400">{stats.totalChallenges}</div>
//                                 <div className="text-sm text-gray-400">Available</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-blue-500/20 rounded-lg">
//                                 <PlayCircle className="w-6 h-6 text-blue-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-blue-400">{stats.joinedChallenges}</div>
//                                 <div className="text-sm text-gray-400">Joined</div>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
//                         hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-green-500/20 rounded-lg">
//                                 <CheckCircle className="w-6 h-6 text-green-400" />
//                             </div>
//                             <div>
//                                 <div className="text-2xl font-bold text-green-400">{stats.completedChallenges}</div>
//                                 <div className="text-sm text-gray-400">Completed</div>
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
//                                 placeholder="Search challenges..."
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
//                                         rounded-lg text-white focus:outline-none focus:border-purple-500"
//                                 >
//                                     <option value="all">All Categories</option>
//                                     <option value="Programming">Programming</option>
//                                     <option value="Education">Education</option>
//                                     <option value="Health & Fitness">Health & Fitness</option>
//                                     <option value="Wellness">Wellness</option>
//                                 </select>
//                             </div>
//                         </div>

//                         {/* Create Button */}
//                         <button
//                             onClick={() => setIsCreating(true)}
//                             className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r 
//                                 from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 
//                                 text-white font-medium rounded-lg transition-all duration-300 
//                                 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25
//                                 w-full lg:w-auto justify-center"
//                         >
//                             <Plus className="w-5 h-5" />
//                             <span>Create Challenge</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Challenges Grid */}
//             <div className="max-w-7xl mx-auto">
//                 {filteredChallenges.length === 0 ? (
//                     <div className="text-center py-16">
//                         <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <Target className="w-12 h-12 text-purple-400" />
//                         </div>
//                         <h3 className="text-xl font-semibold text-white mb-2">
//                             {searchQuery || selectedCategory !== 'all'  
//                                 ? "No challenges found" 
//                                 : "No challenges available"}
//                         </h3>
//                         <p className="text-gray-400 mb-6">
//                             {searchQuery || selectedCategory !== 'all' 
//                                 ? "Try adjusting your search or filters" 
//                                 : "Be the first to create a challenge!"}
//                         </p>
//                         <button
//                             onClick={() => setIsCreating(true)}
//                             className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 
//                                 text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
//                                 flex items-center gap-2 mx-auto"
//                         >
//                             <Plus className="w-5 h-5" />
//                             Create First Challenge
//                         </button>
//                     </div>
//                 ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                         {filteredChallenges.map((challenge) => (
//                             <ChallengeCard 
//                                 key={challenge.id} 
//                                 challenge={challenge} 
//                                 onJoin={handleJoinChallenge}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </div>

//             {/* Create Challenge Modal */}
//             <CreateChallengeModal
//                 isOpen={isCreating}
//                 onClose={() => setIsCreating(false)}
//             />
//         </div>
//     );
// }

// export default MyChallenges;


'use client';

import { useState, useMemo } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import {
  Plus,
  Target,
  Users,
  Search,
  Filter,
  PlayCircle,
  CheckCircle,
  Trophy,
  Calendar,
  X,
  Loader,
} from 'lucide-react';
import { api } from '~/trpc/react';

/*───────────────────────────────────────────────────────────
 * Types that exactly match your interface & form
 *──────────────────────────────────────────────────────────*/
interface Challenge {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  createdBy: string;
  createdAt: string;
  participants?: number;
  completionRate?: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  tags: string[];
  isActive: boolean;
}

/*───────────────────────────────────────────────────────────
 * Challenge <Card/>
 * (pixel-perfect copy of what you sent)
 *──────────────────────────────────────────────────────────*/
const ChallengeCard = ({ challenge }: { challenge: Challenge }) => {
  const getDifficultyColor = (d: string) =>
    d === 'Easy'
      ? 'bg-green-500/20 text-green-400 border-green-500/30'
      : d === 'Medium'
      ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      : 'bg-red-500/20 text-red-400 border-red-500/30';

  const getCompletionColor = (r: number) =>
    r >= 80 ? 'text-green-400' : r >= 60 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02] transform-gpu">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <Target className="h-5 w-5 text-purple-400" />
            </div>
            {challenge.isActive && (
              <div className="flex items-center gap-1 rounded-full border border-green-500/30 bg-green-500/20 px-2 py-1 text-xs text-green-400">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Active
              </div>
            )}
          </div>
          <span
            className={`inline-block rounded-full border px-2 py-1 text-xs font-medium ${getDifficultyColor(
              challenge.difficulty,
            )}`}
          >
            {challenge.difficulty}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-1 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-semibold text-transparent">
          {challenge.title}
        </h3>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300">
          {challenge.description}
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1">
          {challenge.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="rounded-md border border-purple-500/20 bg-purple-500/10 px-2 py-1 text-xs text-purple-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 pb-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <Calendar className="mx-auto mb-1 h-4 w-4 text-blue-400" />
            <div className="text-sm font-semibold text-white">
              {challenge.durationDays}
            </div>
            <div className="text-xs text-gray-400">Days</div>
          </div>
          <div className="text-center">
            <Users className="mx-auto mb-1 h-4 w-4 text-green-400" />
            <div className="text-sm font-semibold text-white">
              {challenge.participants ?? 0}
            </div>
            <div className="text-xs text-gray-400">Joined</div>
          </div>
          <div className="text-center">
            <Trophy className="mx-auto mb-1 h-4 w-4 text-yellow-400" />
            <div
              className={`text-sm font-semibold ${
                getCompletionColor(challenge.completionRate ?? 0)
              }`}
            >
              {challenge.completionRate ?? 0}%
            </div>
            <div className="text-xs text-gray-400">Success</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-purple-500/20 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-xs font-semibold text-white">
              {challenge.createdBy.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="text-xs text-gray-300">{challenge.createdBy}</div>
              <div className="text-xs text-gray-500">{challenge.createdAt}</div>
            </div>
          </div>
          <div className="text-xs text-purple-300">{challenge.category}</div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2 text-xs font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700">
            <PlayCircle className="h-3 w-3" />
            Join Challenge
          </button>
          <button className="flex items-center justify-center gap-1 rounded-lg border border-gray-700 bg-gradient-to-r from-pink-800 to-pink-700 px-3 py-2 text-xs font-medium text-gray-200 transition-all duration-300 hover:scale-105 hover:border-gray-600 hover:from-pink-900 hover:to-pink-800">
            <Trophy className="h-3 w-3" />
            Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};

/*───────────────────────────────────────────────────────────
 * Create-Challenge <Modal/>
 * (unchanged visually, but fires a tRPC mutation)
 *──────────────────────────────────────────────────────────*/
const CreateChallengeModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [form, setForm] = useState({
    title: '',
    durationDays: '',
    description: '',
    category: '',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
  });

  const utils = api.useUtils();
  const createMut = api.challenge.createChallenge.useMutation({
    onSuccess: () => {
      toast.success('Challenge created successfully! 🎉');
      utils.challenge.getAll.invalidate();
      onClose();
      setForm({
        title: '',
        durationDays: '',
        description: '',
        category: '',
        difficulty: 'Medium',
      });
    },
    onError: err => toast.error(err.message),
  });

  /* validation & submit */
  const handleSubmit = () => {
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !Number(form.durationDays)
    ) {
      toast.error('Please fill in all required fields.');
      return;
    }
    createMut.mutate({
      title: form.title,
      description: form.description,
      durationDays: Number(form.durationDays),
      category: form.category || 'General',
      difficulty: form.difficulty,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl animate-in zoom-in-50 rounded-xl border border-purple-500/20 bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 shadow-xl shadow-purple-500/10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-500/20 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-500/20 p-3">
              <Target className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">
                Create New Challenge
              </h2>
              <p className="text-sm text-gray-400">
                Design an engaging challenge for your community
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-6 p-6">
          {/* title */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Challenge Title *
              </label>
              <input
                type="text"
                name="title"
                maxLength={100}
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="Enter a compelling challenge title..."
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
              <div className="mt-1 text-right text-xs text-gray-500">
                {form.title.length}/100
              </div>
            </div>

            {/* duration */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Duration (Days) *
              </label>
              <input
                type="number"
                min={1}
                max={365}
                name="durationDays"
                value={form.durationDays}
                onChange={e => setForm({ ...form, durationDays: e.target.value })}
                placeholder="e.g., 30"
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value="">Select Category</option>
                <option value="Health & Fitness">Health & Fitness</option>
                <option value="Programming">Programming</option>
                <option value="Education">Education</option>
                <option value="Wellness">Wellness</option>
                <option value="Productivity">Productivity</option>
                <option value="Creative">Creative</option>
              </select>
            </div>

            {/* difficulty buttons */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Difficulty Level
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['Easy', 'Medium', 'Hard'] as const).map(level => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setForm({ ...form, difficulty: level })}
                    className={`rounded-lg border p-3 transition-all duration-300 ${
                      form.difficulty === level
                        ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                        : 'bg-black/30 border-purple-500/20 text-gray-400 hover:border-purple-500/40'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* description */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Description &amp; Rules *
              </label>
              <textarea
                name="description"
                maxLength={500}
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the challenge, rules, goals, and what participants will achieve..."
                className="h-32 w-full resize-none rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
              <div className="mt-1 text-right text-xs text-gray-500">
                {form.description.length}/500
              </div>
            </div>
          </div>

          {/* tips */}
          <div className="rounded-lg border border-purple-500/20 bg-purple-500/10 p-4 text-xs text-gray-400">
            <h4 className="mb-2 text-sm font-medium text-purple-300">
              💡 Challenge Creation Tips:
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              <div>• Set clear, achievable daily tasks</div>
              <div>• Include progress tracking methods</div>
              <div>• Define success criteria</div>
              <div>• Add motivational elements</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 border-t border-purple-500/20 p-6">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-purple-500/20 bg-gray-800/50 py-3 px-6 font-medium text-gray-300 transition-all duration-300 hover:scale-[1.02] hover:bg-purple-500/10 hover:text-purple-300"
          >
            Cancel
          </button>
          <button
            disabled={createMut.isPending}
            onClick={handleSubmit}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 py-3 px-6 font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createMut.isPending ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Target className="h-4 w-4" />
                Create Challenge
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/*───────────────────────────────────────────────────────────
 * MAIN PAGE
 *──────────────────────────────────────────────────────────*/
export default function DailyChallengesPage() {
  /* UI state */
  const [isModal, setModal] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  /* fetch live challenges */
  const { data: raw = [], isLoading } = api.challenge.getAll.useQuery();

  const challenges: Challenge[] = useMemo(
  () =>
    (raw as ServerChallenge[]).map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      durationDays: c.durationDays ?? 0,
      createdBy: c.createdBy ?? "Mentor",
      createdAt: new Date(c.createdAt).toLocaleDateString(),
      participants: c.participants ?? c._count?.participants ?? 0,
      completionRate: c.completionRate ?? 0,
      difficulty: (c.difficulty as Challenge["difficulty"]) ?? "Medium",
      category: c.category,
      tags: (c.tags as string[]) ?? [],
      isActive: c.isActive,
    })),
  [raw],
);

  /* derived stats */
  const stats = {
    totalChallenges: challenges.length,
    activeChallenges: challenges.filter(c => c.isActive).length,
    totalParticipants: challenges.reduce(
      (sum, c) => sum + (c.participants ?? 0),
      0,
    ),
    avgCompletionRate: Math.round(
      challenges.reduce((s, c) => s + (c.completionRate ?? 0), 0) /
        (challenges.length || 1),
    ),
  };

  /* client-side filters (search, category, difficulty) */
  const filtered = challenges.filter(c => {
    const searchMatch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const catMatch =
      selectedCategory === 'all' || c.category === selectedCategory;
    const diffMatch =
      selectedDifficulty === 'all' || c.difficulty === selectedDifficulty;
    return searchMatch && catMatch && diffMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
      <ToastContainer />

      {/* Header */}
      <div className="mx-auto mb-8 max-w-7xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
            Daily Challenges
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Create engaging challenges to motivate your community and track
            their progress
          </p>
        </div>

        {/* Stats dashboard (only first two tiles kept for brevity) */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          <div className="rounded-xl border border-purple-500/20 bg-black/30 p-4 transition-all duration-300 hover:scale-105 hover:border-purple-500/40 backdrop-blur-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-500/20 p-2">
                <Target className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-400">
                  {stats.totalChallenges}
                </div>
                <div className="text-sm text-gray-400">Total Challenges</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/20 bg-black/30 p-4 transition-all duration-300 hover:scale-105 hover:border-purple-500/40 backdrop-blur-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/20 p-2">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">
                  {stats.totalParticipants}
                </div>
                <div className="text-sm text-gray-400">Participants</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm">
          <div className="flex flex-col gap-4 lg:flex-row">
            {/* search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search challenges..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* category + difficulty */}
            <div className="flex gap-4">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="rounded-lg border border-purple-500/30 bg-black/50 py-3 pl-10 pr-8 text-white focus:border-purple-500 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  <option value="Health & Fitness">Health & Fitness</option>
                  <option value="Programming">Programming</option>
                  <option value="Education">Education</option>
                  <option value="Wellness">Wellness</option>
                </select>
              </div>

              <select
                value={selectedDifficulty}
                onChange={e => setSelectedDifficulty(e.target.value)}
                className="rounded-lg border border-purple-500/30 bg-black/50 py-3 px-4 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value="all">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            {/* create button */}
            <button
              onClick={() => setModal(true)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg hover:shadow-emerald-500/25 lg:w-auto"
            >
              <Plus className="h-5 w-5" />
              <span>Create Challenge</span>
            </button>
          </div>
        </div>
      </div>

      {/* Challenge grid */}
      <div className="mx-auto max-w-7xl">
        {isLoading ? (
          <p className="py-16 text-center text-gray-400">Loading…</p>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
              <Target className="h-12 w-12 text-purple-400" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-white">
              {search || selectedCategory !== 'all' || selectedDifficulty !== 'all'
                ? 'No challenges found'
                : 'No challenges yet'}
            </h3>
            <p className="mb-6 text-gray-400">
              {search || selectedCategory !== 'all' || selectedDifficulty !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Create your first challenge to get started'}
            </p>
            <button
              onClick={() => setModal(true)}
              className="mx-auto flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
            >
              <Plus className="h-5 w-5" />
              Create First Challenge
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map(ch => (
              <ChallengeCard key={ch.id} challenge={ch} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <CreateChallengeModal isOpen={isModal} onClose={() => setModal(false)} />
    </div>
  );
}
