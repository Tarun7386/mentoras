// import React, { useState } from "react";
// import { CheckCircle, Circle } from "lucide-react";  // Import the icons from lucide-react
// import { api } from "~/trpc/react";
// import { useSession } from "next-auth/react";
// import { redirect } from "next/navigation";

// const TaskCompleteButton: React.FC<{ taskId:string,isCompleted: boolean, initialCompletionCount: number }> = ({ taskId,isCompleted, initialCompletionCount }) => {
//     const { data: session } = useSession()
            
//     const [completed, setCompleted] = useState(isCompleted);
//     const [completionCount, setCompletionCount] = useState(initialCompletionCount); // Add state for the completion count
//     const utils = api.useUtils();
//     const incrementStreak = api.streakRouter.updateTaskStreak.useMutation({
//         onSuccess: async () => {
//             await utils.streakRouter.getStreak.invalidate()
//         }
//     })
//     const taskCompleted = api.dailyTaskRouter.completeTask.useMutation({
//         onSuccess: () => {
//             setCompleted(true)
//             incrementStreak.mutate()
//         }
//     })

//     const handleClick = () => {
//         if (!session) {
//             redirect("/api/auth/signin");
//         }
//         setCompleted(!completed);
//         if (!completed) {
//             setCompletionCount(completionCount + 1);
//         }
//         taskCompleted.mutate({taskId})
//     };

//     return (
       
//         <button
//         onClick={handleClick}
//         className={`  sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl 
//             bg-gradient-to-r ${
//                 completed 
//                     ? 'from-green-600 to-green-500' 
//                     : 'from-gray-600 to-gray-500'
//             } 
//             hover:${
//                 completed 
//                     ? 'from-green-500 to-green-400' 
//                     : 'from-gray-500 to-gray-400'
//             } 
//             text-white font-medium text-xs sm:text-sm shadow-md sm:shadow-lg 
//             transition-all duration-300 transform 
//             hover:scale-[1.02] hover:shadow-green-500/30
//             flex items-center gap-1.5 sm:gap-2`}
//             disabled={isCompleted}
//     >
//         {completed ? (
//             <CheckCircle className=" w-4 h-4 sm:w-5 sm:h-5 text-white" />
//         ) : (
//             <Circle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
//         )}
//         <span>{completed ? "Completed" : "Mark Complete"} </span>
//     </button>
//     );
// };

// export default TaskCompleteButton;

import React, { useState } from "react";
import { CheckCircle, Circle, Loader } from "lucide-react";
import { api } from "~/trpc/react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

const TaskCompleteButton: React.FC<{ 
    taskId: string;
    isCompleted: boolean; 
    initialCompletionCount: number;
}> = ({ taskId, isCompleted, initialCompletionCount }) => {
    const { data: session } = useSession();
    const [completed, setCompleted] = useState(isCompleted);
    const [completionCount, setCompletionCount] = useState(initialCompletionCount);
    
    const utils = api.useUtils();
    
    const incrementStreak = api.streakRouter.updateTaskStreak.useMutation({
        onSuccess: async () => {
            await utils.streakRouter.getStreak.invalidate();
        }
    });
    
    const taskCompleted = api.dailyTaskRouter.completeTask.useMutation({
        onSuccess: () => {
            setCompleted(true);
            setCompletionCount(prev => prev + 1);
            incrementStreak.mutate();
        },
        onError: () => {
            // Revert optimistic update on error
            setCompleted(false);
            setCompletionCount(prev => prev - 1);
        }
    });

    const handleClick = () => {
        if (!session) {
            redirect("/api/auth/signin");
            return;
        }

        if (completed) return; // Prevent multiple completions
        
        // Optimistic update
        setCompleted(true);
        setCompletionCount(prev => prev + 1);
        
        taskCompleted.mutate({ taskId });
    };

    return (
        <button
            onClick={handleClick}
            disabled={completed || taskCompleted.isPending}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm
                transition-all duration-300 hover:scale-105 disabled:cursor-not-allowed
                ${completed 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30'
                }`}
        >
            {taskCompleted.isPending ? (
                <>
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>Completing...</span>
                </>
            ) : completed ? (
                <>
                    <CheckCircle className="w-4 h-4" />
                    <span>Completed</span>
                </>
            ) : (
                <>
                    <Circle className="w-4 h-4" />
                    <span>Mark Complete</span>
                </>
            )}
        </button>
    );
};

export default TaskCompleteButton;