"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { toast, ToastContainer } from "react-toastify";
import type EditorJS from "@editorjs/editorjs";
import Image from "next/image";
import {
  Plus,
  Target,
  Users,
  Search,
  Filter,
  PlayCircle,
  CheckCircle,
  Trophy,
  Calendar,
  X,
  Loader,
  Medal,
  Crown,
  Clock,
  RefreshCw,
} from "lucide-react";
import { api } from "~/trpc/react";

/*───────────────────────────────────────────────────────────
 * Types that exactly match your interface & form
 *──────────────────────────────────────────────────────────*/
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

interface LeaderboardEntry {
  userId: string;
  name: string | null;
  image: string | null;
  score: number;
  rank: number;
}

/*───────────────────────────────────────────────────────────
 * Challenge <Card/>
 * (pixel-perfect copy of what you sent)
 *──────────────────────────────────────────────────────────*/
const ChallengeCard = ({
  challenge,
  isJoined,
  hasSubmitted,
  onJoin,
  onSubmit,
  onViewLeaderboard,
}: {
  challenge: Challenge;
  isJoined: boolean;
  hasSubmitted: boolean;
  onJoin: (id: string) => void;
  onSubmit: (id: string) => void;
  onViewLeaderboard: (id: string) => void;
}) => {
  // Calculate if challenge duration has passed
  const isDurationExpired = (() => {
    const createdDate = new Date(challenge.createdAt);
    const expiryDate = new Date(createdDate);
    expiryDate.setDate(expiryDate.getDate() + challenge.durationDays);
    return new Date() > expiryDate;
  })();

  const getDifficultyColor = (d: string) =>
    d === "Easy"
      ? "bg-green-500/20 text-green-400 border-green-500/30"
      : d === "Medium"
        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
        : "bg-red-500/20 text-red-400 border-red-500/30";

  const getCompletionColor = (r: number) =>
    r >= 80 ? "text-green-400" : r >= 60 ? "text-yellow-400" : "text-red-400";

  return (
    <div className="group transform-gpu overflow-hidden rounded-xl border border-purple-500/20 bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <Target className="h-5 w-5 text-purple-400" />
            </div>
            {challenge.isActive && (
              <div className="flex items-center gap-1 rounded-full border border-green-500/30 bg-green-500/20 px-2 py-1 text-xs text-green-400">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Active
              </div>
            )}
          </div>
          <span
            className={`inline-block rounded-full border px-2 py-1 text-xs font-medium ${getDifficultyColor(
              challenge.difficulty,
            )}`}
          >
            {challenge.difficulty}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-1 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-semibold text-transparent">
          {challenge.title}
        </h3>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300">
          {challenge.description}
        </p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1">
          {challenge.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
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
              {challenge.participants ?? 0}
            </div>
            <div className="text-xs text-gray-400">Joined</div>
          </div>
          <div className="text-center">
            <Trophy className="mx-auto mb-1 h-4 w-4 text-yellow-400" />
            {challenge.completionRate && challenge.completionRate > 0 ? (
              <>
                <div
                  className={`text-sm font-semibold ${getCompletionColor(
                    challenge.completionRate,
                  )}`}
                >
                  {challenge.completionRate}%
                </div>
                <div className="text-xs text-gray-400">Success</div>
              </>
            ) : challenge.participants && challenge.participants > 0 ? (
              <>
                <div className="text-sm font-semibold text-orange-400">⏳</div>
                <div className="text-xs text-gray-400">Pending Review</div>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-blue-400">—</div>
                <div className="text-xs text-gray-400">No Submissions</div>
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
          {!isJoined ? (
            <button
              onClick={() => onJoin(challenge.id)}
              className="flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2 text-xs font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700"
            >
              <PlayCircle className="h-3 w-3" />
              Join Challenge
            </button>
          ) : isDurationExpired ? (
            <button
              disabled
              className="flex cursor-not-allowed items-center justify-center gap-1 rounded-lg border border-gray-600 bg-gray-900/50 px-3 py-2 text-xs font-medium text-gray-400"
              title="Challenge duration period has ended"
            >
              <Clock className="h-3 w-3" />
              Duration Ended
            </button>
          ) : (
            <button
              onClick={() => onSubmit(challenge.id)}
              className="flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-xs font-medium text-white transition-all duration-300 hover:scale-105 hover:from-blue-700 hover:to-indigo-700"
            >
              <PlayCircle className="h-3 w-3" />
              Submit Solution
              {hasSubmitted && <CheckCircle className="h-3 w-3" />}
            </button>
          )}
          <button
            onClick={() => onViewLeaderboard(challenge.id)}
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

/*───────────────────────────────────────────────────────────
 * Submit Solution <Modal/>
 *──────────────────────────────────────────────────────────*/
const SubmitSolutionModal = ({
  isOpen,
  onClose,
  challengeId,
  challenge,
}: {
  isOpen: boolean;
  onClose: () => void;
  challengeId: string | null;
  challenge?: Challenge | null;
}) => {
  const editorRef = useRef<EditorJS | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isEditorReady, setIsEditorReady] = useState(false);

  // Calculate if challenge duration has passed
  const isDurationExpired = challenge
    ? (() => {
        const createdDate = new Date(challenge.createdAt);
        const expiryDate = new Date(createdDate);
        expiryDate.setDate(expiryDate.getDate() + challenge.durationDays);
        return new Date() > expiryDate;
      })()
    : false;

  const utils = api.useUtils();
  const submitMut = api.challengeRouter.submitSolution.useMutation({
    onSuccess: () => {
      toast.success("Solution submitted successfully! 🎉");
      void utils.challengeRouter.getMyParticipations.invalidate();

      // Clear editor and close modal
      if (editorRef.current) {
        editorRef.current.clear();
      }
      setImageUrl("");
      onClose();
    },
    onError: (err) => toast.error(err.message),
  });

  const initializeEditor = async () => {
    if (editorRef.current) {
      return; // Already initialized
    }

    const EditorJS = (await import("@editorjs/editorjs")).default;
    const Header = (await import("@editorjs/header")).default;
    const Table = (await import("@editorjs/table")).default;
    const List = (await import("@editorjs/list")).default;
    const Delimiter = (await import("@editorjs/delimiter")).default;
    const SimpleImage = (await import("@editorjs/simple-image")).default;
    const Quote = (await import("@editorjs/quote")).default;
    const Embed = (await import("@editorjs/embed")).default;

    const editor = new EditorJS({
      holder: "solution-editor",
      tools: {
        header: Header,
        table: Table,
        list: List,
        delimiter: Delimiter,
        image: SimpleImage,
        quote: Quote,
        embed: Embed,
      },
      minHeight: 100,
      placeholder:
        "Describe your solution, approach, and what you learned... Press / for commands.",
      onReady: () => {
        setIsEditorReady(true);
      },
    });

    editorRef.current = editor;
  };

  useEffect(() => {
    if (isOpen && !editorRef.current) {
      const init = async () => {
        await initializeEditor();
      };
      void init();
    }

    return () => {
      if (editorRef.current && !isOpen) {
        editorRef.current.destroy();
        editorRef.current = null;
        setIsEditorReady(false);
      }
    };
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!challengeId || !editorRef.current) return;

    try {
      const outputData = await editorRef.current.save();

      // Check if editor has content
      if (!outputData.blocks || outputData.blocks.length === 0) {
        toast.error("Please write your solution");
        return;
      }

      const solutionText = JSON.stringify(outputData);

      submitMut.mutate({
        challengeId,
        solutionText,
        solutionImageUrl: imageUrl.trim() || undefined,
      });
    } catch (error) {
      toast.error("Failed to save solution");
      console.error("Editor save error:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-purple-500/30 bg-gradient-to-br from-gray-900 via-[#1a0b2e] to-gray-900 p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            Submit Your Solution
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Rich Text Editor */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Solution Description *
            </label>
            <div
              id="solution-editor"
              className="min-h-[300px] w-full rounded-lg border border-purple-500/30 bg-white p-6 text-black transition-colors duration-300 focus:border-purple-500 focus:outline-none"
            ></div>
            <p className="mt-1 text-xs text-gray-400">
              Use the rich text editor to format your solution. Press / for more
              options.
            </p>
          </div>

          {/* Evidence Image URL */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Evidence Image URL (optional)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.png"
              className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {imageUrl && (
            <div className="rounded-lg border border-purple-500/20 bg-black/30 p-4">
              <p className="mb-2 text-sm text-gray-400">Preview:</p>
              <div className="relative h-48 w-full">
                <Image
                  src={imageUrl}
                  alt="Preview"
                  fill
                  className="rounded-lg object-cover"
                  onError={() => toast.error("Invalid image URL")}
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              disabled={submitMut.isPending}
              className="flex-1 rounded-lg border border-gray-700 bg-black/50 px-6 py-3 font-medium text-gray-300 transition-all duration-300 hover:border-gray-600 hover:bg-black/70 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={
                submitMut.isPending || !isEditorReady || isDurationExpired
              }
              className="flex-1 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              title={
                isDurationExpired ? "Challenge duration period has ended" : ""
              }
            >
              {isDurationExpired ? (
                <span className="flex items-center justify-center gap-2">
                  <Clock className="h-4 w-4" />
                  Duration Ended
                </span>
              ) : submitMut.isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader className="h-4 w-4 animate-spin" />
                  Submitting...
                </span>
              ) : (
                "Submit Solution"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/*───────────────────────────────────────────────────────────
 * Leaderboard <Modal/>
 *──────────────────────────────────────────────────────────*/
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
  console.log("🎯 ASPIRANT Leaderboard data:", leaderboard);
  console.log("🎯 ASPIRANT First entry full data:", leaderboard[0]);
  if (leaderboard.length > 0) {
    console.log("🎯 ASPIRANT Sample user ID:", leaderboard[0]?.userId);
    console.log("🎯 ASPIRANT Sample image URL:", leaderboard[0]?.image);
    console.log("🎯 ASPIRANT Sample name:", leaderboard[0]?.name);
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
                        <Image
                          src={entry.image}
                          alt={entry.name ?? "User"}
                          width={48}
                          height={48}
                          className="h-12 w-12 rounded-full object-cover"
                          onLoad={(_e) => {
                            console.log(
                              "✅ ASPIRANT Image loaded successfully:",
                              entry.name,
                              "| URL:",
                              entry.image,
                            );
                          }}
                          onError={(e) => {
                            console.log(
                              "❌ ASPIRANT Image failed to load:",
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

/*───────────────────────────────────────────────────────────
 * Create-Challenge <Modal/>
 * (unchanged visually, but fires a tRPC mutation)
 *──────────────────────────────────────────────────────────*/
const CreateChallengeModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [form, setForm] = useState({
    title: "",
    durationDays: "",
    description: "",
    category: "",
    difficulty: "Medium" as "Easy" | "Medium" | "Hard",
  });

  const utils = api.useUtils();
  const createMut = api.challengeRouter.createChallenge.useMutation({
    onSuccess: () => {
      toast.success("Challenge created successfully! 🎉");
      void utils.challengeRouter.getAll.invalidate();
      onClose();
      setForm({
        title: "",
        durationDays: "",
        description: "",
        category: "",
        difficulty: "Medium",
      });
    },
    onError: (err) => toast.error(err.message),
  });

  /* validation & submit */
  const handleSubmit = () => {
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !Number(form.durationDays)
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    createMut.mutate({
      title: form.title,
      description: form.description,
      durationDays: Number(form.durationDays),
      category: form.category || "General",
      difficulty: form.difficulty,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="animate-in zoom-in-50 w-full max-w-2xl rounded-xl border border-purple-500/20 bg-gradient-to-b from-gray-900 via-[#300171] to-slate-900 shadow-xl shadow-purple-500/10">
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
          {/* title */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Challenge Title *
              </label>
              <input
                type="text"
                name="title"
                maxLength={100}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Enter a compelling challenge title..."
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
              <div className="mt-1 text-right text-xs text-gray-500">
                {form.title.length}/100
              </div>
            </div>

            {/* duration */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Duration (Days) *
              </label>
              <input
                type="number"
                min={1}
                max={365}
                name="durationDays"
                value={form.durationDays}
                onChange={(e) =>
                  setForm({ ...form, durationDays: e.target.value })
                }
                placeholder="e.g., 30"
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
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

            {/* difficulty buttons */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Difficulty Level
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Easy", "Medium", "Hard"] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setForm({ ...form, difficulty: level })}
                    className={`rounded-lg border p-3 transition-all duration-300 ${
                      form.difficulty === level
                        ? "border-purple-500/50 bg-purple-500/20 text-purple-300"
                        : "border-purple-500/20 bg-black/30 text-gray-400 hover:border-purple-500/40"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* description */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Description &amp; Rules *
              </label>
              <textarea
                name="description"
                maxLength={500}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe the challenge, rules, goals, and what participants will achieve..."
                className="h-32 w-full resize-none rounded-lg border border-purple-500/30 bg-black/50 p-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
              <div className="mt-1 text-right text-xs text-gray-500">
                {form.description.length}/500
              </div>
            </div>
          </div>

          {/* tips */}
          <div className="rounded-lg border border-purple-500/20 bg-purple-500/10 p-4 text-xs text-gray-400">
            <h4 className="mb-2 text-sm font-medium text-purple-300">
              💡 Challenge Creation Tips:
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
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
            disabled={createMut.isPending}
            onClick={handleSubmit}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createMut.isPending ? (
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

/*───────────────────────────────────────────────────────────
 * MAIN PAGE
 *──────────────────────────────────────────────────────────*/
export default function DailyChallengesPage() {
  const { data: session } = useSession();
  /* UI state */
  const [isModal, setModal] = useState(false);
  const [isSubmitModal, setSubmitModal] = useState(false);
  const [isLeaderboardModal, setLeaderboardModal] = useState(false);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(
    null,
  );
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  /* fetch live challenges with auto-refetch every 10 seconds */
  const {
    data: raw = [],
    isLoading,
    refetch: refetchChallenges,
  } = api.challengeRouter.getAll.useQuery(undefined, {
    refetchInterval: 5000, // Refetch every 5 seconds (more frequent)
    refetchIntervalInBackground: true, // Continue refetching even when tab is not focused
  });

  /* fetch user participations */
  const { data: participations = [] } =
    api.challengeRouter.getMyParticipations.useQuery();

  /* fetch user role */
  const { data: roleData } = api.profileData.getRole.useQuery(
    { ownerId: undefined },
    { enabled: !!session?.user },
  );
  const isMentor = roleData?.role === "MENTOR";

  /* utils for cache invalidation */
  const utils = api.useUtils();

  // Add debug logging to see what's coming from API
  useEffect(() => {
    if (raw && raw.length > 0) {
      const completionRates = (raw as ServerChallenge[]).map((c) => ({
        id: c.id,
        title: c.title,
        completionRate: c.completionRate,
        participants: c.participants,
      }));
      console.log("🔄 Challenges data from API:", completionRates);
    }
  }, [raw]);

  // Aggressive refetch when leaderboard modal opens
  useEffect(() => {
    if (isLeaderboardModal) {
      console.log(
        "📊 Leaderboard opened - invalidating cache and triggering immediate refetch",
      );
      void utils.challengeRouter.getAll.invalidate(); // Clear cache to force fresh data
      void refetchChallenges();

      // Also refetch after 2 seconds to catch any pending updates
      const timeout = setTimeout(() => {
        console.log("⏰ Secondary refetch after 2 seconds");
        void utils.challengeRouter.getAll.invalidate();
        void refetchChallenges();
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [isLeaderboardModal, refetchChallenges, utils]);

  /* join challenge mutation */
  const joinMut = api.challengeRouter.joinChallenge.useMutation({
    onSuccess: () => {
      toast.success("Successfully joined challenge! 🎉");
      void utils.challengeRouter.getMyParticipations.invalidate();
      void utils.challengeRouter.getAll.invalidate(); // Also invalidate challenges to refresh completion rates
    },
    onError: (err) => toast.error(err.message),
  });

  const handleJoin = (challengeId: string) => {
    joinMut.mutate({ challengeId });
  };

  const handleSubmit = (challengeId: string) => {
    setSelectedChallengeId(challengeId);
    setSubmitModal(true);
  };

  const handleViewLeaderboard = (challengeId: string) => {
    setSelectedChallengeId(challengeId);
    setLeaderboardModal(true);
  };

  const challenges: Challenge[] = useMemo(
    () =>
      (raw as ServerChallenge[]).map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        durationDays: c.durationDays ?? 0,
        createdBy: c.createdBy ?? "Mentor",
        createdAt: new Date(c.createdAt).toLocaleDateString(),
        participants: c.participants ?? c._count?.participants ?? 0,
        completionRate: c.completionRate ?? 0,
        difficulty: (c.difficulty as Challenge["difficulty"]) ?? "Medium",
        category: c.category,
        tags: c.tags! ?? [],
        isActive: c.isActive,
      })),
    [raw],
  );

  /* derived stats */
  const stats = {
    totalChallenges: challenges.length,
    activeChallenges: challenges.filter((c) => c.isActive).length,
    totalParticipants: challenges.reduce(
      (sum, c) => sum + (c.participants ?? 0),
      0,
    ),
    avgCompletionRate: Math.round(
      challenges.reduce((s, c) => s + (c.completionRate ?? 0), 0) /
        (challenges.length || 1),
    ),
  };

  /* client-side filters (search, category, difficulty) */
  const filtered = challenges.filter((c) => {
    const searchMatch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const catMatch =
      selectedCategory === "all" || c.category === selectedCategory;
    const diffMatch =
      selectedDifficulty === "all" || c.difficulty === selectedDifficulty;
    return searchMatch && catMatch && diffMatch;
  });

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

        {/* Stats dashboard (only first two tiles kept for brevity) */}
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

        {/* Search & Filters */}
        <div className="mb-8 rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm">
          <div className="flex flex-col gap-4 lg:flex-row">
            {/* search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search challenges..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-purple-500/30 bg-black/50 py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* category + difficulty */}
            <div className="flex gap-4">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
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

            {/* Refresh button */}
            <button
              onClick={async () => {
                console.log(
                  "🔄 Manual refresh clicked - invalidating cache and refetching",
                );
                toast.info("Refreshing challenges...");
                await utils.challengeRouter.getAll.invalidate();
                await refetchChallenges();
                toast.success(
                  "✅ Challenges updated with latest success rates",
                );
              }}
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-6 py-3 font-medium text-blue-300 transition-all duration-300 hover:border-blue-500/60 hover:bg-blue-500/20 disabled:opacity-50 lg:w-auto"
              title="Refresh to see latest success rates"
            >
              <RefreshCw
                className={`h-5 w-5 ${isLoading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>

            {/* create button - Only show for mentors */}
            {isMentor && (
              <button
                onClick={() => setModal(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg hover:shadow-emerald-500/25 lg:w-auto"
              >
                <Plus className="h-5 w-5" />
                <span>Create Challenge</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Challenge grid */}
      <div className="mx-auto max-w-7xl">
        {isLoading ? (
          <p className="py-16 text-center text-gray-400">Loading…</p>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
              <Target className="h-12 w-12 text-purple-400" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-white">
              {search ||
              selectedCategory !== "all" ||
              selectedDifficulty !== "all"
                ? "No challenges found"
                : "No challenges yet"}
            </h3>
            <p className="mb-6 text-gray-400">
              {search ||
              selectedCategory !== "all" ||
              selectedDifficulty !== "all"
                ? "Try adjusting your search or filters"
                : isMentor
                  ? "Create your first challenge to get started"
                  : "No challenges available"}
            </p>
            {isMentor && (
              <button
                onClick={() => setModal(true)}
                className="mx-auto flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
              >
                <Plus className="h-5 w-5" />
                Create First Challenge
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((ch) => {
              const participation = participations.find(
                (p) => p.challengeId === ch.id,
              );
              const isJoined = !!participation;
              const hasSubmitted =
                participation?.submissions &&
                participation.submissions.length > 0;

              return (
                <ChallengeCard
                  key={ch.id}
                  challenge={ch}
                  isJoined={isJoined}
                  hasSubmitted={!!hasSubmitted}
                  onJoin={handleJoin}
                  onSubmit={handleSubmit}
                  onViewLeaderboard={handleViewLeaderboard}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateChallengeModal isOpen={isModal} onClose={() => setModal(false)} />
      <SubmitSolutionModal
        isOpen={isSubmitModal}
        onClose={() => {
          setSubmitModal(false);
          setSelectedChallengeId(null);
        }}
        challengeId={selectedChallengeId}
        challenge={challenges.find((c) => c.id === selectedChallengeId) ?? null}
      />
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
