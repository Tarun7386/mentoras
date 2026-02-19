import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "~/trpc/react";
import { toast, ToastContainer } from "react-toastify";
import {
  Plus,
  Target,
  Calendar,
  Users,
  Trophy,
  Search,
  Filter,
  CheckCircle,
  X,
  Loader,
  Crown,
  Medal,
} from "lucide-react";

// Leaderboard Entry Interface
interface LeaderboardEntry {
  userId: string;
  name: string | null;
  image: string | null;
  score: number;
  rank: number;
}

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
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  tags: string[];
  isActive: boolean;
}

type ServerChallenge = {
  id: string;
  title: string;
  description: string;
  durationDays: number | null;
  createdBy: string | null;
  createdAt: string | Date;
  participants?: number | null;
  completionRate?: number | null;
  difficulty?: string | null;
  category: string;
  tags?: string[] | null;
  isActive: boolean;
  _count?: { participants: number };
};

// Enhanced Challenge Card Component
const ChallengeCard = ({
  challenge,
  onReviewClick,
  onLeaderboardClick,
}: {
  challenge: Challenge;
  onReviewClick: (id: string) => void;
  onLeaderboardClick: (id: string) => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Hard":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getCompletionColor = (rate: number) => {
    if (rate >= 80) return "text-green-400";
    if (rate >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div
      className={`group relative transform-gpu overflow-hidden rounded-xl border border-purple-500/20 bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 backdrop-blur-sm transition-all duration-500 ${isExpanded ? "shadow-2xl shadow-purple-500/20 ring-2 ring-purple-500/50" : ""}`}
    >
      {/* Header */}
      <div className="overflow-hidden rounded-xl p-6 pb-4">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <Target className="h-5 w-5 text-purple-400" />
            </div>
            {challenge.isActive && (
              <div className="flex items-center gap-1 rounded-full border border-green-500/30 bg-green-500/20 px-2 py-1 text-xs text-green-400">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-400"></div>
                Active
              </div>
            )}
          </div>
          <span
            className={`inline-block rounded-full border px-2 py-1 text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}
          >
            {challenge.difficulty}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-1 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-semibold text-transparent">
          {challenge.title}
        </h3>

        <div className="mb-4">
          <p
            className={`text-sm leading-relaxed text-gray-300 transition-all duration-500 ${isExpanded ? "" : "line-clamp-3"}`}
          >
            {challenge.description}
          </p>
          {challenge.description.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-2 text-xs font-semibold text-purple-400 transition-colors hover:text-purple-300"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap">
          {challenge.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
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
              {challenge.participants}
            </div>
            <div className="text-xs text-gray-400">Joined</div>
          </div>
          <div className="text-center">
            <Trophy className="mx-auto mb-1 h-4 w-4 text-yellow-400" />
            {challenge.participants && challenge.participants > 0 ? (
              <>
                <div
                  className={`text-sm font-semibold ${getCompletionColor(challenge.completionRate ?? 0)}`}
                >
                  {challenge.completionRate}%
                </div>
                <div className="text-xs text-gray-400">Success</div>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-blue-400">—</div>
                <div className="text-xs text-gray-400">Not Started</div>
              </>
            )}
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
          <button
            onClick={() => onReviewClick(challenge.id)}
            className="flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2 text-xs font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700"
          >
            <CheckCircle className="h-3 w-3" />
            Review Submissions
          </button>
          <button
            onClick={() => onLeaderboardClick(challenge.id)}
            className="flex items-center justify-center gap-1 rounded-lg border border-gray-700 bg-gradient-to-r from-pink-800 to-pink-700 px-3 py-2 text-xs font-medium text-gray-200 transition-all duration-300 hover:scale-105 hover:border-gray-600 hover:from-pink-900 hover:to-pink-800"
          >
            <Trophy className="h-3 w-3" />
            Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};

// Create Challenge Form Data Interface
interface CreateChallengeData {
  title: string;
  durationDays: number;
  description: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

// Enhanced Create Challenge Modal
const CreateChallengeModal = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateChallengeData) => void;
  isLoading: boolean;
}) => {
  const [formData, setFormData] = useState({
    title: "",
    durationDays: "",
    description: "",
    category: "",
    difficulty: "Medium",
  });

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({
        title: "",
        durationDays: "",
        description: "",
        category: "",
        difficulty: "Medium",
      });
    }
  }, [isOpen]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.durationDays
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (
      Number(formData.durationDays) <= 0 ||
      Number(formData.durationDays) > 365
    ) {
      toast.error("Duration must be between 1 and 365 days.");
      return;
    }

    onSubmit({
      ...formData,
      durationDays: Number(formData.durationDays),
      difficulty: formData.difficulty as "Easy" | "Medium" | "Hard",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="animate-in zoom-in-50 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-purple-500/20 bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 shadow-xl shadow-purple-500/10">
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Challenge Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter a compelling challenge title..."
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                maxLength={100}
              />
              <div className="mt-1 text-right text-xs text-gray-500">
                {formData.title.length}/100
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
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
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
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

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Difficulty Level
              </label>
              <div className="grid grid-cols-3 gap-3">
                {["Easy", "Medium", "Hard"].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, difficulty: level }))
                    }
                    className={`rounded-lg border p-3 transition-all duration-300 ${
                      formData.difficulty === level
                        ? "border-purple-500/50 bg-purple-500/20 text-purple-300"
                        : "border-purple-500/20 bg-black/30 text-gray-400 hover:border-purple-500/40"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Description & Rules *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the challenge, rules, goals, and what participants will achieve..."
                className="h-32 w-full resize-none rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                maxLength={500}
              />
              <div className="mt-1 text-right text-xs text-gray-500">
                {formData.description.length}/500
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="rounded-lg border border-purple-500/20 bg-purple-500/10 p-4">
            <h4 className="mb-2 text-sm font-medium text-purple-300">
              💡 Challenge Creation Tips:
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs text-gray-400 md:grid-cols-2">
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
            className="flex-1 rounded-lg border border-purple-500/20 bg-gray-800/50 px-6 py-3 font-medium text-gray-300 transition-all duration-300 hover:scale-[1.02] hover:bg-purple-500/10 hover:text-purple-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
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

// Leaderboard Modal Component
const LeaderboardModal = ({
  isOpen,
  onClose,
  challengeId,
}: {
  isOpen: boolean;
  onClose: () => void;
  challengeId: string | null;
}) => {
  const { data: leaderboard = [], isLoading } =
    api.challengeRouter.getLeaderboard.useQuery(
      { challengeId: challengeId! },
      { enabled: !!challengeId && isOpen },
    );

  // Debug: Log leaderboard data
  console.log("👨‍🏫 MENTOR Leaderboard data:", leaderboard);
  console.log("👨‍🏫 MENTOR First entry full data:", leaderboard[0]);
  if (leaderboard.length > 0) {
    console.log("👨‍🏫 MENTOR Sample user ID:", leaderboard[0]?.userId);
    console.log("👨‍🏫 MENTOR Sample image URL:", leaderboard[0]?.image);
    console.log("👨‍🏫 MENTOR Sample name:", leaderboard[0]?.name);
  }

  if (!isOpen) return null;

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-6 w-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Medal className="h-6 w-6 text-amber-600" />;
    return null;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return "from-yellow-600 to-amber-600 border-yellow-500";
    if (rank === 2) return "from-gray-600 to-gray-700 border-gray-500";
    if (rank === 3) return "from-amber-700 to-amber-800 border-amber-600";
    return "from-gray-800 to-gray-900 border-gray-700";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-purple-500/30 bg-gradient-to-br from-gray-900 via-[#1a0b2e] to-gray-900 p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-yellow-400" />
            <h2 className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
              Leaderboard
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="rounded-lg border border-gray-700 bg-gray-800 p-8 text-center">
            <Trophy className="mx-auto mb-3 h-12 w-12 text-gray-400" />
            <p className="text-gray-300">No scores yet</p>
            <p className="mt-2 text-sm text-gray-400">
              Complete the challenge and get scored by mentors to appear on the
              leaderboard
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {leaderboard.map((entry: LeaderboardEntry) => (
              <div
                key={entry.userId}
                className={`flex items-center justify-between rounded-lg border bg-gradient-to-r p-4 ${getRankColor(entry.rank)}`}
              >
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className="flex h-10 w-10 items-center justify-center">
                    {getRankIcon(entry.rank) ?? (
                      <span className="text-xl font-bold text-gray-300">
                        #{entry.rank}
                      </span>
                    )}
                  </div>

                  {/* Avatar & Name */}
                  <div className="relative h-12 w-12">
                    {entry.image ? (
                      <>
                        <img
                          src={entry.image}
                          alt={entry.name ?? "User"}
                          className="h-12 w-12 rounded-full object-cover"
                          onLoad={(_e) => {
                            console.log(
                              "✅ MENTOR Image loaded successfully:",
                              entry.name,
                              "| URL:",
                              entry.image,
                            );
                          }}
                          onError={(e) => {
                            console.log(
                              "❌ MENTOR Image failed to load:",
                              entry.name,
                              "| URL:",
                              entry.image,
                            );
                            // Hide broken image
                            (e.target as HTMLImageElement).style.display =
                              "none";
                            // Show fallback
                            const fallback = (e.target as HTMLImageElement)
                              .nextElementSibling as HTMLElement;
                            if (fallback) fallback.style.display = "flex";
                          }}
                        />
                        <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-lg font-bold text-white">
                          {(entry.name ?? "U")[0]!.toUpperCase()}
                        </div>
                      </>
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-lg font-bold text-white">
                        {(entry.name ?? "U")[0]!.toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {entry.name ?? "Anonymous"}
                    </p>
                    <p className="text-xs text-gray-400">Rank #{entry.rank}</p>
                  </div>
                </div>

                {/* Score */}
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">
                    {entry.score}%
                  </p>
                  <p className="text-xs text-gray-400">Score</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Main Component
function DailyChallengesPage() {
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [isLeaderboardModal, setLeaderboardModal] = useState(false);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(
    null,
  );

  const { data: rawChallenges = [], isLoading } =
    api.challengeRouter.getAll.useQuery();

  const challenges: Challenge[] = useMemo(
    () =>
      (rawChallenges as ServerChallenge[]).map((challenge) => ({
        id: challenge.id,
        title: challenge.title,
        description: challenge.description,
        durationDays: challenge.durationDays ?? 0,
        createdBy: challenge.createdBy ?? "Mentor",
        createdAt: new Date(challenge.createdAt).toLocaleDateString(),
        participants:
          challenge.participants ?? challenge._count?.participants ?? 0,
        completionRate: challenge.completionRate ?? 0,
        difficulty:
          (challenge.difficulty as Challenge["difficulty"]) ?? "Medium",
        category: challenge.category,
        tags: challenge.tags ?? [],
        isActive: challenge.isActive,
      })),
    [rawChallenges],
  );

  const createChallenge = api.challengeRouter.createChallenge.useMutation({
    onSuccess: () => {
      toast.success("Challenge created successfully! 🎉");
      setIsAdding(false);
    },
    onError: (error) => {
      toast.error(`Failed to create challenge: ${error.message}`);
    },
  });

  const handleCreateChallenge = (data: CreateChallengeData) => {
    createChallenge.mutate(data);
  };

  const handleReviewClick = (challengeId: string) => {
    router.push(`/mentor/challenges/${challengeId}/submissions`);
  };

  const handleLeaderboardClick = (challengeId: string) => {
    setSelectedChallengeId(challengeId);
    setLeaderboardModal(true);
  };

  // Filter challenges
  const filteredChallenges = challenges.filter((challenge) => {
    const matchesSearch =
      challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      challenge.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || challenge.category === selectedCategory;
    const matchesDifficulty =
      selectedDifficulty === "all" ||
      challenge.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const stats = {
    totalChallenges: challenges.length,
    activeChallenges: challenges.filter((c) => c.isActive).length,
    totalParticipants: challenges.reduce(
      (sum, c) => sum + (c.participants ?? 0),
      0,
    ),
    avgCompletionRate: Math.round(
      challenges.reduce((sum, c) => sum + (c.completionRate ?? 0), 0) /
        challenges.length,
    ),
  };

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

        {/* Stats Dashboard */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          <div className="rounded-xl border border-purple-500/20 bg-black/30 p-4 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-purple-500/40 sm:p-6">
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

          <div className="rounded-xl border border-purple-500/20 bg-black/30 p-4 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-purple-500/40 sm:p-6">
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

        {/* Search and Filters */}
        <div className="mb-8 rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm">
          <div className="flex flex-col gap-4 lg:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Search challenges..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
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
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="rounded-lg border border-purple-500/30 bg-black/50 px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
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
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg hover:shadow-emerald-500/25 lg:w-auto"
            >
              <Plus className="h-5 w-5" />
              <span>Create Challenge</span>
            </button>
          </div>
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="mx-auto max-w-7xl">
        {isLoading ? (
          <p className="py-16 text-center text-gray-400">Loading...</p>
        ) : filteredChallenges.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
              <Target className="h-12 w-12 text-purple-400" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-white">
              {searchQuery ||
              selectedCategory !== "all" ||
              selectedDifficulty !== "all"
                ? "No challenges found"
                : "No challenges yet"}
            </h3>
            <p className="mb-6 text-gray-400">
              {searchQuery ||
              selectedCategory !== "all" ||
              selectedDifficulty !== "all"
                ? "Try adjusting your search or filters"
                : "Create your first challenge to get started"}
            </p>
            <button
              onClick={() => setIsAdding(true)}
              className="mx-auto flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
            >
              <Plus className="h-5 w-5" />
              Create First Challenge
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredChallenges.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                onReviewClick={handleReviewClick}
                onLeaderboardClick={handleLeaderboardClick}
              />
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

      {/* Leaderboard Modal */}
      <LeaderboardModal
        isOpen={isLeaderboardModal}
        onClose={() => {
          setLeaderboardModal(false);
          setSelectedChallengeId(null);
        }}
        challengeId={selectedChallengeId}
      />
    </div>
  );
}

export default DailyChallengesPage;
