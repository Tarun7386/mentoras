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
  const { data: tasks, isLoading } = api.dailyTaskRouter.getTasks.useQuery({
    groupId,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl border border-purple-500/20 bg-black/20 p-6"
          >
            <div className="mb-4 h-6 w-1/4 rounded bg-purple-500/20"></div>
            <div className="mb-4 space-y-2">
              <div className="h-4 rounded bg-purple-500/10"></div>
              <div className="h-4 w-3/4 rounded bg-purple-500/10"></div>
            </div>
            <div className="h-8 w-32 rounded bg-purple-500/20"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-500/20">
          <BookOpen className="h-10 w-10 text-purple-400" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">No Tasks Yet</h3>
        <p className="mb-6 text-gray-400">
          {isOwner
            ? "Create your first task to get learners started!"
            : "No tasks have been added to this group yet."}
        </p>
        {isOwner && (
          <button className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105">
            <Plus className="h-5 w-5" />
            Add First Task
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-gray-400">
          {tasks.length} task{tasks.length !== 1 ? "s" : ""} available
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
