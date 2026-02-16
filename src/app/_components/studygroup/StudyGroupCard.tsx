// // import { Loader } from "lucide-react";
// // import { useSession } from "next-auth/react";
// // import { useRouter } from "next/navigation";
// // import React, { useState } from "react";
// // import { toast, ToastContainer } from "react-toastify";
// // import { api } from "~/trpc/react";

// // interface StudyGroupCardProps {
// //     id: string;
// //     title: string;
// //     description: string;
// //     createdBy: string;
// //     createdAt: string;
// //     ownerId: string;
// //     isMember : boolean
// // }

// // const StudyGroupCard: React.FC<StudyGroupCardProps> = ({ id, title, description, createdBy, createdAt, ownerId,isMember }) => {
// //     const router = useRouter();
// //     const { data: session } = useSession();
// //     const loginId = session?.user.id;
// //     const [isLoading, setIsLoading] = useState(false);
// //     const [isMemb, setIsMember] = useState(isMember);

// //     const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
// //         onSuccess:()=>{
// //             setIsMember(true)
// //             toast.success("Joined study group")

// //         }
        
// //     })


// //     function handleGroup(): void {
// //         if (isLoading) return; // Prevent multiple clicks
// //         setIsLoading(true);

// //         const query = new URLSearchParams({ title, description}).toString();
// //         router.push(`/studygroup/${id}?${query}`);
// //     }

// //     function handleOwnerClick() {
// //         if (isLoading) return; // Prevent multiple clicks
// //         setIsLoading(true);
// //         router.push(`/studygrpOwner/${ownerId}`);
// //     }

// //     return (
// //         <div
// //             className={`group bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 
// //             backdrop-blur-sm border border-purple-500/20 rounded-xl p-4 pb-2
// //             hover:border-purple-500/40 transition-all duration-300 cursor-pointer
// //             hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
// //             ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
// //         >
// //             {/* Title */}
// //             <h3
// //                 className="text-xl font-semibold mb-3 text-transparent bg-clip-text 
// //                 bg-gradient-to-r from-purple-400 to-pink-400"
// //                 onClick={handleGroup}
// //             >
// //                 {isLoading ? <Loader/> : title}
// //             </h3>

// //             {/* Description */}
// //             <p
// //                 className="text-gray-300 mb-4 line-clamp-2" // Limit to 2 lines text off 
// //                 onClick={handleGroup}
// //             >
// //                 {isLoading ? "Redirecting..." : description}
// //             </p>

// //             {/* Footer */}
// //             <div
// //                 className="flex items-center justify-between pt-3 border-t border-purple-500/20"
// //                 onClick={handleOwnerClick}
// //             >
// //                 <div className="flex items-center gap-2">
// //                     {/* Avatar */}
// //                     <div className="w-8 h-8 rounded-full bg-gradient-to-r 
// //         from-purple-600 to-pink-600 flex items-center justify-center 
// //         text-white font-semibold text-sm">
// //                         {createdBy.charAt(0).toUpperCase()}
// //                     </div>

// //                     {/* Creator Name */}
// //                     <span className="text-sm text-gray-400">{createdBy}</span>
// //                 </div>

// //                 {/* Right Section: Created Date & Participants */}
// //                 <div className="flex items-center gap-4">
// //                     {/* members Count */}
// //                     <span className="text-xs text-gray-400">
// //                         10XX members
// //                     </span>

// //                     {/* Created Date */}
// //                     <span className="text-xs text-gray-500">{createdAt}</span>
// //                 </div>
// //             </div>


// //             {/* 🔹 Join Group Button */}
// //             {!isMemb && loginId !== ownerId && (
// //                 <button
// //                     onClick={() => {
// //                        joinGroup.mutate({studyGroupId:id})
// //                     }}
// //                     className="mt-4 w-full rounded-lg bg-gradient-to-r from-purple-500 to-pink-500
// //                     text-white py-2 text-sm font-semibold shadow-md transition-all hover:scale-105"
// //                     disabled={joinGroup.isPending}
// //                 >
// //                     {joinGroup.isPending ? <Loader/> :" Join Group"}
// //                 </button>
// //             )}
            
// //             <ToastContainer/>
// //         </div>
// //     );
// // };

// // export default StudyGroupCard;

// import { Loader, Users, Calendar, ArrowRight } from "lucide-react";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import React, { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import { api } from "~/trpc/react";

// interface StudyGroupCardProps {
//     id: string;
//     title: string;
//     description: string;
//     createdBy: string;
//     createdAt: string;
//     ownerId: string;
//     isMember: boolean;
// }

// const StudyGroupCard: React.FC<StudyGroupCardProps> = ({ 
//     id, title, description, createdBy, createdAt, ownerId, isMember 
// }) => {
//     const router = useRouter();
//     const { data: session } = useSession();
//     const loginId = session?.user.id;
//     const [isLoading, setIsLoading] = useState(false);
//     const [isMemb, setIsMember] = useState(isMember);

//     const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
//         onSuccess: () => {
//             setIsMember(true);
//             toast.success("Joined study group successfully! 🎉");
//         },
//         onError: (error) => {
//             toast.error(error.message || "Failed to join group");
//         }
//     });

//     function handleGroup(): void {
//         if (isLoading) return;
//         setIsLoading(true);

//         const query = new URLSearchParams({ title, description }).toString();
//         router.push(`/studygroup/${id}?${query}`);
//     }

//     function handleOwnerClick() {
//         if (isLoading) return;
//         setIsLoading(true);
//         router.push(`/studygrpOwner/${ownerId}`);
//     }

//     const handleJoinGroup = () => {
//         joinGroup.mutate({ studyGroupId: id });
//     };

//     return (
//         <div className={`group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
//             backdrop-blur-sm border border-purple-500/20 rounded-xl p-6
//             hover:border-purple-500/40 transition-all duration-300 
//             hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
//             transform-gpu cursor-pointer
//             ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
//         >
//             <ToastContainer />
            
//             {/* Header */}
//             <div className="mb-4" onClick={handleGroup}>
//                 <div className="flex items-start justify-between mb-3">
//                     <h3 className="text-xl font-semibold text-transparent bg-clip-text 
//                         bg-gradient-to-r from-purple-400 to-pink-400 line-clamp-2 pr-2">
//                         {isLoading ? "Loading..." : title}
//                     </h3>
//                     <ArrowRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 
//                         transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 flex-shrink-0" />
//                 </div>
                
//                 {/* Description */}
//                 <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed mb-4">
//                     {isLoading ? "Loading description..." : description}
//                 </p>
//             </div>

//             {/* Stats */}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div className="bg-black/20 rounded-lg p-3 text-center">
//                     <Users className="w-5 h-5 text-blue-400 mx-auto mb-1" />
//                     <div className="text-sm font-semibold text-white">24</div>
//                     <div className="text-xs text-gray-400">Members</div>
//                 </div>
//                 <div className="bg-black/20 rounded-lg p-3 text-center">
//                     <Calendar className="w-5 h-5 text-green-400 mx-auto mb-1" />
//                     <div className="text-sm font-semibold text-white">12</div>
//                     <div className="text-xs text-gray-400">Tasks</div>
//                 </div>
//             </div>

//             {/* Footer */}
//             <div className="border-t border-purple-500/20 pt-4">
//                 <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center gap-2 cursor-pointer" onClick={handleOwnerClick}>
//                         <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 
//                             flex items-center justify-center text-white font-semibold text-sm">
//                             {createdBy.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                             <div className="text-sm text-gray-300 font-medium">{createdBy}</div>
//                             <div className="text-xs text-gray-500">{createdAt}</div>
//                         </div>
//                     </div>
                    
//                     {isMemb && (
//                         <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium 
//                             rounded-full border border-green-500/30">
//                             ✓ Joined
//                         </span>
//                     )}
//                 </div>

//                 {/* Join Button */}
//                 {!isMemb && loginId !== ownerId && (
//                     <button
//                         onClick={(e) => {
//                             e.stopPropagation();
//                             handleJoinGroup();
//                         }}
//                         disabled={joinGroup.isPending}
//                         className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600
//                             hover:from-purple-700 hover:to-pink-700 text-white text-sm font-medium 
//                             rounded-lg transition-all duration-300 hover:scale-105
//                             disabled:opacity-50 disabled:cursor-not-allowed
//                             flex items-center justify-center gap-2"
//                     >
//                         {joinGroup.isPending ? (
//                             <>
//                                 <Loader className="w-4 h-4 animate-spin" />
//                                 Joining...
//                             </>
//                         ) : (
//                             <>
//                                 <Users className="w-4 h-4" />
//                                 Join Group
//                             </>
//                         )}
//                     </button>
//                 )}

                
//             </div>
//         </div>
//     );
// };

// export default StudyGroupCard;

// import { Loader, Users, Calendar, ArrowRight, Clock, User } from "lucide-react";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import React, { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import { api } from "~/trpc/react";

// interface StudyGroupCardProps {
//     id: string;
//     title: string;
//     description: string;
//     createdBy: string;
//     createdAt: string;
//     ownerId: string;
//     isMember: boolean;
// }

// const StudyGroupCard: React.FC<StudyGroupCardProps> = ({ 
//     id, title, description, createdBy, createdAt, ownerId, isMember 
// }) => {
//     const router = useRouter();
//     const { data: session } = useSession();
//     const loginId = session?.user.id;
//     const [isNavigating, setIsNavigating] = useState(false);
//     const [isMemb, setIsMember] = useState(isMember);

//     // Get member count for this specific group
//     const { data: groupStats } = api.studyGroupRouter.countOfmembers.useQuery({ groupId: id });

//     const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
//         onSuccess: () => {
//             setIsMember(true);
//             toast.success("Joined study group successfully! 🎉", {
//                 position: "top-right",
//                 autoClose: 3000,
//             });
//         },
//         onError: (error) => {
//             toast.error(error.message || "Failed to join group", {
//                 position: "top-right",
//                 autoClose: 3000,
//             });
//         }
//     });

//     const handleGroupClick = (): void => {
//         if (isNavigating || joinGroup.isPending) return;
        
//         setIsNavigating(true);
//         const query = new URLSearchParams({ title, description }).toString();
//         router.push(`/studygroup/${id}?${query}`);
//     };

//     const handleOwnerClick = (e: React.MouseEvent) => {
//         e.stopPropagation();
//         if (isNavigating) return;
        
//         setIsNavigating(true);
//         router.push(`/studygrpOwner/${ownerId}`);
//     };

//     const handleJoinGroup = (e: React.MouseEvent) => {
//         e.stopPropagation();
//         if (!session) {
//             toast.info("Please sign in to join study groups");
//             return;
//         }
//         joinGroup.mutate({ studyGroupId: id });
//     };

//     const formatDate = (dateString: string) => {
//         try {
//             return new Date(dateString).toLocaleDateString('en-US', {
//                 month: 'short',
//                 day: 'numeric',
//                 year: 'numeric'
//             });
//         } catch {
//             return dateString;
//         }
//     };

//     const memberCount = groupStats?.membersCount || 0;
//     const isOwner = loginId === ownerId;

//     return (
//         <div className={`group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
//             backdrop-blur-sm border border-purple-500/20 rounded-xl p-6
//             hover:border-purple-500/40 transition-all duration-300 
//             hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
//             transform-gpu cursor-pointer relative overflow-hidden
//             ${isNavigating ? "opacity-50 pointer-events-none" : ""}`}
//             onClick={handleGroupClick}
//         >
//             <ToastContainer />
            
//             {/* Loading Overlay */}
//             {isNavigating && (
//                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-10">
//                     <Loader className="w-6 h-6 text-purple-400 animate-spin" />
//                 </div>
//             )}

//             {/* Background Pattern */}
//             <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
//                 <div className="w-full h-full rotate-45 transform translate-x-8 -translate-y-8 
//                     bg-gradient-to-r from-purple-500 to-pink-500 blur-xl"/>
//             </div>
            
//             {/* Header */}
//             <div className="relative mb-4">
//                 <div className="flex items-start justify-between mb-3">
//                     <h3 className="text-xl font-semibold text-transparent bg-clip-text 
//                         bg-gradient-to-r from-purple-400 to-pink-400 line-clamp-2 pr-2 flex-1">
//                         {title}
//                     </h3>
//                     <div className="flex items-center gap-2 flex-shrink-0">
                        
//                         <ArrowRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 
//                             transition-all duration-300 transform translate-x-2 group-hover:translate-x-0" />
//                     </div>
//                 </div>
                
//                 {/* Description */}
//                 <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed mb-4">
//                     {description}
//                 </p>
//             </div>

//             {/* Stats */}
//             <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div className="bg-black/20 rounded-lg p-3 text-center hover:bg-black/30 transition-colors">
//                     <Users className="w-5 h-5 text-blue-400 mx-auto mb-1" />
//                     <div className="text-sm font-semibold text-white">{memberCount}</div>
//                     <div className="text-xs text-gray-400">Members</div>
//                 </div>
                
//             </div>

//             {/* Footer */}
//             <div className="border-t border-purple-500/20 pt-4">
//                 <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" 
//                          onClick={handleOwnerClick}>
//                         <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 
//                             flex items-center justify-center text-white font-semibold text-sm">
//                             {createdBy.charAt(0).toUpperCase()}
//                         </div>
//                         <div>
//                             <div className="text-sm text-gray-300 font-medium flex items-center gap-1">
//                                 <User className="w-3 h-3" />
//                                 {createdBy}
//                             </div>
//                             <div className="text-xs text-gray-500 flex items-center gap-1">
//                                 <Clock className="w-3 h-3" />
//                                 {formatDate(createdAt)}
//                             </div>
//                         </div>
//                     </div>
                    
//                     {isMemb && (
//                         <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium 
//                             rounded-full border border-green-500/30 flex items-center gap-1">
//                             <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
//                                 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                             </svg>
//                             Joined
//                         </span>
//                     )}
//                 </div>

//                 {/* Action Button */}
//                 {!isMemb && !isOwner && (
//                     <button
//                         onClick={handleJoinGroup}
//                         disabled={joinGroup.isPending}
//                         className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600
//                             hover:from-purple-700 hover:to-pink-700 text-white text-sm font-medium 
//                             rounded-lg transition-all duration-300 hover:scale-105
//                             disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
//                             flex items-center justify-center gap-2"
//                     >
//                         {joinGroup.isPending ? (
//                             <>
//                                 <Loader className="w-4 h-4 animate-spin" />
//                                 Joining...
//                             </>
//                         ) : (
//                             <>
//                                 <Users className="w-4 h-4" />
//                                 Join Group
//                             </>
//                         )}
//                     </button>
//                 )}

                

//                 {isMemb && !isOwner && (
//                     <div className="w-full py-2.5 bg-green-500/20 text-green-300 text-sm font-medium 
//                         rounded-lg border border-green-500/30 text-center">
//                         Click to view group details
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default StudyGroupCard;

import { Loader, Users, ArrowRight, Clock, User } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { api } from "~/trpc/react";

interface StudyGroupCardProps {
    id: string;
    title: string;
    description: string;
    createdBy: string;
    createdAt: string;
    ownerId: string;
    isMember: boolean;
}

const StudyGroupCard: React.FC<StudyGroupCardProps> = ({ 
    id, title, description, createdBy, createdAt, ownerId, isMember 
}) => {
    const router = useRouter();
    const { data: session } = useSession();
    const loginId = session?.user.id;
    const [isNavigating, setIsNavigating] = useState(false);
    const [isMemb, setIsMember] = useState(isMember);

    // Get member count for this specific group
    const { data: groupStats } = api.studyGroupRouter.countOfmembers.useQuery({ groupId: id });

    const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
        onSuccess: () => {
            setIsMember(true);
            toast.success("Joined study group successfully! 🎉", {
                position: "top-right",
                autoClose: 3000,
            });
        },
        onError: (error) => {
            toast.error(error.message || "Failed to join group", {
                position: "top-right",
                autoClose: 3000,
            });
        }
    });

    const handleGroupClick = (): void => {
        if (isNavigating || joinGroup.isPending) return;
        
        setIsNavigating(true);
        const query = new URLSearchParams({ title, description }).toString();
        router.push(`/studygroup/${id}?${query}`);
    };

    const handleOwnerClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isNavigating) return;
        
        setIsNavigating(true);
        router.push(`/studygrpOwner/${ownerId}`);
    };

    const handleJoinGroup = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!session) {
            toast.info("Please sign in to join study groups");
            return;
        }
        joinGroup.mutate({ studyGroupId: id });
    };

    const formatDate = (dateString: string) => {
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        } catch {
            return dateString;
        }
    };

    const memberCount = groupStats?.membersCount || 0;
    const isOwner = loginId === ownerId;

    return (
        <div className={`group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
            backdrop-blur-sm border border-purple-500/20 rounded-xl p-4 sm:p-6
            hover:border-purple-500/40 transition-all duration-300 
            hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
            transform-gpu cursor-pointer relative overflow-hidden
            ${isNavigating ? "opacity-50 pointer-events-none" : ""}`}
            onClick={handleGroupClick}
        >
            <ToastContainer />
            
            {/* Loading Overlay */}
            {isNavigating && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-10">
                    <Loader className="w-6 h-6 text-purple-400 animate-spin" />
                </div>
            )}

            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <div className="w-full h-full rotate-45 transform translate-x-8 -translate-y-8 
                    bg-gradient-to-r from-purple-500 to-pink-500 blur-xl"/>
            </div>
            
            {/* Header with Title and Member Count */}
            <div className="relative mb-4">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h3 className="text-lg sm:text-xl font-semibold text-transparent bg-clip-text 
                                bg-gradient-to-r from-purple-400 to-pink-400 line-clamp-2 flex-1 min-w-0">
                                {title}
                            </h3>
                            
                            {/* Member Count Badge */}
                            <div className="flex items-center gap-1 bg-black/30 rounded-full px-2 py-1 
                                border border-blue-500/30 flex-shrink-0">
                                <Users className="w-3 h-3 text-blue-400" />
                                <span className="text-xs font-medium text-blue-400">
                                    {memberCount}
                                </span>
                            </div>
                        </div>
                        
                        {/* Status Badges */}
                        <div className="flex items-center gap-2 mb-2">
                            
                            {isMemb && !isOwner && (
                                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-medium 
                                    rounded-full border border-green-500/30 flex items-center gap-1">
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    Joined
                                </span>
                            )}
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <ArrowRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 
                            transition-all duration-300 transform translate-x-2 group-hover:translate-x-0" />
                    </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4">
                    {description}
                </p>
            </div>

            {/* Footer */}
            <div className="border-t border-purple-500/20 pt-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity flex-1 min-w-0" 
                         onClick={handleOwnerClick}>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 
                            flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                            {createdBy.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="text-sm text-gray-300 font-medium flex items-center gap-1 truncate">
                                <User className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{createdBy}</span>
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="w-3 h-3 flex-shrink-0" />
                                <span>{formatDate(createdAt)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                {!isMemb && !isOwner && (
                    <button
                        onClick={handleJoinGroup}
                        disabled={joinGroup.isPending}
                        className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600
                            hover:from-purple-700 hover:to-pink-700 text-white text-sm font-medium 
                            rounded-lg transition-all duration-300 hover:scale-105
                            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                            flex items-center justify-center gap-2"
                    >
                        {joinGroup.isPending ? (
                            <>
                                <Loader className="w-4 h-4 animate-spin" />
                                Joining...
                            </>
                        ) : (
                            <>
                                <Users className="w-4 h-4" />
                                Join Group
                            </>
                        )}
                    </button>
                )}

                {isMemb && !isOwner && (
                    <div className="w-full py-2.5 bg-green-500/20 text-green-300 text-sm font-medium 
                        rounded-lg border border-green-500/30 text-center">
                        Click to view group details
                    </div>
                )}

                
            </div>
        </div>
    );
};

export default StudyGroupCard;