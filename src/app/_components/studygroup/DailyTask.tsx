// "use client";
// import { useState } from "react";
// import TaskList from "./TaskList";
// import AddTaskModal from "./AddTaskModal";
// import { api } from "~/trpc/react";
// import ShareButton from "../ShareButton";
// import { toast, ToastContainer } from "react-toastify";
// import LoaderComponent from "../LoaderComponent";
// import { Loader } from "lucide-react";

// interface DailyTaskProps {
//   groupId: string;
//   groupName: string;
//   description: string;
// }

// const DailyTask: React.FC<DailyTaskProps> = ({
//   groupId,
//   groupName,
//   description,
// }) => {
//   const [isAddingTask, setIsAddingTask] = useState(false);
//   const [groupLink, setgroupLink] = useState("");

//   // Always call hooks in the same order
//   const {
//     data: isOwner,
//     isLoading,
//     error,
//   } = api.dailyTaskRouter.isGroupOwner.useQuery({ groupId: groupId });
//   const { data: countApi } = api.studyGroupRouter.countOfmembers.useQuery({
//     groupId: groupId,
//   });
//   const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
//   const [membersCount, setMembersCount] = useState(countApi?.membersCount ?? 0);
//   const [isMember, setIsMember] = useState(countApi?.isMember ?? false);

//   const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
//     onSuccess: () => {
//       toast.success("Joined study group");
//       setIsMember(true); // Update frontend membership status
//       setMembersCount((prev) => prev + 1); // Increase count by 1
//     },
//   });

//   // Function to copy the group link to the clipboard
//   const handleShare = () => {
//     const encodedGroupName = encodeURIComponent(groupName);
//     const encodedDescription = encodeURIComponent(description);
//     setgroupLink(
//       `/studygroup/${groupId}?groupName=${encodedGroupName}&description=${encodedDescription}`,
//     );
//   };

//   // Loading and error states
//   if (error) {
//     return "Error fetching";
//   }
//   if (isLoading) {
//     return <LoaderComponent />;
//   }

//   // Truncate the description if not expanded
//   const truncatedDescription =
//     description.length > 100 ? `${description.slice(0, 100)}...` : description;

//   return (
//     <div className="relative min-h-screen p-4 sm:p-6">
//       <ToastContainer />
//       <div className="mb-8 sm:mb-12">
//         <h1 className="mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-2xl lg:text-3xl">
//           {groupName}
//         </h1>

//         <div className="flex flex-col space-y-4">
//           <div className="relative rounded-xl bg-purple-500/5 p-4 shadow-sm transition-all duration-300 hover:border-purple-500/30 hover:shadow-purple-500/10">
//             <div className="space-y-2">
//             <p className="text-xs sm:text-sm md:text-base text-gray-300
//                 font-medium leading-relaxed break-words whitespace-pre-line
//                 w-full px-1 sm:px-0"
//             >                {isDescriptionExpanded ? description : truncatedDescription}
//               </p>

//               {description.length > 100 && (
//                 <button
//                   onClick={() =>
//                     setIsDescriptionExpanded(!isDescriptionExpanded)
//                   }
//                   className="group mt-2 inline-flex items-center gap-1 text-xs text-purple-400 transition-all duration-200 hover:text-purple-300 sm:text-sm"
//                 >
//                   <span>
//                     {isDescriptionExpanded ? "Show Less" : "Read More"}
//                   </span>
//                   <svg
//                     className={`h-4 w-4 transform transition-transform duration-200 ${isDescriptionExpanded ? "rotate-180" : ""} group-hover:translate-x-0.5`}
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M9 5l7 7-7 7"
//                     />
//                   </svg>
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Show Number of Members */}
//         {countApi && (
//           <span className="text-sm text-gray-400">Members: {membersCount}</span>
//         )}

//         {/* Buttons Section */}
//         <div className="flex w-full items-center justify-between gap-4">
//           <div className="flex flex-1 items-center gap-2">
//             <h3 className="whitespace-nowrap text-lg font-semibold text-purple-600 sm:text-xl">
//               Daily Tasks
//             </h3>
//             <div className="h-px flex-1 bg-gradient-to-r from-purple-500/30 to-transparent" />
//           </div>

//           <div className="flex gap-3">
//             {/* Share Button */}
//             <div onClick={handleShare}>
//               <ShareButton url={groupLink} />
//             </div>

//             {/* Join Group Button (Only show if user is not an owner) */}
//             {!isOwner && isMember && (
//               <button
//                 onClick={() => {
//                   joinGroup.mutate({ studyGroupId: groupId });
//                 }}
//                 className="flex transform items-center justify-center gap-1.5 rounded-xl bg-green-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-green-500 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
//                 disabled={joinGroup.isPending}
//               >
//                 ✅{" "}
//                 <span>{joinGroup.isPending ? <Loader /> : "Join Group"}</span>
//               </button>
//             )}

//             {/* Add Task Button (Only for owner) */}
//             {isOwner && (
//             <button
//     onClick={() => setIsAddingTask(true)}
//     className="flex items-center justify-center gap-1.5
//       rounded-xl text-xs sm:text-sm font-medium text-white
//       bg-gradient-to-r from-purple-600 to-pink-600
//       px-3 py-1.5 sm:px-4 sm:py-2
//       transition-all duration-300
//       hover:shadow-lg hover:shadow-purple-500/20
//       hover:scale-[1.02] active:scale-[0.98]
//       whitespace-nowrap"
//   >
//     <svg
//       className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         strokeWidth={2}
//         d="M12 4v16m8-8H4"
//       />
//     </svg>
//     <span className="xs:hidden">Add Task</span>
//   </button>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Task List */}
//       <TaskList groupId={groupId} isOwner={isOwner ?? false} />

//       {/* Add Task Modal */}
//       {isAddingTask && (
//         <AddTaskModal
//           groupId={groupId}
//           onClose={() => setIsAddingTask(false)}
//           isOwner={isOwner ?? false}
//         />
//       )}
//     </div>
//   );
// };

// export default DailyTask;

// "use client";
// import { useState } from "react";
// import TaskList from "./TaskList";
// import AddTaskModal from "./AddTaskModal";
// import { api } from "~/trpc/react";
// import ShareButton from "../ShareButton";
// import { toast, ToastContainer } from "react-toastify";
// import LoaderComponent from "../LoaderComponent";
// import { Loader, Plus, Users, BookOpen, TrendingUp, Share, Eye, EyeOff } from "lucide-react";

// interface DailyTaskProps {
//   groupId: string;
//   groupName: string;
//   description: string;
// }

// const DailyTask: React.FC<DailyTaskProps> = ({
//   groupId,
//   groupName,
//   description,
// }) => {
//   const [isAddingTask, setIsAddingTask] = useState(false);
//   const [groupLink, setgroupLink] = useState("");
//   const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

//   // Always call hooks in the same order
//   const {
//     data: isOwner,
//     isLoading,
//     error,
//   } = api.dailyTaskRouter.isGroupOwner.useQuery({ groupId: groupId });
//   const { data: countApi } = api.studyGroupRouter.countOfmembers.useQuery({
//     groupId: groupId,
//   });

//   const [membersCount, setMembersCount] = useState(countApi?.membersCount ?? 0);
//   const [isMember, setIsMember] = useState(countApi?.isMember ?? false);

//   const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
//     onSuccess: () => {
//       toast.success("Joined study group successfully! 🎉");
//       setIsMember(true);
//       setMembersCount((prev) => prev + 1);
//     },
//     onError: (error) => {
//       toast.error(error.message || "Failed to join group");
//     }
//   });

//   // Function to copy the group link to the clipboard
//   const handleShare = () => {
//     const encodedGroupName = encodeURIComponent(groupName);
//     const encodedDescription = encodeURIComponent(description);
//     setgroupLink(
//       `/studygroup/${groupId}?groupName=${encodedGroupName}&description=${encodedDescription}`,
//     );
//   };

//   // Loading and error states
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4">
//         <div className="text-center">
//           <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//             <BookOpen className="w-12 h-12 text-red-400" />
//           </div>
//           <h3 className="text-xl font-semibold text-white mb-2">Error Loading Group</h3>
//           <p className="text-red-400">Failed to load study group. Please try again.</p>
//         </div>
//       </div>
//     );
//   }

//   if (isLoading) {
//     return <LoaderComponent />;
//   }

//   // Truncate the description if not expanded
//   const truncatedDescription =
//     description.length > 100 ? `${description.slice(0, 100)}...` : description;

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6">
//       <ToastContainer />

//       <div className="max-w-6xl mx-auto">
//         {/* Header Section */}
//         <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-purple-500/20 mb-8">
//           <div className="flex flex-col lg:flex-row lg:items-start gap-6">
//             {/* Left Content */}
//             <div className="flex-1">
//               <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4
//                   bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//                 {groupName}
//               </h1>

//               {/* Description */}
//               <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 mb-6">
//                 <p className="text-gray-300 text-sm sm:text-base leading-relaxed break-words whitespace-pre-line">
//                   {isDescriptionExpanded ? description : truncatedDescription}
//                 </p>

//                 {description.length > 100 && (
//                   <button
//                     onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
//                     className="inline-flex items-center gap-1 mt-3 text-sm text-purple-400
//                         transition-all duration-200 hover:text-purple-300"
//                   >
//                     {isDescriptionExpanded ? (
//                       <>
//                         <EyeOff className="w-4 h-4" />
//                         Show Less
//                       </>
//                     ) : (
//                       <>
//                         <Eye className="w-4 h-4" />
//                         Read More
//                       </>
//                     )}
//                   </button>
//                 )}
//               </div>

//               {/* Stats */}
//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
//                 <div className="bg-black/20 rounded-lg p-4 text-center">
//                   <Users className="w-6 h-6 text-blue-400 mx-auto mb-2" />
//                   <div className="text-xl font-bold text-white">{membersCount}</div>
//                   <div className="text-sm text-gray-400">Members</div>
//                 </div>
//                 <div className="bg-black/20 rounded-lg p-4 text-center">
//                   <BookOpen className="w-6 h-6 text-green-400 mx-auto mb-2" />
//                   <div className="text-xl font-bold text-white"></div>
//                   <div className="text-sm text-gray-400">Tasks</div>
//                 </div>

//               </div>
//             </div>

//             {/* Right Actions */}
//             <div className="flex flex-col gap-3 lg:min-w-[200px]">
//               {/* Share Button */}
//               <div onClick={handleShare} className="w-full">
//                 <ShareButton url={groupLink} />
//               </div>

//               {/* Join Group Button */}
//               {!isOwner && !isMember && (
//                 <button
//                   onClick={() => joinGroup.mutate({ studyGroupId: groupId })}
//                   disabled={joinGroup.isPending}
//                   className="flex items-center justify-center gap-2 w-full px-4 py-3
//                       bg-gradient-to-r from-green-600 to-green-500
//                       hover:from-green-700 hover:to-green-600
//                       text-white font-medium rounded-lg transition-all duration-300
//                       hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {joinGroup.isPending ? (
//                     <>
//                       <Loader className="w-4 h-4 animate-spin" />
//                       Joining...
//                     </>
//                   ) : (
//                     <>
//                       <Users className="w-4 h-4" />
//                       Join Group
//                     </>
//                   )}
//                 </button>
//               )}

//               {isMember && !isOwner && (
//                 <div className="flex items-center justify-center gap-2 w-full px-4 py-3
//                     bg-green-500/20 text-green-400 font-medium rounded-lg border border-green-500/30">
//                   <Users className="w-4 h-4" />
//                   Member
//                 </div>
//               )}

//             </div>
//           </div>
//         </div>

//         {/* Tasks Section */}
//         <div className="bg-black/30 backdrop-blur-sm rounded-xl border border-purple-500/20 overflow-hidden">
//           {/* Tasks Header */}
//           <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-purple-500/20 rounded-lg">
//                 <BookOpen className="w-6 h-6 text-purple-400" />
//               </div>
//               <h2 className="text-xl font-semibold text-white">Daily Tasks</h2>
//             </div>

//             {/* Add Task Button (Only for owner) */}
//             {isOwner && (
//               <button
//                 onClick={() => setIsAddingTask(true)}
//                 className="flex items-center gap-2 px-4 py-2
//                     bg-gradient-to-r from-purple-600 to-pink-600
//                     hover:from-purple-700 hover:to-pink-700
//                     text-white font-medium rounded-lg transition-all duration-300
//                     hover:scale-105"
//               >
//                 <Plus className="w-4 h-4" />
//                 <span className="hidden sm:inline">Add Task</span>
//               </button>
//             )}
//           </div>

//           {/* Tasks Content */}
//           <div className="p-6">
//             <TaskList groupId={groupId} isOwner={isOwner ?? false} />
//           </div>
//         </div>

//         {/* Add Task Modal */}
//         {isAddingTask && (
//           <AddTaskModal
//             groupId={groupId}
//             onClose={() => setIsAddingTask(false)}
//             isOwner={isOwner ?? false}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default DailyTask;

// "use client";
// import { useState } from "react";
// import TaskList from "./TaskList";
// import AddTaskModal from "./AddTaskModal";
// import { api } from "~/trpc/react";
// import ShareButton from "../ShareButton";
// import { toast, ToastContainer } from "react-toastify";
// import LoaderComponent from "../LoaderComponent";
// import { Loader, Plus, Users, BookOpen, TrendingUp, Share, Eye, EyeOff } from "lucide-react";

// interface DailyTaskProps {
//   groupId: string;
//   groupName: string;
//   description: string;
// }

// const DailyTask: React.FC<DailyTaskProps> = ({
//   groupId,
//   groupName,
//   description,
// }) => {
//   const [isAddingTask, setIsAddingTask] = useState(false);
//   const [groupLink, setgroupLink] = useState("");
//   const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

//   // Always call hooks in the same order
//   const {
//     data: isOwner,
//     isLoading,
//     error,
//   } = api.dailyTaskRouter.isGroupOwner.useQuery({ groupId: groupId });
//   const { data: countApi } = api.studyGroupRouter.countOfmembers.useQuery({
//     groupId: groupId,
//   });

//   const [membersCount, setMembersCount] = useState(countApi?.membersCount ?? 0);
//   const [isMember, setIsMember] = useState(countApi?.isMember ?? false);

//   const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
//     onSuccess: () => {
//       toast.success("Joined study group successfully! 🎉");
//       setIsMember(true);
//       setMembersCount((prev) => prev + 1);
//     },
//     onError: (error) => {
//       toast.error(error.message || "Failed to join group");
//     }
//   });

//   // Function to copy the group link to the clipboard
//   const handleShare = () => {
//     const encodedGroupName = encodeURIComponent(groupName);
//     const encodedDescription = encodeURIComponent(description);
//     setgroupLink(
//       `/studygroup/${groupId}?groupName=${encodedGroupName}&description=${encodedDescription}`,
//     );
//   };

//   // Loading and error states
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4">
//         <div className="text-center">
//           <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//             <BookOpen className="w-12 h-12 text-red-400" />
//           </div>
//           <h3 className="text-xl font-semibold text-white mb-2">Error Loading Group</h3>
//           <p className="text-red-400">Failed to load study group. Please try again.</p>
//         </div>
//       </div>
//     );
//   }

//   if (isLoading) {
//     return <LoaderComponent />;
//   }

//   // Truncate the description if not expanded
//   const truncatedDescription =
//     description.length > 100 ? `${description.slice(0, 100)}...` : description;

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6">
//       <ToastContainer />

//       <div className="max-w-6xl mx-auto">
//         {/* Header Section */}
//         <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 lg:p-8 border border-purple-500/20 mb-8">
//           {/* Title Section */}
//           <div className="flex flex-col gap-4 mb-6">
//             <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
//               <div className="flex-1 min-w-0">
//                 {/* Study Group Name */}
//                 <div className="relative">
//                   <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3
//                       bg-gradient-to-r from-purple-400 via-pink-400 to-purple-300 bg-clip-text text-transparent
//                       break-words hyphens-auto leading-tight">
//                     {groupName}
//                   </h1>

//                 </div>
//               </div>

//               {/* Action Buttons - Desktop Only */}
//               <div className="hidden sm:flex flex-col gap-2 items-end">
//                 {/* Share Button */}
//                 <div onClick={handleShare}
//                      className="flex items-center justify-center px-4 py-2.5
//                          bg-gradient-to-r from-purple-500/20 to-pink-500/20
//                          hover:from-purple-500/30 hover:to-pink-500/30
//                          text-purple-300 font-medium rounded-lg border border-purple-400/30
//                          transition-all duration-300 hover:scale-105 backdrop-blur-sm
//                          min-w-[120px] cursor-pointer">
//                   <ShareButton url={groupLink} />
//                 </div>

//                 {/* Join Group Button */}
//                 {!isOwner && !isMember && (
//                   <button
//                     onClick={() => joinGroup.mutate({ studyGroupId: groupId })}
//                     disabled={joinGroup.isPending}
//                     className="flex items-center justify-center gap-2 px-4 py-2.5
//                         bg-gradient-to-r from-green-600 to-emerald-500
//                         hover:from-green-700 hover:to-emerald-600
//                         text-white font-medium rounded-lg transition-all duration-300
//                         hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed
//                         min-w-[120px] shadow-lg shadow-green-500/20"
//                   >
//                     {joinGroup.isPending ? (
//                       <>
//                         <Loader className="w-4 h-4 animate-spin" />
//                         <span>Joining...</span>
//                       </>
//                     ) : (
//                       <>
//                         <Users className="w-4 h-4" />
//                         <span>Join</span>
//                       </>
//                     )}
//                   </button>
//                 )}

//                 {/* Member Status Badge */}
//                 {isMember && !isOwner && (
//                   <div className="flex items-center justify-center gap-2 px-4 py-2.5
//                       bg-gradient-to-r from-green-500/20 to-emerald-500/20
//                       text-green-300 font-medium rounded-lg border border-green-400/30
//                       min-w-[120px] backdrop-blur-sm">
//                     <Users className="w-4 h-4" />
//                     <span>Member</span>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Mobile Bottom Row - Members and Share */}
//             <div className="flex gap-3 sm:hidden">
//               {/* Enhanced Member Count - Only show if > 0 */}
//               {membersCount > 0 && (
//                 <div className="inline-flex items-center gap-2 px-3 py-2
//                     bg-gradient-to-r from-blue-500/20 to-cyan-500/20
//                     text-blue-300 text-sm font-medium rounded-lg
//                     border border-blue-400/30 backdrop-blur-sm
//                     hover:from-blue-500/30 hover:to-cyan-500/30
//                     transition-all duration-300 group">
//                   <div className="relative">
//                     <Users className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
//                     <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full
//                         animate-pulse opacity-75"></div>
//                   </div>
//                   <span className="font-semibold">
//                     {membersCount} {membersCount === 1 ? 'Member' : 'Members'}
//                   </span>
//                 </div>
//               )}

//               {/* Mobile Action Buttons */}
//               <div className="flex gap-2 ml-auto">
//                 {/* Compact Share Button */}
//                 <div onClick={handleShare}
//                      className="flex items-center justify-center px-3 py-2
//                          bg-gradient-to-r from-purple-500/20 to-pink-500/20
//                          hover:from-purple-500/30 hover:to-pink-500/30
//                          text-purple-300 font-medium rounded-lg border border-purple-400/30
//                          transition-all duration-300 hover:scale-105 backdrop-blur-sm
//                          cursor-pointer min-w-[60px]">
//                   <ShareButton url={groupLink} />
//                 </div>

//                 {/* Join Group Button */}
//                 {!isOwner && !isMember && (
//                   <button
//                     onClick={() => joinGroup.mutate({ studyGroupId: groupId })}
//                     disabled={joinGroup.isPending}
//                     className="flex items-center justify-center gap-2 px-3 py-2
//                         bg-gradient-to-r from-green-600 to-emerald-500
//                         hover:from-green-700 hover:to-emerald-600
//                         text-white font-medium rounded-lg transition-all duration-300
//                         hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed
//                         shadow-lg shadow-green-500/20 min-w-[80px]"
//                   >
//                     {joinGroup.isPending ? (
//                       <Loader className="w-4 h-4 animate-spin" />
//                     ) : (
//                       <>
//                         <Users className="w-4 h-4" />
//                         <span>Join</span>
//                       </>
//                     )}
//                   </button>
//                 )}

//                 {/* Member Status Badge */}
//                 {isMember && !isOwner && (
//                   <div className="flex items-center justify-center gap-2 px-3 py-2
//                       bg-gradient-to-r from-green-500/20 to-emerald-500/20
//                       text-green-300 font-medium rounded-lg border border-green-400/30
//                       backdrop-blur-sm min-w-[80px]">
//                     <Users className="w-4 h-4" />
//                     <span>Member</span>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Desktop Member Count - Only show if > 0 */}
//             {membersCount > 0 && (
//               <div className="hidden sm:block">
//                 <div className="inline-flex items-center gap-2 px-4 py-2
//                     bg-gradient-to-r from-blue-500/20 to-cyan-500/20
//                     text-blue-300 text-sm font-medium rounded-full
//                     border border-blue-400/30 backdrop-blur-sm
//                     hover:from-blue-500/30 hover:to-cyan-500/30
//                     transition-all duration-300 group">
//                   <div className="relative">
//                     <Users className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
//                     <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full
//                         animate-pulse opacity-75"></div>
//                   </div>
//                   <span className="font-semibold">
//                     {membersCount} {membersCount === 1 ? 'Member' : 'Members'}
//                   </span>
//                   <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Description Section */}
//           <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
//             <p className="text-gray-300 text-sm sm:text-base leading-relaxed break-words whitespace-pre-line">
//               {isDescriptionExpanded ? description : truncatedDescription}
//             </p>

//             {description.length > 100 && (
//               <button
//                 onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
//                 className="inline-flex items-center gap-1 mt-3 text-sm text-purple-400
//                     transition-all duration-200 hover:text-purple-300"
//               >
//                 {isDescriptionExpanded ? (
//                   <>
//                     <EyeOff className="w-4 h-4" />
//                     Show Less
//                   </>
//                 ) : (
//                   <>
//                     <Eye className="w-4 h-4" />
//                     Read More
//                   </>
//                 )}
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Tasks Section */}
//         <div className="bg-black/30 backdrop-blur-sm rounded-xl border border-purple-500/20 overflow-hidden">
//           {/* Tasks Header */}
//           <div className="flex items-center justify-between p-4 sm:p-6 border-b border-purple-500/20">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-purple-500/20 rounded-lg">
//                 <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />
//               </div>
//               <h2 className="text-lg sm:text-xl font-semibold text-white">Daily Tasks</h2>
//             </div>

//             {/* Add Task Button (Only for owner) */}
//             {isOwner && (
//               <button
//                 onClick={() => setIsAddingTask(true)}
//                 className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2
//                     bg-gradient-to-r from-purple-600 to-pink-600
//                     hover:from-purple-700 hover:to-pink-700
//                     text-white font-medium rounded-lg transition-all duration-300
//                     hover:scale-105 text-sm sm:text-base"
//               >
//                 <Plus className="w-4 h-4" />
//                 <span className="hidden sm:inline">Add Task</span>
//                 <span className="sm:hidden">Add</span>
//               </button>
//             )}
//           </div>

//           {/* Tasks Content */}
//           <div className="p-4 sm:p-6">
//             <TaskList groupId={groupId} isOwner={isOwner ?? false} />
//           </div>
//         </div>

//         {/* Add Task Modal */}
//         {isAddingTask && (
//           <AddTaskModal
//             groupId={groupId}
//             onClose={() => setIsAddingTask(false)}
//             isOwner={isOwner ?? false}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default DailyTask;

// "use client";
// import { useState } from "react";
// import TaskList from "./TaskList";
// import AddTaskModal from "./AddTaskModal";
// import { api } from "~/trpc/react";
// import ShareButton from "../ShareButton";
// import { toast, ToastContainer } from "react-toastify";
// import LoaderComponent from "../LoaderComponent";
// import { Loader, Plus, Users, BookOpen, Eye, EyeOff } from "lucide-react";

// interface DailyTaskProps {
//   groupId: string;
//   groupName: string;
//   description: string;
// }

// const DailyTask: React.FC<DailyTaskProps> = ({
//   groupId,
//   groupName,
//   description,
// }) => {
//   const [isAddingTask, setIsAddingTask] = useState(false);
//   const [groupLink, setGroupLink] = useState("");
//   const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

//   const {
//     data: isOwner,
//     isLoading,
//     error,
//   } = api.dailyTaskRouter.isGroupOwner.useQuery({ groupId });

//   const { data: countApi } = api.studyGroupRouter.countOfmembers.useQuery({
//     groupId,
//   });

//   const [membersCount, setMembersCount] = useState(countApi?.membersCount ?? 0);
//   const [isMember, setIsMember] = useState(countApi?.isMember ?? false);

//   const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
//     onSuccess: () => {
//       toast.success("Joined study group successfully! 🎉");
//       setIsMember(true);
//       setMembersCount((prev) => prev + 1);
//     },
//     onError: (error) => {
//       toast.error(error.message || "Failed to join group");
//     },
//   });

//   const handleShare = () => {
//     const encodedGroupName = encodeURIComponent(groupName);
//     const encodedDescription = encodeURIComponent(description);
//     setGroupLink(
//       `/studygroup/${groupId}?groupName=${encodedGroupName}&description=${encodedDescription}`
//     );
//   };

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4 bg-gray-950">
//         <div className="text-center bg-gray-900 p-6 rounded-xl border border-red-500/30">
//           <BookOpen className="w-10 h-10 text-red-400 mx-auto mb-4" />
//           <h3 className="text-xl font-bold text-white mb-2">Error</h3>
//           <p className="text-red-300">Failed to load study group. Try again.</p>
//         </div>
//       </div>
//     );
//   }

//   if (isLoading) return <LoaderComponent />;

//   const truncatedDescription =
//     description.length > 140 ? `${description.slice(0, 140)}...` : description;

//   return (
//     <div className="min-h-screen py-6 px-4 sm:px-8 lg:px-12 bg-gradient-to-tr from-[#10021b] via-[#1a0033] to-[#0f0c29] text-white">
//       <ToastContainer position="top-right" autoClose={3000} theme="dark" />
//       <div className="max-w-6xl mx-auto space-y-8">
//         <section className="rounded-xl shadow-lg border border-purple-700/40 bg-black/30 p-6">
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//             <div>
//               <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
//                 {groupName}
//               </h1>
//               <p className="mt-2 text-sm text-purple-200">
//                 {isDescriptionExpanded ? description : truncatedDescription}
//               </p>
//               {description.length > 140 && (
//                 <button
//                   onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
//                   className="mt-2 inline-flex items-center text-purple-400 hover:text-purple-200 text-sm"
//                 >
//                   {isDescriptionExpanded ? <EyeOff className="w-4 h-4 mr-1" /> : <Eye className="w-4 h-4 mr-1" />} {isDescriptionExpanded ? "Show Less" : "Read More"}
//                 </button>
//               )}
//             </div>

//             <div className="flex flex-wrap items-center gap-3">
//               {membersCount > 0 && (
//                 <div className="flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-blue-700/40 to-cyan-700/40 rounded-full border border-blue-500/30">
//                   <Users className="w-5 h-5" />
//                   <span>{membersCount} {membersCount === 1 ? "Member" : "Members"}</span>
//                 </div>
//               )}
//               <div onClick={handleShare} className="cursor-pointer">
//                 <ShareButton url={groupLink} />
//               </div>
//               {!isOwner && !isMember && (
//                 <button
//                   onClick={() => joinGroup.mutate({ studyGroupId: groupId })}
//                   className="bg-gradient-to-r from-green-600 to-emerald-500 px-4 py-1.5 rounded-lg hover:brightness-110 flex items-center gap-2 text-white"
//                 >
//                   {joinGroup.isPending ? <Loader className="w-4 h-4 animate-spin" /> : <Users className="w-4 h-4" />}<span>Join</span>
//                 </button>
//               )}
//               {isMember && !isOwner && (
//                 <div className="px-4 py-1.5 rounded-lg bg-green-600/30 border border-green-400/30 text-green-200 flex items-center gap-2">
//                   <Users className="w-4 h-4" /> <span>Member</span>
//                 </div>
//               )}
//             </div>
//           </div>
//         </section>

//         <section className="bg-black/30 border border-purple-700/40 rounded-xl overflow-hidden shadow-xl">
//           <div className="flex items-center justify-between p-4 bg-black/40 border-b border-purple-600/20">
//             <div className="flex items-center gap-3">
//               <BookOpen className="text-purple-300 w-6 h-6" />
//               <h2 className="text-xl font-semibold">Daily Tasks</h2>
//             </div>
//             {isOwner && (
//               <button
//                 onClick={() => setIsAddingTask(true)}
//                 className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-lg text-white flex items-center gap-2 hover:scale-105 transition"
//               >
//                 <Plus className="w-4 h-4" /> <span>Add Task</span>
//               </button>
//             )}
//           </div>
//           <div className="p-4">
//             <TaskList groupId={groupId} isOwner={isOwner ?? false} />
//           </div>
//         </section>

//         {isAddingTask && (
//           <AddTaskModal
//             groupId={groupId}
//             onClose={() => setIsAddingTask(false)}
//             isOwner={isOwner ?? false}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default DailyTask;

"use client";
import { useState } from "react";
import TaskList from "./TaskList";
import AddTaskModal from "./AddTaskModal";
import { api } from "~/trpc/react";
import ShareButton from "../ShareButton";
import { toast, ToastContainer } from "react-toastify";
import LoaderComponent from "../LoaderComponent";
import {
  Loader,
  Plus,
  Users,
  BookOpen,
  Eye,
  EyeOff,
  Share2,
} from "lucide-react";

interface DailyTaskProps {
  groupId: string;
  groupName: string;
  description: string;
}

const DailyTask: React.FC<DailyTaskProps> = ({
  groupId,
  groupName,
  description,
}) => {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [groupLink, setGroupLink] = useState("");
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const {
    data: isOwner,
    isLoading,
    error,
  } = api.dailyTaskRouter.isGroupOwner.useQuery({ groupId });

  const { data: countApi } = api.studyGroupRouter.countOfmembers.useQuery({
    groupId,
  });

  const [membersCount, setMembersCount] = useState(countApi?.membersCount ?? 0);
  const [isMember, setIsMember] = useState(countApi?.isMember ?? false);

  const joinGroup = api.studyGroupRouter.joinStudyGroup.useMutation({
    onSuccess: () => {
      toast.success("Joined study group successfully! 🎉");
      setIsMember(true);
      setMembersCount((prev) => prev + 1);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to join group");
    },
  });

  const handleShare = () => {
    const encodedGroupName = encodeURIComponent(groupName);
    const encodedDescription = encodeURIComponent(description);
    setGroupLink(
      `/studygroup/${groupId}?groupName=${encodedGroupName}&description=${encodedDescription}`,
    );
    navigator
      .share?.({
        title: groupName,
        text: description,
        url: `${window.location.origin}/studygroup/${groupId}`,
      })
      .catch(() => {
        // Silently ignore share errors
      });
  };

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950 p-4">
        <div className="rounded-xl border border-red-500/30 bg-gray-900 p-6 text-center">
          <BookOpen className="mx-auto mb-4 h-10 w-10 text-red-400" />
          <h3 className="mb-2 text-xl font-bold text-white">Error</h3>
          <p className="text-red-300">Failed to load study group. Try again.</p>
        </div>
      </div>
    );
  }

  if (isLoading) return <LoaderComponent />;

  const truncatedDescription =
    description.length > 140 ? `${description.slice(0, 140)}...` : description;

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#10021b] via-[#1a0033] to-[#0f0c29] px-4 py-6 text-white sm:px-8 lg:px-12">
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-xl border border-purple-700/40 bg-black/30 p-6 shadow-lg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent lg:text-4xl">
                {groupName}
              </h1>
              <p className="mt-2 text-sm text-purple-200">
                {isDescriptionExpanded ? description : truncatedDescription}
              </p>
              {description.length > 140 && (
                <button
                  onClick={() =>
                    setIsDescriptionExpanded(!isDescriptionExpanded)
                  }
                  className="mt-2 inline-flex items-center text-sm text-purple-400 hover:text-purple-200"
                >
                  {isDescriptionExpanded ? (
                    <EyeOff className="mr-1 h-4 w-4" />
                  ) : (
                    <Eye className="mr-1 h-4 w-4" />
                  )}{" "}
                  {isDescriptionExpanded ? "Show Less" : "Read More"}
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {membersCount > 0 && (
                <div className="flex items-center gap-2 rounded-full border border-blue-500/30 bg-gradient-to-r from-blue-700/40 to-cyan-700/40 px-4 py-1.5">
                  <Users className="h-5 w-5" />
                  <span>
                    {membersCount} {membersCount === 1 ? "Member" : "Members"}
                  </span>
                </div>
              )}
              <button
                onClick={handleShare}
                className="flex items-center gap-2 rounded-lg border border-purple-400/30 bg-purple-600/30 px-3 py-1.5 text-sm text-purple-200 hover:bg-purple-600/50"
              >
                <Share2 className="h-4 w-4" /> Share
              </button>
              {!isOwner && !isMember && (
                <button
                  onClick={() => joinGroup.mutate({ studyGroupId: groupId })}
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 px-4 py-1.5 text-white hover:brightness-110"
                >
                  {joinGroup.isPending ? (
                    <Loader className="h-4 w-4 animate-spin" />
                  ) : (
                    <Users className="h-4 w-4" />
                  )}
                  <span>Join</span>
                </button>
              )}
              {isMember && !isOwner && (
                <div className="flex items-center gap-2 rounded-lg border border-green-400/30 bg-green-600/30 px-4 py-1.5 text-green-200">
                  <Users className="h-4 w-4" /> <span>Member</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-purple-700/40 bg-black/30 shadow-xl">
          <div className="flex items-center justify-between border-b border-purple-600/20 bg-black/40 p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-6 w-6 text-purple-300" />
              <h2 className="text-xl font-semibold">Daily Tasks</h2>
            </div>
            {isOwner && (
              <button
                onClick={() => setIsAddingTask(true)}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 text-white transition hover:scale-105"
              >
                <Plus className="h-4 w-4" /> <span>Add Task</span>
              </button>
            )}
          </div>
          <div className="p-4">
            <TaskList groupId={groupId} isOwner={isOwner ?? false} />
          </div>
        </section>

        {isAddingTask && (
          <AddTaskModal
            groupId={groupId}
            onClose={() => setIsAddingTask(false)}
            isOwner={isOwner ?? false}
          />
        )}
      </div>
    </div>
  );
};

export default DailyTask;
