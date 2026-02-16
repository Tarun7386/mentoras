// import LoaderComponent from "../LoaderComponent";
// import TaskCard from "./TaskCard";
// import { api } from "~/trpc/react";

// interface TaskListProps {
//     groupId: string;
//     isOwner: boolean;
// }

// const TaskList: React.FC<TaskListProps> = ({ groupId, isOwner }) => {
//     const { data: tasks, isLoading } = api.dailyTaskRouter.getTasks.useQuery({ groupId });

//     if (isLoading) {
//         return <LoaderComponent />
//     }

//     if (!tasks || tasks.length === 0) {
//         return <p className="text-gray-500 text-center mt-4">No tasks available for this group.</p>;
//     }

//     return (
//         <div className="max-w-2xl w-full mx-auto space-y-4 sm:space-y-6 pb-20">
//             {tasks.map((task) => (
//                 <TaskCard
//                     key={task.id}
//                     id={task.id}
//                     content={task.content}
//                     postedBy={task.postedById}
//                     datePosted={task.datePosted.toLocaleDateString()}
//                     isOwner={isOwner}
//                     isCompleted={task.isCompleted}
//                     completedCount={task.completedCount}
//                 />
//             ))}
//         </div>
//     );
// };

// export default TaskList;

import LoaderComponent from "../LoaderComponent";
import TaskCard from "./TaskCard";
import { api } from "~/trpc/react";
import { BookOpen, Plus } from "lucide-react";

interface TaskListProps {
    groupId: string;
    isOwner: boolean;
}

const TaskList: React.FC<TaskListProps> = ({ groupId, isOwner }) => {
    const { data: tasks, isLoading } = api.dailyTaskRouter.getTasks.useQuery({ groupId });

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-black/20 rounded-xl p-6 border border-purple-500/20 animate-pulse">
                        <div className="h-6 bg-purple-500/20 rounded mb-4 w-1/4"></div>
                        <div className="space-y-2 mb-4">
                            <div className="h-4 bg-purple-500/10 rounded"></div>
                            <div className="h-4 bg-purple-500/10 rounded w-3/4"></div>
                        </div>
                        <div className="h-8 bg-purple-500/20 rounded w-32"></div>
                    </div>
                ))}
            </div>
        );
    }

    if (!tasks || tasks.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-10 h-10 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No Tasks Yet</h3>
                <p className="text-gray-400 mb-6">
                    {isOwner 
                        ? "Create your first task to get learners started!" 
                        : "No tasks have been added to this group yet."}
                </p>
                {isOwner && (
                    <button className="inline-flex items-center gap-2 px-6 py-3 
                        bg-gradient-to-r from-purple-600 to-pink-600 
                        text-white font-medium rounded-lg hover:scale-105 transition-all duration-300">
                        <Plus className="w-5 h-5" />
                        Add First Task
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
                <p className="text-gray-400">
                    {tasks.length} task{tasks.length !== 1 ? 's' : ''} available
                </p>
            </div>
            
            <div className="grid gap-6">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        id={task.id}
                        content={task.content}
                        postedBy={task.postedById}
                        datePosted={task.datePosted.toLocaleDateString()}
                        isOwner={isOwner}
                        isCompleted={task.isCompleted}
                        completedCount={task.completedCount}
                    />
                ))}
            </div>
        </div>
    );
};

export default TaskList;
