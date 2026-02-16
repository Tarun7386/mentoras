
import { useState } from "react";
import { api } from "~/trpc/react";
import { toast, ToastContainer } from "react-toastify";
import { 
    Plus, 
    Target, 
    Calendar, 
    Users, 
    Trophy, 
    Clock, 
    TrendingUp, 
    Search, 
    Filter,
    Star,
    PlayCircle,
    CheckCircle,
    Timer,
    Award,
    Zap,
    Fire,
    X,
    Loader
} from "lucide-react";

// Enhanced Challenge Interface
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

// Sample challenges with enhanced data
const sampleChallenges: Challenge[] = [
    {
        id: '1',
        title: '30-Day Fitness Challenge',
        description: 'Complete daily fitness tasks, track your progress, and stay consistent. Build healthy habits with progressive workouts designed for all fitness levels.',
        durationDays: 30,
        createdBy: 'John Doe',
        createdAt: 'January 21, 2024',
        participants: 234,
        completionRate: 78,
        difficulty: 'Medium',
        category: 'Health & Fitness',
        tags: ['fitness', 'health', 'habits'],
        isActive: true
    },
    {
        id: '2',
        title: 'Coding Practice Challenge',
        description: 'Solve one programming problem every day for 21 days. Improve your problem-solving skills and coding proficiency.',
        durationDays: 21,
        createdBy: 'Jane Smith',
        createdAt: 'January 22, 2024',
        participants: 156,
        completionRate: 85,
        difficulty: 'Hard',
        category: 'Programming',
        tags: ['coding', 'programming', 'practice'],
        isActive: true
    },
    {
        id: '3',
        title: 'Reading Marathon',
        description: 'Read 50 pages every day for 14 days. Expand your knowledge and develop a consistent reading habit.',
        durationDays: 14,
        createdBy: 'Mike Johnson',
        createdAt: 'January 23, 2024',
        participants: 89,
        completionRate: 92,
        difficulty: 'Easy',
        category: 'Education',
        tags: ['reading', 'books', 'learning'],
        isActive: false
    },
    {
        id: '4',
        title: 'Mindfulness & Meditation',
        description: 'Practice 10 minutes of meditation daily for 21 days. Improve mental clarity and reduce stress.',
        durationDays: 21,
        createdBy: 'Sarah Wilson',
        createdAt: 'January 24, 2024',
        participants: 178,
        completionRate: 73,
        difficulty: 'Easy',
        category: 'Wellness',
        tags: ['meditation', 'mindfulness', 'wellness'],
        isActive: true
    }
];

// Enhanced Challenge Card Component
const ChallengeCard = ({ challenge }: { challenge: Challenge }) => {
    const getDifficultyColor = (difficulty: string) => {
        switch(difficulty) {
            case 'Easy': return 'bg-green-500/20 text-green-400 border-green-500/30';
            case 'Medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
            case 'Hard': return 'bg-red-500/20 text-red-400 border-red-500/30';
            default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
        }
    };

    const getCompletionColor = (rate: number) => {
        if (rate >= 80) return 'text-green-400';
        if (rate >= 60) return 'text-yellow-400';
        return 'text-red-400';
    };

    return (
        <div className="group bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 
            backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden
            hover:border-purple-500/40 transition-all duration-300 
            hover:shadow-xl hover:shadow-purple-500/10 hover:scale-[1.02]
            transform-gpu">
            
            {/* Header */}
            <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-purple-500/20 rounded-lg">
                            <Target className="w-5 h-5 text-purple-400" />
                        </div>
                        {challenge.isActive && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 
                                text-green-400 rounded-full text-xs border border-green-500/30">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                Active
                            </div>
                        )}
                    </div>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(challenge.difficulty)}`}>
                        {challenge.difficulty}
                    </span>
                </div>

                <h3 className="text-xl font-semibold text-transparent bg-clip-text 
                    bg-gradient-to-r from-purple-400 to-pink-400 mb-2 line-clamp-1">
                    {challenge.title}
                </h3>

                <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed mb-4">
                    {challenge.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                    {challenge.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-purple-500/10 text-purple-300 
                            rounded-md text-xs border border-purple-500/20">
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="px-6 pb-4">
                <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                        <Calendar className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                        <div className="text-sm font-semibold text-white">{challenge.durationDays}</div>
                        <div className="text-xs text-gray-400">Days</div>
                    </div>
                    <div className="text-center">
                        <Users className="w-4 h-4 text-green-400 mx-auto mb-1" />
                        <div className="text-sm font-semibold text-white">{challenge.participants}</div>
                        <div className="text-xs text-gray-400">Joined</div>
                    </div>
                    <div className="text-center">
                        <Trophy className="w-4 h-4 text-yellow-400 mx-auto mb-1" />
                        <div className={`text-sm font-semibold ${getCompletionColor(challenge.completionRate || 0)}`}>
                            {challenge.completionRate}%
                        </div>
                        <div className="text-xs text-gray-400">Success</div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="border-t border-purple-500/20 p-4">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 
                            flex items-center justify-center text-white font-semibold text-xs">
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
                    <button className="flex items-center justify-center gap-1 px-3 py-2 
                        bg-gradient-to-r from-emerald-600 to-teal-600 
                        hover:from-emerald-700 hover:to-teal-700 
                        text-white text-xs font-medium rounded-lg transition-all duration-300 hover:scale-105">
                        <PlayCircle className="w-3 h-3" />
                        Join Challenge
                    </button>
                    <button className="flex items-center justify-center gap-1 px-3 py-2 
                        bg-gradient-to-r from-pink-800 to-pink-700 
                        hover:from-pink-900 hover:to-pink-800 
                        text-gray-200 text-xs font-medium rounded-lg transition-all duration-300 
                        hover:scale-105 border border-gray-700 hover:border-gray-600">
                        <Trophy className="w-3 h-3" />
                        Leaderboard
                    </button>
                </div>
            </div>
        </div>
    );
};

// Enhanced Create Challenge Modal
const CreateChallengeModal = ({ isOpen, onClose, onSubmit, isLoading }: {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    isLoading: boolean;
}) => {
    const [formData, setFormData] = useState({
        title: "",
        durationDays: "",
        description: "",
        category: "",
        difficulty: "Medium"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        if (!formData.title.trim() || !formData.description.trim() || !formData.durationDays) {
            toast.error("Please fill in all required fields.");
            return;
        }

        if (Number(formData.durationDays) <= 0 || Number(formData.durationDays) > 365) {
            toast.error("Duration must be between 1 and 365 days.");
            return;
        }

        onSubmit({
            ...formData,
            durationDays: Number(formData.durationDays)
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 
                rounded-xl w-full max-w-2xl border border-purple-500/20 
                shadow-xl shadow-purple-500/10 animate-in zoom-in-50">
                
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-purple-500/20 rounded-lg">
                            <Target className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-white">Create New Challenge</h2>
                            <p className="text-sm text-gray-400">Design an engaging challenge for your community</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Challenge Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter a compelling challenge title..."
                                className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
                                    text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                                maxLength={100}
                            />
                            <div className="text-xs text-gray-500 mt-1 text-right">{formData.title.length}/100</div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Duration (Days) *
                            </label>
                            <input
                                type="number"
                                name="durationDays"
                                value={formData.durationDays}
                                onChange={handleChange}
                                placeholder="e.g., 21, 30, 60"
                                min="1"
                                max="365"
                                className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
                                    text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Category
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
                                    text-white focus:outline-none focus:border-purple-500"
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

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Difficulty Level
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                                {['Easy', 'Medium', 'Hard'].map((level) => (
                                    <button
                                        key={level}
                                        type="button"
                                        onClick={() => setFormData(prev => ({ ...prev, difficulty: level }))}
                                        className={`p-3 rounded-lg border transition-all duration-300 ${
                                            formData.difficulty === level
                                                ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                                                : 'bg-black/30 border-purple-500/20 text-gray-400 hover:border-purple-500/40'
                                        }`}
                                    >
                                        {level}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Description & Rules *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the challenge, rules, goals, and what participants will achieve..."
                                className="w-full p-3 bg-black/50 border border-purple-500/30 rounded-lg 
                                    text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 
                                    resize-none h-32"
                                maxLength={500}
                            />
                            <div className="text-xs text-gray-500 mt-1 text-right">{formData.description.length}/500</div>
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-purple-300 mb-2">💡 Challenge Creation Tips:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-400">
                            <div>• Set clear, achievable daily tasks</div>
                            <div>• Include progress tracking methods</div>
                            <div>• Define success criteria</div>
                            <div>• Add motivational elements</div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex gap-3 p-6 border-t border-purple-500/20">
                    <button
                        onClick={onClose}
                        className="flex-1 bg-gray-800/50 text-gray-300 font-medium py-3 px-6 rounded-lg 
                            border border-purple-500/20 transition-all duration-300 hover:scale-[1.02] 
                            hover:bg-purple-500/10 hover:text-purple-300"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white 
                            font-medium py-3 px-6 rounded-lg transition-all duration-300 hover:scale-[1.02] 
                            hover:shadow-lg hover:shadow-purple-500/20 disabled:opacity-50 
                            disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader className="w-4 h-4 animate-spin" />
                                Creating...
                            </>
                        ) : (
                            <>
                                <Target className="w-4 h-4" />
                                Create Challenge
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Component
function DailyChallengesPage() {
    const [isAdding, setIsAdding] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedDifficulty, setSelectedDifficulty] = useState("all");
    const [challenges] = useState(sampleChallenges);

    const createChallenge = api.challengeRouter.createChallenge.useMutation({
        onSuccess: () => {
            toast.success("Challenge created successfully! 🎉");
            setIsAdding(false);
        },
        onError: (error) => {
            toast.error(`Failed to create challenge: ${error.message}`);
        },
    });

    const handleCreateChallenge = (data: any) => {
        createChallenge.mutate(data);
    };

    // Filter challenges
    const filteredChallenges = challenges.filter(challenge => {
        const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || challenge.category === selectedCategory;
        const matchesDifficulty = selectedDifficulty === 'all' || challenge.difficulty === selectedDifficulty;
        
        return matchesSearch && matchesCategory && matchesDifficulty;
    });

    const stats = {
        totalChallenges: challenges.length,
        activeChallenges: challenges.filter(c => c.isActive).length,
        totalParticipants: challenges.reduce((sum, c) => sum + (c.participants || 0), 0),
        avgCompletionRate: Math.round(
            challenges.reduce((sum, c) => sum + (c.completionRate || 0), 0) / challenges.length
        )
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
            <ToastContainer />
            
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 
                        bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Daily Challenges
                    </h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Create engaging challenges to motivate your community and track their progress
                    </p>
                </div>

                {/* Stats Dashboard */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
                        hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-500/20 rounded-lg">
                                <Target className="w-6 h-6 text-purple-400" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-purple-400">{stats.totalChallenges}</div>
                                <div className="text-sm text-gray-400">Total Challenges</div>
                            </div>
                        </div>
                    </div>
                    
                   
                    
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/20 
                        hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-500/20 rounded-lg">
                                <Users className="w-6 h-6 text-blue-400" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-blue-400">{stats.totalParticipants}</div>
                                <div className="text-sm text-gray-400">Participants</div>
                            </div>
                        </div>
                    </div>
                    
                   
                </div>

                {/* Search and Filters */}
                <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search challenges..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-purple-500/30 
                                    rounded-lg text-white placeholder-gray-500 focus:outline-none 
                                    focus:border-purple-500"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-4">
                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="pl-10 pr-8 py-3 bg-black/50 border border-purple-500/30 
                                        rounded-lg text-white focus:outline-none focus:border-purple-500"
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
                                onChange={(e) => setSelectedDifficulty(e.target.value)}
                                className="px-4 py-3 bg-black/50 border border-purple-500/30 
                                    rounded-lg text-white focus:outline-none focus:border-purple-500"
                            >
                                <option value="all">All Levels</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>

                        {/* Create Button */}
                        <button
                            onClick={() => setIsAdding(true)}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r 
                                from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 
                                text-white font-medium rounded-lg transition-all duration-300 
                                hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25
                                w-full lg:w-auto justify-center"
                        >
                            <Plus className="w-5 h-5" />
                            <span>Create Challenge</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Challenges Grid */}
            <div className="max-w-7xl mx-auto">
                {filteredChallenges.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Target className="w-12 h-12 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                            {searchQuery || selectedCategory !== 'all' || selectedDifficulty !== 'all' 
                                ? "No challenges found" 
                                : "No challenges yet"}
                        </h3>
                        <p className="text-gray-400 mb-6">
                            {searchQuery || selectedCategory !== 'all' || selectedDifficulty !== 'all' 
                                ? "Try adjusting your search or filters" 
                                : "Create your first challenge to get started"}
                        </p>
                        <button
                            onClick={() => setIsAdding(true)}
                            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 
                                text-white font-medium rounded-lg hover:scale-105 transition-all duration-300
                                flex items-center gap-2 mx-auto"
                        >
                            <Plus className="w-5 h-5" />
                            Create First Challenge
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredChallenges.map((challenge) => (
                            <ChallengeCard key={challenge.id} challenge={challenge} />
                        ))}
                    </div>
                )}
            </div>

            {/* Create Challenge Modal */}
            <CreateChallengeModal
                isOpen={isAdding}
                onClose={() => setIsAdding(false)}
                onSubmit={handleCreateChallenge}
                isLoading={createChallenge.isPending}
            />
        </div>
    );
}

export default DailyChallengesPage;