// // import { useState } from "react";
// // import { toast, ToastContainer } from "react-toastify";
// // import "react-toastify/dist/ReactToastify.css"; // Import styles
// // import { api } from "~/trpc/react";

// // interface CreateStudyGroupFormProps {
// //     onClose: () => void;
// // }

// // const CreateStudyGroupForm: React.FC<CreateStudyGroupFormProps> = ({ onClose }) => {
// //     const [groupName, setGroupName] = useState("");
// //     const [description, setDescription] = useState("");

// //     const utils = api.useUtils();

// //     const createGroup = api.studyGroupRouter.createStudyGroup.useMutation({
// //         onSuccess: async () => {
// //             toast.success("Successfully created!");

// //             await utils.studyGroupRouter.getStudyGroupsByMe.invalidate();

// //             setTimeout(() => {
// //                 onClose();
// //             }, 3000);
// //         },
// //         onError: (error) => {
// //             toast.error(error.message || "Failed to create group");
// //         },
// //     });

// //     const handleSubmit = (e: React.FormEvent) => {
// //         e.preventDefault();
// //         if (!groupName.trim() || !description.trim()) {
// //             toast.error("Group name and description are required.");
// //             return;
// //         }

// //         createGroup.mutate({ title: groupName, description });
// //     };

// //     return (
// //         <>
// //             <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
// //                 <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
// //                 <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 rounded-xl p-6 w-full max-w-md transform transition-all duration-300 border border-purple-500/20">
// //                     <div className="flex justify-between items-center mb-6">
// //                         <h2 className="text-xl font-semibold text-white">Create Study Group</h2>
// //                         <button onClick={onClose} className="text-gray-400 hover:text-gray-300">
// //                             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //                             </svg>
// //                         </button>
// //                     </div>

// //                     <form onSubmit={handleSubmit} className="space-y-4">
// //                         <input
// //                             type="text"
// //                             placeholder="Group Name"
// //                             value={groupName}
// //                             onChange={(e) => setGroupName(e.target.value)}
// //                             className="w-full p-3 bg-black/50 text-white border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 placeholder-gray-500"
// //                         />
// //                         <textarea
// //                             placeholder="Group Description"
// //                             value={description}
// //                             onChange={(e) => setDescription(e.target.value)}
// //                             className="w-full p-3 bg-black/50 text-white border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 placeholder-gray-500 min-h-[120px]"
// //                         />
// //                         <div className="flex gap-3">
// //                             <button
// //                                 type="submit"
// //                                 className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20"
// //                                 disabled={createGroup.isPending}
// //                             >
// //                                 {createGroup.isPending ? "Creating Group..." : "Create Group"}
// //                             </button>
// //                             <button
// //                                 type="button"
// //                                 onClick={onClose}
// //                                 className="flex-1 bg-gray-800/50 text-gray-300 font-medium py-3 px-6 rounded-lg border border-purple-500/20 transition-all duration-300 hover:scale-[1.02] hover:bg-purple-500/10 hover:text-purple-300"
// //                             >
// //                                 Cancel
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </div>
// //             </div>
// //         </>
// //     );
// // };

// // export default CreateStudyGroupForm;


// import { useState } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { api } from "~/trpc/react";
// import { X, Users, FileText, Loader } from "lucide-react";

// interface CreateStudyGroupFormProps {
//     onClose: () => void;
// }

// const CreateStudyGroupForm: React.FC<CreateStudyGroupFormProps> = ({ onClose }) => {
//     const [groupName, setGroupName] = useState("");
//     const [description, setDescription] = useState("");

//     const utils = api.useUtils();

//     const createGroup = api.studyGroupRouter.createStudyGroup.useMutation({
//         onSuccess: async () => {
//             toast.success("Study group created successfully! 🎉");
//             await utils.studyGroupRouter.getStudyGroupsByMe.invalidate();
            
//             setTimeout(() => {
//                 onClose();
//             }, 2000);
//         },
//         onError: (error) => {
//             toast.error(error.message || "Failed to create group");
//         },
//     });

//     const handleSubmit = () => {
//         if (!groupName.trim() || !description.trim()) {
//             toast.error("Group name and description are required.");
//             return;
//         }

//         if (groupName.length < 3) {
//             toast.error("Group name must be at least 3 characters long.");
//             return;
//         }

//         if (description.length < 10) {
//             toast.error("Description must be at least 10 characters long.");
//             return;
//         }

//         createGroup.mutate({ title: groupName, description });
//     };

//     return (
//         <>
//             <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//                 <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
                
//                 <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
//                     rounded-xl w-full max-w-md transform transition-all duration-300 
//                     border border-purple-500/20 shadow-xl shadow-purple-500/10
//                     animate-in zoom-in-50">
                    
//                     {/* Header */}
//                     <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
//                         <div className="flex items-center gap-3">
//                             <div className="p-2 bg-purple-500/20 rounded-lg">
//                                 <Users className="w-6 h-6 text-purple-400" />
//                             </div>
//                             <h2 className="text-xl font-semibold text-white">Create Study Group</h2>
//                         </div>
//                         <button 
//                             onClick={onClose} 
//                             className="text-gray-400 hover:text-white transition-colors duration-200
//                                 p-2 hover:bg-white/10 rounded-lg"
//                         >
//                             <X className="w-5 h-5" />
//                         </button>
//                     </div>

//                     {/* Form Content */}
//                     <div className="p-6 space-y-6">
//                         <div>
//                             <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
//                                 <FileText className="w-4 h-4" />
//                                 Group Name *
//                             </label>
//                             <input
//                                 type="text"
//                                 placeholder="Enter a descriptive group name..."
//                                 value={groupName}
//                                 onChange={(e) => setGroupName(e.target.value)}
//                                 className="w-full p-4 bg-black/50 text-white border border-purple-500/30 
//                                     rounded-lg focus:outline-none focus:border-purple-500 
//                                     placeholder-gray-500 transition-colors duration-300"
//                                 maxLength={50}
//                             />
//                             <div className="mt-1 text-xs text-gray-500 text-right">
//                                 {groupName.length}/50 characters
//                             </div>
//                         </div>

//                         <div>
//                             <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
//                                 <FileText className="w-4 h-4" />
//                                 Description *
//                             </label>
//                             <textarea
//                                 placeholder="Describe the purpose, goals, and what members can expect..."
//                                 value={description}
//                                 onChange={(e) => setDescription(e.target.value)}
//                                 className="w-full p-4 bg-black/50 text-white border border-purple-500/30 
//                                     rounded-lg focus:outline-none focus:border-purple-500 
//                                     placeholder-gray-500 resize-none h-28 transition-colors duration-300"
//                                 maxLength={500}
//                             />
//                             <div className="mt-1 text-xs text-gray-500 text-right">
//                                 {description.length}/500 characters
//                             </div>
//                         </div>

                        
                        
//                     </div>

//                     {/* Footer */}
//                     <div className="flex gap-3 p-6 border-t border-purple-500/20">
//                         <button
//                             onClick={onClose}
//                             className="flex-1 bg-gray-800/50 text-gray-300 font-medium 
//                                 py-3 px-6 rounded-lg border border-purple-500/20
//                                 transition-all duration-300 hover:scale-[1.02] 
//                                 hover:bg-purple-500/10 hover:text-purple-300"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             onClick={handleSubmit}
//                             disabled={createGroup.isPending}
//                             className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 
//                                 text-white font-medium py-3 px-6 rounded-lg
//                                 transition-all duration-300 hover:scale-[1.02] 
//                                 hover:shadow-lg hover:shadow-purple-500/20
//                                 disabled:opacity-50 disabled:cursor-not-allowed
//                                 flex items-center justify-center gap-2"
//                         >
//                             {createGroup.isPending ? (
//                                 <>
//                                     <Loader className="w-4 h-4 animate-spin" />
//                                     Creating...
//                                 </>
//                             ) : (
//                                 <>
//                                     <Users className="w-4 h-4" />
//                                     Create Group
//                                 </>
//                             )}
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default CreateStudyGroupForm;


import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { api } from "~/trpc/react";
import { X, Users, FileText, Loader, AlertCircle, CheckCircle } from "lucide-react";

interface CreateStudyGroupFormProps {
    onClose: () => void;
}

const CreateStudyGroupForm: React.FC<CreateStudyGroupFormProps> = ({ onClose }) => {
    const [formData, setFormData] = useState({
        groupName: "",
        description: "",
    });
    const [errors, setErrors] = useState({
        groupName: "",
        description: "",
    });
    const [isFormValid, setIsFormValid] = useState(false);

    const utils = api.useUtils();

    const createGroup = api.studyGroupRouter.createStudyGroup.useMutation({
        onSuccess: async () => {
            toast.success("Study group created successfully! 🎉", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            
            await utils.studyGroupRouter.getStudyGroupsByMe.invalidate();
            
            setTimeout(() => {
                onClose();
            }, 2000);
        },
        onError: (error) => {
            toast.error(error.message || "Failed to create group", {
                position: "top-right",
                autoClose: 5000,
            });
        },
    });

    // Real-time validation
    const validateField = (name: string, value: string) => {
        let error = "";
        
        switch (name) {
            case "groupName":
                if (!value.trim()) {
                    error = "Group name is required";
                } else if (value.trim().length < 3) {
                    error = "Group name must be at least 3 characters";
                } else if (value.trim().length > 50) {
                    error = "Group name must be less than 50 characters";
                }
                break;
            case "description":
                if (!value.trim()) {
                    error = "Description is required";
                } else if (value.trim().length < 10) {
                    error = "Description must be at least 10 characters";
                } else if (value.trim().length > 500) {
                    error = "Description must be less than 500 characters";
                }
                break;
        }
        
        return error;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Validate field
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    // Check form validity
    useEffect(() => {
        const hasErrors = Object.values(errors).some(error => error !== "");
        const hasValues = formData.groupName.trim() && formData.description.trim();
        setIsFormValid(!hasErrors && hasValues);
    }, [errors, formData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Final validation
        const groupNameError = validateField("groupName", formData.groupName);
        const descriptionError = validateField("description", formData.description);
        
        if (groupNameError || descriptionError) {
            setErrors({
                groupName: groupNameError,
                description: descriptionError,
            });
            return;
        }

        createGroup.mutate({ 
            title: formData.groupName.trim(), 
            description: formData.description.trim() 
        });
    };

    // Handle escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        
        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const getFieldStatus = (fieldName: keyof typeof errors) => {
        const hasValue = formData[fieldName].trim();
        const hasError = errors[fieldName];
        
        if (!hasValue) return "default";
        if (hasError) return "error";
        return "success";
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
                
                <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
                    rounded-xl w-full max-w-md transform transition-all duration-300 
                    border border-purple-500/20 shadow-xl shadow-purple-500/10
                    animate-in zoom-in-50 max-h-[90vh] overflow-y-auto">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-500/20 rounded-lg">
                                <Users className="w-6 h-6 text-purple-400" />
                            </div>
                            <h2 className="text-xl font-semibold text-white">Create Study Group</h2>
                        </div>
                        <button 
                            onClick={onClose} 
                            className="text-gray-400 hover:text-white transition-colors duration-200
                                p-2 hover:bg-white/10 rounded-lg"
                            disabled={createGroup.isPending}
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Form Content */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        {/* Group Name Field */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                                <FileText className="w-4 h-4" />
                                Group Name *
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="groupName"
                                    placeholder="Enter a descriptive group name..."
                                    value={formData.groupName}
                                    onChange={handleChange}
                                    className={`w-full p-4 bg-black/50 text-white border rounded-lg 
                                        focus:outline-none transition-colors duration-300 pr-10
                                        placeholder-gray-500 ${
                                            getFieldStatus('groupName') === 'error' 
                                                ? 'border-red-500/50 focus:border-red-500' 
                                                : getFieldStatus('groupName') === 'success'
                                                ? 'border-green-500/50 focus:border-green-500'
                                                : 'border-purple-500/30 focus:border-purple-500'
                                        }`}
                                    maxLength={50}
                                    disabled={createGroup.isPending}
                                />
                                {/* Status Icon */}
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                    {getFieldStatus('groupName') === 'error' && (
                                        <AlertCircle className="w-5 h-5 text-red-400" />
                                    )}
                                    {getFieldStatus('groupName') === 'success' && (
                                        <CheckCircle className="w-5 h-5 text-green-400" />
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                {errors.groupName ? (
                                    <span className="text-red-400 text-xs">{errors.groupName}</span>
                                ) : (
                                    <span className="text-gray-500 text-xs">
                                        {formData.groupName.length > 0 && "Looks good!"}
                                    </span>
                                )}
                                <span className={`text-xs ${
                                    formData.groupName.length > 45 ? 'text-yellow-400' : 'text-gray-500'
                                }`}>
                                    {formData.groupName.length}/50
                                </span>
                            </div>
                        </div>

                        {/* Description Field */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
                                <FileText className="w-4 h-4" />
                                Description *
                            </label>
                            <div className="relative">
                                <textarea
                                    name="description"
                                    placeholder="Describe the purpose, goals, and what members can expect from this study group..."
                                    value={formData.description}
                                    onChange={handleChange}
                                    className={`w-full p-4 bg-black/50 text-white border rounded-lg 
                                        focus:outline-none transition-colors duration-300 resize-none h-32
                                        placeholder-gray-500 ${
                                            getFieldStatus('description') === 'error' 
                                                ? 'border-red-500/50 focus:border-red-500' 
                                                : getFieldStatus('description') === 'success'
                                                ? 'border-green-500/50 focus:border-green-500'
                                                : 'border-purple-500/30 focus:border-purple-500'
                                        }`}
                                    maxLength={500}
                                    disabled={createGroup.isPending}
                                />
                                {/* Status Icon */}
                                <div className="absolute right-3 top-4">
                                    {getFieldStatus('description') === 'error' && (
                                        <AlertCircle className="w-5 h-5 text-red-400" />
                                    )}
                                    {getFieldStatus('description') === 'success' && (
                                        <CheckCircle className="w-5 h-5 text-green-400" />
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-2">
                                {errors.description ? (
                                    <span className="text-red-400 text-xs">{errors.description}</span>
                                ) : (
                                    <span className="text-gray-500 text-xs">
                                        {formData.description.length >= 10 && "Description looks great!"}
                                    </span>
                                )}
                                <span className={`text-xs ${
                                    formData.description.length > 450 ? 'text-yellow-400' : 'text-gray-500'
                                }`}>
                                    {formData.description.length}/500
                                </span>
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                            <h4 className="text-blue-300 font-medium text-sm mb-2">💡 Tips for a great study group:</h4>
                            <ul className="text-blue-200 text-xs space-y-1">
                                <li>• Be specific about the subject or goal</li>
                                <li>• Mention the skill level (beginner, intermediate, advanced)</li>
                                <li>• Include any prerequisites or requirements</li>
                                <li>• Set clear expectations for participation</li>
                            </ul>
                        </div>
                    </form>

                    {/* Footer */}
                    <div className="flex gap-3 p-6 border-t border-purple-500/20">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={createGroup.isPending}
                            className="flex-1 bg-gray-800/50 text-gray-300 font-medium 
                                py-3 px-6 rounded-lg border border-purple-500/20
                                transition-all duration-300 hover:scale-[1.02] 
                                hover:bg-purple-500/10 hover:text-purple-300
                                disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            onClick={handleSubmit}
                            disabled={createGroup.isPending || !isFormValid}
                            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 
                                text-white font-medium py-3 px-6 rounded-lg
                                transition-all duration-300 hover:scale-[1.02] 
                                hover:shadow-lg hover:shadow-purple-500/20
                                disabled:opacity-50 disabled:cursor-not-allowed
                                disabled:hover:scale-100
                                flex items-center justify-center gap-2"
                        >
                            {createGroup.isPending ? (
                                <>
                                    <Loader className="w-4 h-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Users className="w-4 h-4" />
                                    Create Group
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreateStudyGroupForm;