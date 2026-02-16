// 'use client'

// import { useEffect, useRef } from "react";
// import type EditorJS from "@editorjs/editorjs";
// import { api } from "~/trpc/react";
// import { toast, ToastContainer } from "react-toastify"; // Import ToastContainer
// import "react-toastify/dist/ReactToastify.css"; // Import the required styles for toast notifications
// import { Loader } from "lucide-react";

// function AddTaskEditor({ onClose, groupId }: { onClose: () => void , groupId: string}) {
//     const editorRef = useRef<EditorJS | null>(null);
//     const utils = api.useUtils();

//     const createTask = api.dailyTaskRouter.createTask.useMutation({
//         onSuccess: async () => {
//             // Clear the editor content after success
//             if (editorRef.current) {
//                 editorRef.current.clear();  // This will clear the content in the editor
//             }

//             // Show a success toast
//             toast.success("Post published successfully!", {
//                 position: "top-right",
//                 autoClose: 3000,
//                 hideProgressBar: false,
//                 closeOnClick: true,
//                 pauseOnHover: true,
//                 draggable: true,
//                 progress: undefined,
//             });

//             setTimeout(() => {
//                 onClose();
//             }, 3000);
//             await utils.dailyTaskRouter.getTasks.invalidate();
//         },
//         onError: () => {
//             toast.error("Failed to publish post. Please try again.", {
//                 position: "top-right",
//                 autoClose: 3000,
//                 hideProgressBar: false,
//                 closeOnClick: true,
//                 pauseOnHover: true,
//                 draggable: true,
//                 progress: undefined,
//             });
//         },
//     });

//     const initializeEditor = async () => {
//         const EditorJS = (await import("@editorjs/editorjs")).default;
//         const Header = (await import("@editorjs/header")).default;
//         const Table = (await import("@editorjs/table")).default;
//         const List = (await import('@editorjs/list')).default;
//         const Delimter = (await import('@editorjs/delimiter')).default;
//         const SimpleImage = (await import('@editorjs/simple-image')).default ;
//         const Quote = (await import('@editorjs/quote')).default;
//         const Embed = (await import('@editorjs/embed')).default ;

//         if (!editorRef.current) {
//             const editor = new EditorJS({
//                 holder: "editorjs", // Identifies the div for EditorJS
//                 tools: {
//                     header: Header,
//                     table: Table,
//                     list: List,
//                     delimiter: Delimter,
//                     image: SimpleImage,
//                     quote: Quote,
//                     embed: Embed,
//                 },
//                 minHeight: 100,
//                 placeholder: "Paste an image, video link here, or press / for more commands.",
//             });

//             editorRef.current = editor;
//         }
//     };

//     useEffect(() => {
//         const init = async () => {
//             await initializeEditor();
//         };

//         void init();

//         return () => {
//             if (editorRef.current) {
//                 editorRef.current.destroy();
//                 editorRef.current = null; // Reset the reference
//             }
//         };
//     }, []); // Run only once on mount

//     const save = async () => {
//         if (editorRef.current) {
//             const outputData = await editorRef.current.save();
//             const data = JSON.stringify(outputData);
//             // console.log(data);
//             createTask.mutate({
//                 groupId: groupId,
//                 content: data,
//             });
//         }
//     };

//     return (
//         <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
//             rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-2xl 
//             transform hover:-translate-y-1 transition-all duration-300 
//             border border-purple-500/20 hover:border-purple-500/30 
//             max-w-6xl"
//         >
//             {/* EditorJS Container */}
//             <div className="flex w-full gap-6 mb-4 min-h-1">
//                 <div
//                     id="editorjs"
//                     className="w-full bg-white text-black rounded-lg p-6 border border-purple-500/30 placeholder-gray-400 
//                     focus:outline-none focus:border-purple-500 transition-colors duration-300 "
//                 ></div>
//             </div>

//             {/* Save Insight Button */}
//             <div className="flex gap-3">
//                 <button
//                     onClick={save}
//                     type="submit"
//                     className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20"
//                     disabled={createTask.isPending}
//                 >
//                     {createTask.isPending ? <Loader/> : "Add Task"}
//                 </button>
//                 <button
//                     type="button"
//                     onClick={onClose}
//                     className="flex-1 bg-gray-800/50 text-gray-300 font-medium py-3 px-6 rounded-lg border border-purple-500/20 transition-all duration-300 hover:scale-[1.02] hover:bg-purple-500/10 hover:text-purple-300"
//                 >
//                     Cancel
//                 </button>
//             </div>

//             {/* ToastContainer component to show the toasts */}
//             <ToastContainer />
//         </div>
//     );
// }

// export default AddTaskEditor;


'use client'

import { useEffect, useRef } from "react";
import type EditorJS from "@editorjs/editorjs";
import { api } from "~/trpc/react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader, Plus, X, FileText } from "lucide-react";

function AddTaskEditor({ onClose, groupId }: { onClose: () => void; groupId: string }) {
    const editorRef = useRef<EditorJS | null>(null);
    const utils = api.useUtils();

    const createTask = api.dailyTaskRouter.createTask.useMutation({
        onSuccess: async () => {
            // Clear the editor content after success
            if (editorRef.current) {
                editorRef.current.clear();
            }

            // Show a success toast
            toast.success("Task created successfully! 🎉", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });

            setTimeout(() => {
                onClose();
            }, 2000);
            await utils.dailyTaskRouter.getTasks.invalidate();
        },
        onError: (error) => {
            toast.error(error?.message || "Failed to create task. Please try again.", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        },
    });

    const initializeEditor = async () => {
        const EditorJS = (await import("@editorjs/editorjs")).default;
        const Header = (await import("@editorjs/header")).default;
        const Table = (await import("@editorjs/table")).default;
        const List = (await import('@editorjs/list')).default;
        const Delimiter = (await import('@editorjs/delimiter')).default;
        const SimpleImage = (await import('@editorjs/simple-image')).default;
        const Quote = (await import('@editorjs/quote')).default;
        const Embed = (await import('@editorjs/embed')).default;

        if (!editorRef.current) {
            const editor = new EditorJS({
                holder: "editorjs",
                tools: {
                    header: Header,
                    table: Table,
                    list: List,
                    delimiter: Delimiter,
                    image: SimpleImage,
                    quote: Quote,
                    embed: Embed,
                },
                minHeight: 200,
                placeholder: "Create a task for your study group members. You can add text, images, videos, links, and more...",
                
            });

            editorRef.current = editor;
        }
    };

    useEffect(() => {
        const init = async () => {
            await initializeEditor();
        };

        void init();

        return () => {
            if (editorRef.current) {
                editorRef.current.destroy();
                editorRef.current = null;
            }
        };
    }, []);

    const save = async () => {
        if (editorRef.current) {
            try {
                const outputData = await editorRef.current.save();
                
                // Check if there's any content
                if (!outputData.blocks || outputData.blocks.length === 0) {
                    toast.error("Please add some content to the task.");
                    return;
                }

                const data = JSON.stringify(outputData);
                createTask.mutate({
                    groupId: groupId,
                    content: data,
                });
            } catch (error) {
                toast.error("Failed to save task content. Please try again.");
            }
        }
    };

    return (
        <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
            rounded-xl border border-purple-500/20 overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                        <FileText className="w-6 h-6 text-purple-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">Create New Task</h2>
                </div>
                <button 
                    onClick={onClose}
                    className="text-gray-400 hover:text-white transition-colors duration-200
                        p-2 hover:bg-white/10 rounded-lg"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Guidelines */}
            <div className="p-6 border-b border-purple-500/20 bg-purple-500/5">
                <h3 className="text-sm font-medium text-purple-300 mb-2">💡 Task Creation Tips:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-400">
                    <div>• Write clear, actionable instructions</div>
                    <div>• Include learning objectives</div>
                    <div>• Add helpful resources or links</div>
                    <div>• Set realistic time expectations</div>
                </div>
            </div>

            {/* Editor Container */}
            <div className="p-6">
                <div
                    id="editorjs"
                    className="min-h-[300px] bg-white text-black rounded-lg border border-purple-500/30 
                        focus:outline-none focus:border-purple-500 transition-colors duration-300"
                />
            </div>

            {/* Footer Actions */}
            <div className="flex gap-3 p-6 border-t border-purple-500/20">
                <button
                    onClick={onClose}
                    className="flex-1 bg-gray-800/50 text-gray-300 font-medium 
                        py-3 px-6 rounded-lg border border-purple-500/20
                        transition-all duration-300 hover:scale-[1.02] 
                        hover:bg-purple-500/10 hover:text-purple-300"
                >
                    Cancel
                </button>
                <button
                    onClick={save}
                    disabled={createTask.isPending}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 
                        text-white font-medium py-3 px-6 rounded-lg
                        transition-all duration-300 hover:scale-[1.02] 
                        hover:shadow-lg hover:shadow-purple-500/20
                        disabled:opacity-50 disabled:cursor-not-allowed
                        flex items-center justify-center gap-2"
                >
                    {createTask.isPending ? (
                        <>
                            <Loader className="w-4 h-4 animate-spin" />
                            Creating...
                        </>
                    ) : (
                        <>
                            <Plus className="w-4 h-4" />
                            Create Task
                        </>
                    )}
                </button>
            </div>

            {/* ToastContainer component to show the toasts */}
            <ToastContainer />
        </div>
    );
}

export default AddTaskEditor;