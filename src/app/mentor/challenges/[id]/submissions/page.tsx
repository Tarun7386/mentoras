"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { api } from "~/trpc/react";
import { CheckCircle, AlertCircle, Eye, Award, X } from "lucide-react";
import { toast } from "react-toastify";

type FilterStatus = "all" | "pending" | "verified";

// Component to render EditorJS JSON content
const RenderEditorContent = ({ content }: { content: string }) => {
  try {
    const data = JSON.parse(content) as {
      blocks?: Array<{ type: string; data: unknown }>;
    };

    return (
      <div className="prose prose-invert max-w-none">
        {Array.isArray(data.blocks) &&
          data.blocks.map(
            (block: { type: string; data: unknown }, idx: number) => {
              switch (block.type) {
                case "header":
                  const HeaderTag =
                    `h${(block.data as { level: number }).level}` as keyof JSX.IntrinsicElements;
                  return (
                    <HeaderTag key={idx} className="mb-2 font-bold text-white">
                      {(block.data as { text: string }).text}
                    </HeaderTag>
                  );

                case "paragraph":
                  return (
                    <p key={idx} className="mb-3 text-gray-300">
                      {(block.data as { text: string }).text}
                    </p>
                  );

                case "list":
                  const ListTag =
                    (block.data as { style: string; items: string[] }).style ===
                    "ordered"
                      ? "ol"
                      : "ul";
                  return (
                    <ListTag
                      key={idx}
                      className="mb-3 ml-4 list-inside list-disc text-gray-300"
                    >
                      {(
                        block.data as { style: string; items: string[] }
                      ).items.map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ListTag>
                  );

                case "quote":
                  return (
                    <blockquote
                      key={idx}
                      className="mb-3 border-l-4 border-purple-500 pl-4 italic text-gray-300"
                    >
                      {(block.data as { text: string; caption?: string }).text}
                      {(block.data as { text: string; caption?: string })
                        .caption && (
                        <footer className="mt-1 text-sm text-gray-400">
                          —{" "}
                          {
                            (block.data as { text: string; caption?: string })
                              .caption
                          }
                        </footer>
                      )}
                    </blockquote>
                  );

                case "image":
                  return (
                    <div key={idx} className="my-4">
                      <Image
                        src={
                          (block.data as { url: string; caption?: string }).url
                        }
                        alt={
                          (block.data as { url: string; caption?: string })
                            .caption ?? "Image"
                        }
                        width={800}
                        height={600}
                        className="h-auto max-w-full rounded-lg"
                      />
                      {(block.data as { url: string; caption?: string })
                        .caption && (
                        <p className="mt-2 text-center text-sm text-gray-400">
                          {
                            (block.data as { url: string; caption?: string })
                              .caption
                          }
                        </p>
                      )}
                    </div>
                  );

                case "delimiter":
                  return <hr key={idx} className="my-4 border-gray-700" />;

                case "table":
                  return (
                    <div key={idx} className="mb-4 overflow-x-auto">
                      <table className="min-w-full border border-gray-700">
                        <tbody>
                          {(block.data as { content: string[][] }).content?.map(
                            (row: string[], rowIdx: number) => (
                              <tr
                                key={rowIdx}
                                className="border-b border-gray-700"
                              >
                                {row.map((cell: string, cellIdx: number) => (
                                  <td
                                    key={cellIdx}
                                    className="border border-gray-700 px-3 py-2 text-gray-300"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ),
                          )}
                        </tbody>
                      </table>
                    </div>
                  );

                default:
                  return (
                    <div key={idx} className="mb-3 text-gray-400">
                      {JSON.stringify(block.data)}
                    </div>
                  );
              }
            },
          )}
      </div>
    );
  } catch (error) {
    // Fallback for non-JSON content
    return <p className="whitespace-pre-wrap text-gray-300">{content}</p>;
  }
};

export default function SubmissionsPage() {
  const params = useParams();
  const challengeId = params.id as string;
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");

  const utils = api.useUtils();

  // Fetch submissions
  const { data: submissions = [], isLoading } =
    api.challengeRouter.getSubmissions.useQuery(
      { challengeId },
      { enabled: !!challengeId },
    );

  // Use inferred type from query
  type SubmissionType = (typeof submissions)[number];
  const [viewingSubmission, setViewingSubmission] =
    useState<SubmissionType | null>(null);
  const [scoreInput, setScoreInput] = useState<number>(0);

  // Scoring mutation
  const scoreSubmissionMutation =
    api.challengeRouter.scoreSubmission.useMutation({
      onSuccess: () => {
        toast.success("Score assigned successfully!");
        void utils.challengeRouter.getSubmissions.invalidate();
        setViewingSubmission(null);
        setScoreInput(0);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to assign score");
      },
    });

  const handleScoreSubmit = () => {
    if (!viewingSubmission) return;
    scoreSubmissionMutation.mutate({
      submissionId: viewingSubmission.id,
      score: scoreInput,
    });
  };

  // Filter submissions
  const filteredSubmissions = submissions.filter((sub) => {
    if (filterStatus === "pending") return sub.score === null;
    if (filterStatus === "verified") return sub.score !== null;
    return true;
  });

  const stats = {
    total: submissions.length,
    pending: submissions.filter((s) => s.score === null).length,
    verified: submissions.filter((s) => s.score !== null).length,
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-white">
            Challenge Submissions
          </h1>
          <p className="text-gray-400">Review and score aspirant solutions</p>
        </div>

        {/* Stats & Filters */}
        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-lg border border-gray-700 bg-gray-800 p-4">
            <p className="text-sm text-gray-400">Total</p>
            <p className="text-2xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="rounded-lg border border-yellow-700/50 bg-yellow-900/20 p-4">
            <p className="text-sm text-yellow-400">Pending Review</p>
            <p className="text-2xl font-bold text-yellow-300">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-lg border border-green-700/50 bg-green-900/20 p-4">
            <p className="text-sm text-green-400">Verified</p>
            <p className="text-2xl font-bold text-green-300">
              {stats.verified}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex gap-2 rounded-lg border border-gray-700 bg-gray-800 p-2">
          <button
            onClick={() => setFilterStatus("all")}
            className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${
              filterStatus === "all"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setFilterStatus("pending")}
            className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${
              filterStatus === "pending"
                ? "bg-yellow-600 text-white"
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            Pending ({stats.pending})
          </button>
          <button
            onClick={() => setFilterStatus("verified")}
            className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${
              filterStatus === "verified"
                ? "bg-green-600 text-white"
                : "text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            Verified ({stats.verified})
          </button>
        </div>

        {/* Submissions List - Compact Cards */}
        {filteredSubmissions.length === 0 ? (
          <div className="rounded-lg border border-gray-700 bg-gray-800 p-8 text-center">
            <AlertCircle className="mx-auto mb-3 h-12 w-12 text-gray-400" />
            <p className="text-gray-300">
              {filterStatus === "all" && "No submissions yet"}
              {filterStatus === "pending" && "No pending submissions"}
              {filterStatus === "verified" && "No verified submissions"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="flex items-center justify-between rounded-lg border border-gray-700 bg-gray-800 p-4 transition-all hover:border-blue-500/50"
              >
                {/* Left: Profile Info */}
                <div className="flex items-center gap-4">
                  {submission.submittedBy?.image ? (
                    <Image
                      src={submission.submittedBy.image}
                      alt={submission.submittedBy?.name ?? "Aspirant"}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-lg font-bold text-white">
                      {(submission.submittedBy?.name ?? "A")[0]!.toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-white">
                      {submission.submittedBy?.name ?? "Anonymous"}
                    </p>
                    <p className="text-sm text-gray-400">
                      {submission.submittedBy?.email ?? "No email"}
                    </p>
                  </div>
                </div>

                {/* Right: Status & Actions */}
                <div className="flex items-center gap-3">
                  {submission.score !== null ? (
                    <div className="flex items-center gap-2 rounded-lg border border-green-700 bg-green-900/30 px-4 py-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-semibold text-green-300">
                        {submission.score}%
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 rounded-lg border border-yellow-700 bg-yellow-900/30 px-4 py-2">
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      <span className="text-sm font-medium text-yellow-300">
                        Pending
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setViewingSubmission(submission);
                      setScoreInput(submission.score ?? 0);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-all hover:bg-blue-700"
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View/Score Modal */}
        {viewingSubmission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-purple-500/30 bg-gradient-to-br from-gray-900 via-[#1a0b2e] to-gray-900 p-6 shadow-2xl">
              {/* Modal Header */}
              <div className="mb-6 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {viewingSubmission.submittedBy?.image ? (
                    <Image
                      src={viewingSubmission.submittedBy.image}
                      alt={viewingSubmission.submittedBy?.name ?? "Aspirant"}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-xl font-bold text-white">
                      {(viewingSubmission.submittedBy?.name ??
                        "A")[0]!.toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {viewingSubmission.submittedBy?.name ?? "Anonymous"}
                    </h2>
                    <p className="text-sm text-gray-400">
                      {viewingSubmission.submittedBy?.email ?? "No email"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setViewingSubmission(null)}
                  className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Solution Content */}
              <div className="mb-6 rounded-lg border border-gray-700 bg-gray-800/50 p-6">
                <h3 className="mb-4 text-lg font-semibold text-purple-400">
                  Solution
                </h3>
                <div className="text-gray-300">
                  {viewingSubmission.solutionText ? (
                    <RenderEditorContent
                      content={viewingSubmission.solutionText}
                    />
                  ) : (
                    <p className="italic text-gray-400">
                      No solution text provided
                    </p>
                  )}
                </div>

                {viewingSubmission.solutionImageUrl && (
                  <div className="mt-4">
                    <h4 className="mb-2 text-sm font-semibold text-gray-400">
                      Evidence
                    </h4>
                    <Image
                      src={viewingSubmission.solutionImageUrl}
                      alt="Solution evidence"
                      width={800}
                      height={600}
                      className="w-full rounded-lg border border-gray-700 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Scoring Section */}
              {viewingSubmission.score === null ? (
                <div className="space-y-4 rounded-lg border border-blue-700/50 bg-blue-900/20 p-6">
                  <h3 className="text-lg font-semibold text-blue-400">
                    Assign Score
                  </h3>
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-300">
                        Score (0-100)
                      </label>
                      <span className="text-2xl font-bold text-blue-400">
                        {scoreInput}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={scoreInput}
                      onChange={(e) => setScoreInput(Number(e.target.value))}
                      className="h-3 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-blue-500"
                    />
                  </div>
                  <button
                    onClick={handleScoreSubmit}
                    disabled={scoreSubmissionMutation.isPending}
                    className="w-full rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:from-emerald-700 hover:to-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {scoreSubmissionMutation.isPending
                      ? "Assigning..."
                      : "Assign Score"}
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3 rounded-lg border border-green-700 bg-green-900/30 p-6">
                  <Award className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="text-sm text-green-400">Verified Score</p>
                    <p className="text-3xl font-bold text-green-300">
                      {viewingSubmission.score}%
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
