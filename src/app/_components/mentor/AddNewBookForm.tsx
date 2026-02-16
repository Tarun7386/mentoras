// 'use client';

// import { Loader } from 'lucide-react';
// import { useState } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import { api } from '~/trpc/react';

// function AddNewBookForm() {
//     const utils = api.useUtils();

//     const addBook = api.mentorsData.addBook.useMutation({
//         onSuccess: async () => {
//             // Show success toast
//             toast.success('Book recommendation added successfully!');
//             await utils.mentorsData.getBookByMentorId.invalidate();

//             // Clear the form after submission
//             setNewRecommendation({
//                 title: '',
//                 author: '',
//                 genre: '',
//                 description: '',
//             });

//             setIsAdding(false); // Close the modal
//         },
//         onError: () => {
//             toast.error('An error occurred while adding the book.');
//         },
//     });

//     const [, setIsAdding] = useState(false); // State for toggling the form
//     const [newRecommendation, setNewRecommendation] = useState({
//         title: '',
//         author: '',
//         genre: '',
//         description: '',
//     });

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         const { name, value } = e.target;
//         setNewRecommendation((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();

//         // Validate the form fields
//         const { title, author, genre, description } = newRecommendation;
//         if (!title || !author || !genre || !description) {
//             toast.error('Please fill out all the fields.');
//             return;
//         }

//         addBook.mutate(newRecommendation);
//     };

//     return (
//         <>
//             <div className="min-h-screen p-4 sm:p-6 lg:p-8 rounded-lg">
//                 {/* ToastContainer component to show the toasts */}
//                 <ToastContainer />
//                 {/* Desktop Form */}
//                 <div
//                     className="hidden lg:block w-96 bg-gradient-to-b from-gray-900 via-[#300171] 
//                         to-slate-900 p-4 rounded-xl border border-purple-500/20 mt-10 mb-40"
//                 >
//                     <h2 className="text-xl font-semibold text-white mb-6">Add Book Recommendation</h2>
//                     <form onSubmit={handleSubmit}>
//                         <input
//                             type="text"
//                             name="title"
//                             placeholder="Book Title"
//                             value={newRecommendation.title}
//                             onChange={handleChange}
//                             className="w-full p-3 mb-4 bg-black/50 text-white 
//                                 border border-purple-500/30 rounded-lg 
//                                 focus:outline-none focus:border-purple-500 
//                                 placeholder-gray-500"
//                         />
//                         <input
//                             type="text"
//                             name="author"
//                             placeholder="Author"
//                             value={newRecommendation.author}
//                             onChange={handleChange}
//                             className="w-full p-3 mb-4 bg-black/50 text-white 
//                                 border border-purple-500/30 rounded-lg 
//                                 focus:outline-none focus:border-purple-500 
//                                 placeholder-gray-500"
//                         />
//                         <input
//                             type="text"
//                             name="genre"
//                             placeholder="Genre"
//                             value={newRecommendation.genre}
//                             onChange={handleChange}
//                             className="w-full p-3 mb-4 bg-black/50 text-white 
//                                 border border-purple-500/30 rounded-lg 
//                                 focus:outline-none focus:border-purple-500 
//                                 placeholder-gray-500"
//                         />
//                         <textarea
//                             name="description"
//                             placeholder="Description"
//                             value={newRecommendation.description}
//                             onChange={handleChange}
//                             className="w-full p-3 mb-4 bg-black/50 text-white 
//                                 border border-purple-500/30 rounded-lg 
//                                 focus:outline-none focus:border-purple-500 
//                                 placeholder-gray-500 min-h-[120px]"
//                         />
//                         <button
//                             type="submit"
//                             className="w-full bg-gradient-to-r from-purple-600 to-pink-600 
//                                 text-white font-medium py-3 px-6 rounded-lg
//                                 transition-all duration-300 hover:scale-[1.02] 
//                                 hover:shadow-lg hover:shadow-purple-500/20"
//                             disabled={addBook.isPending}
//                         >
//                             {addBook.isPending ? <Loader/> : "Submit"}
//                         </button>
//                     </form>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default AddNewBookForm;
'use client';

import { Loader, BookOpen, User, Tag, FileText, X } from 'lucide-react';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { api } from '~/trpc/react';

interface NewBookFormProps {
    onClose?: () => void;
    isModal?: boolean;
}

function NewBookForm({ onClose, isModal = false }: NewBookFormProps) {
    const utils = api.useUtils();

    const addBook = api.mentorsData.addBook.useMutation({
        onSuccess: async () => {
            toast.success('Book recommendation added successfully!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            
            await utils.mentorsData.getBookByMentorId.invalidate();

            // Clear the form after submission
            setNewRecommendation({
                title: '',
                author: '',
                genre: '',
                description: '',
            });

            // Close modal if it's a modal
            if (isModal && onClose) {
                setTimeout(() => {
                    onClose();
                }, 1500);
            }
        },
        onError: (error) => {
            toast.error(error.message || 'An error occurred while adding the book.', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        },
    });

    const [newRecommendation, setNewRecommendation] = useState({
        title: '',
        author: '',
        genre: '',
        description: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setNewRecommendation((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate the form fields
        const { title, author, genre, description } = newRecommendation;
        
        if (!title.trim()) {
            toast.error('Book title is required.');
            return;
        }
        
        if (!author.trim()) {
            toast.error('Author name is required.');
            return;
        }
        
        if (!genre.trim()) {
            toast.error('Genre is required.');
            return;
        }
        
        if (!description.trim()) {
            toast.error('Description is required.');
            return;
        }

        if (description.trim().length < 20) {
            toast.error('Description must be at least 20 characters long.');
            return;
        }

        addBook.mutate(newRecommendation);
    };

    const formContent = (
        <div className="w-full max-w-2xl mx-auto">
            <ToastContainer />
            
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-purple-400" />
                    <h2 className="text-xl sm:text-2xl font-semibold text-white">
                        Add Book Recommendation
                    </h2>
                </div>
                
                {isModal && onClose && (
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-white hover:bg-purple-500/20 
                            rounded-lg transition-all duration-200"
                        aria-label="Close form"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} >
                {/* Book Title */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-purple-300">
                        <BookOpen className="w-4 h-4" />
                        Book Title *
                    </label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter the book title"
                        value={newRecommendation.title}
                        onChange={handleChange}
                        className="w-full p-3 sm:p-4 bg-black/50 text-white 
                            border border-purple-500/30 rounded-lg 
                            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                            placeholder-gray-500 transition-all duration-300
                            text-sm sm:text-base"
                        maxLength={100}
                    />
                    <div className="text-xs text-gray-400 text-right">
                        {newRecommendation.title.length}/100
                    </div>
                </div>

                {/* Author */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-purple-300">
                        <User className="w-4 h-4" />
                        Author *
                    </label>
                    <input
                        type="text"
                        name="author"
                        placeholder="Enter the author's name"
                        value={newRecommendation.author}
                        onChange={handleChange}
                        className="w-full p-3 sm:p-4 bg-black/50 text-white 
                            border border-purple-500/30 rounded-lg 
                            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                            placeholder-gray-500 transition-all duration-300
                            text-sm sm:text-base"
                        maxLength={80}
                    />
                    <div className="text-xs text-gray-400 text-right">
                        {newRecommendation.author.length}/80
                    </div>
                </div>

                {/* Genre */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-purple-300">
                        <Tag className="w-4 h-4" />
                        Genre *
                    </label>
                    <input
                        type="text"
                        name="genre"
                        placeholder="e.g., Self-help, Fiction, Business, Science, etc."
                        value={newRecommendation.genre}
                        onChange={handleChange}
                        className="w-full p-3 sm:p-4 bg-black/50 text-white 
                            border border-purple-500/30 rounded-lg 
                            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                            placeholder-gray-500 transition-all duration-300
                            text-sm sm:text-base"
                        maxLength={50}
                    />
                    <div className="text-xs text-gray-400 text-right">
                        {newRecommendation.genre.length}/50
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-purple-300">
                        <FileText className="w-4 h-4" />
                        Description *
                    </label>
                    <textarea
                        name="description"
                        placeholder="Why do you recommend this book? What impact did it have? Who should read it?"
                        value={newRecommendation.description}
                        onChange={handleChange}
                        rows={4}
                        className="w-full p-3 sm:p-4 bg-black/50 text-white 
                            border border-purple-500/30 rounded-lg 
                            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                            placeholder-gray-500 transition-all duration-300 resize-none
                            text-sm sm:text-base min-h-[120px]"
                        maxLength={500}
                    />
                    <div className="flex justify-between items-center text-xs text-gray-400">
                        <span>Minimum 20 characters</span>
                        <span className={newRecommendation.description.length < 20 ? 'text-red-400' : 'text-green-400'}>
                            {newRecommendation.description.length}/500
                        </span>
                    </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    {isModal && onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto px-6 py-3 bg-gray-800/50 text-gray-300 
                                font-medium rounded-lg border border-purple-500/20 
                                transition-all duration-300 hover:scale-[1.02] 
                                hover:bg-purple-500/10 hover:text-purple-300
                                text-sm sm:text-base"
                        >
                            Cancel
                        </button>
                    )}
                    
                    <button
                        type="submit"
                        disabled={addBook.isPending}
                        className="w-full sm:flex-1 bg-gradient-to-r from-purple-600 to-pink-600 
                            text-white font-medium py-3 px-6 rounded-lg
                            transition-all duration-300 hover:scale-[1.02]
                            hover:shadow-lg hover:shadow-purple-500/20 
                            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                            text-sm sm:text-base flex items-center justify-center gap-2"
                    >
                        {addBook.isPending ? (
                            <>
                                <Loader className="w-4 h-4 animate-spin" />
                                Adding Book...
                            </>
                        ) : (
                            <>
                                <BookOpen className="w-4 h-4" />
                                Add Book Recommendation
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );

    // If it's a modal, wrap with modal backdrop
    if (isModal) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto 
                    bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
                    rounded-xl p-4 sm:p-6 shadow-xl 
                    border border-purple-500/20 animate-in zoom-in-50 duration-300">
                    {formContent}
                </div>
            </div>
        );
    }

    // If it's not a modal, render as a regular form
    return (
        <div className="w-full max-w-2xl mx-auto 
            bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
            rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-2xl 
            transform hover:-translate-y-1 transition-all duration-300 
            border border-purple-500/20 hover:border-purple-500/30">
            {formContent}
        </div>
    );
}

export default NewBookForm;