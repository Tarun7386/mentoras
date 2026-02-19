"use client";

import { useState } from "react";
import Image from "next/image";
import { Users, BookOpen } from "lucide-react";
import { useSession } from "next-auth/react";
import { api } from "~/trpc/react";

interface StudyGroup {
  id: string;
  title: string;
  description: string;
  memberCount: number;
  createdBy: {
    name: string;
    id: string;
  };
  isMember: boolean;
}

interface MentorOption {
  id: string;
  userId: string;
  user: {
    name: string | null;
    image?: string | null;
  };
}

// Component to display joined groups
const JoinedGroupsSection = () => {
  const { data: joinedGroups, isLoading } =
    api.studyGroupRouter.getMemberStudyGrp.useQuery();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm"
          >
            <div className="mb-4 h-6 rounded bg-purple-500/20"></div>
            <div className="mb-2 h-4 rounded bg-purple-500/10"></div>
            <div className="mb-4 h-4 w-3/4 rounded bg-purple-500/10"></div>
            <div className="h-8 rounded bg-purple-500/20"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!joinedGroups || joinedGroups.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
          <BookOpen className="h-12 w-12 text-purple-400" />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-white">
          No Joined Groups Yet
        </h3>
        <p className="text-gray-400">
          Join study groups to start collaborating with mentors and other
          learners!
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {joinedGroups.map((group: StudyGroup) => (
          <div
            key={group.id}
            className="group relative rounded-xl border border-purple-500/20 bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10"
          >
            <div className="mb-4 flex items-start justify-between">
              <h3 className="line-clamp-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-semibold text-transparent">
                {group.title}
              </h3>
            </div>
            <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300">
              {group.description}
            </p>
            <div className="flex items-center justify-between border-t border-purple-500/20 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-semibold text-white">
                  {group.createdBy.name?.charAt(0).toUpperCase()}
                </div>
                <div className="text-xs">
                  <div className="text-gray-500">
                    Mentor: {group.createdBy.name || "Unknown Creator"}
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Users className="h-3 w-3" />
                    <span>{group.memberCount || 0} members</span>
                  </div>
                </div>
              </div>
              <span className="rounded-lg border border-green-500/30 bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400">
                Joined 
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

function NavStudyGroup({
  tabSelected,
}: {
  tabSelected: "Joined Groups" | "Discover Groups";
}) {
  const [selectedTab, setSelectedTab] = useState(tabSelected);
  const [selectedMentorId, setSelectedMentorId] = useState<string | null>(null);
  const [mentorSearchQuery, setMentorSearchQuery] = useState<string>("");
  const [joiningGroupId, setJoiningGroupId] = useState<string | null>(null);

  // Get user session
  const { data: session } = useSession();
  const userId = session?.user.id ?? "";

  // Check user role
  const { isLoading: roleLoading } = api.profileData.getRole.useQuery(
    { ownerId: undefined },
    {
      enabled: !!userId,
    },
  );

  // Fetch mentors and study groups
  const { data: mentorsData, isLoading: mentorsLoading } =
    api.mentorsData.getMentors.useQuery();
  const { data: allGroups, isLoading: groupsLoading } =
    api.studyGroupRouter.getAllStudyGroups.useQuery({
      search: "",
      limit: 100,
    });

  // Access tRPC utils for query invalidation
  const apiUtils = api.useUtils();

  // Join group mutation
  const { mutate: joinGroupMutation, isPending: isJoining } =
    api.studyGroupRouter.joinStudyGroup.useMutation({
      onSuccess: async () => {
        // Refetch both joined and all groups to refresh UI with updated data
        await Promise.all([
          apiUtils.studyGroupRouter.getMemberStudyGrp.refetch(),
          apiUtils.studyGroupRouter.getAllStudyGroups.refetch(),
        ]);
        // Switch to Joined Groups tab
        setSelectedTab("Joined Groups");
      },
    });

  // Wrapper function to match GroupCard's expected signature
  const joinGroup = (groupId: string) => {
    setJoiningGroupId(groupId);
    joinGroupMutation(
      { studyGroupId: groupId },
      {
        onSuccess: () => {
          setJoiningGroupId(null);
        },
        onError: () => {
          setJoiningGroupId(null);
        },
      },
    );
  };

  // Show loading while checking role
  if (roleLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900">
        <div className="text-center">
          <div className="mb-4 inline-block animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-600 p-8"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Process data
  const mentorOptions = (mentorsData ?? []) as MentorOption[];
  const mentorUserIds = new Set(mentorOptions.map((mentor) => mentor.userId));

  // Filter mentors based on search query
  const filteredMentorOptions = mentorOptions.filter(
    (mentor) =>
      mentor.user.name
        ?.toLowerCase()
        .includes(mentorSearchQuery.toLowerCase()) ?? false,
  );

  // Only show groups from mentors that user hasn't joined yet (for discovery)
  const mentorGroups = (allGroups?.groups ?? []).filter(
    (group) => mentorUserIds.has(group.createdBy.id) && !group.isMember,
  );

  const mentorGroupCounts = mentorGroups.reduce<Record<string, number>>(
    (acc, group) => {
      const mentorId = group.createdBy.id;
      acc[mentorId] = (acc[mentorId] ?? 0) + 1;
      return acc;
    },
    {},
  );

  const filteredGroups = selectedMentorId
    ? mentorGroups.filter((group) => group.createdBy.id === selectedMentorId)
    : mentorGroups;

  const getButtonClasses = (tabName: string) => `
        flex items-center justify-center gap-2 px-6 py-3 rounded-xl
        border border-purple-500/20 transition-all duration-300
        whitespace-nowrap w-[200px]
        ${
          selectedTab === tabName
            ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30"
            : "bg-black/30 text-gray-300 hover:border-purple-500/40 hover:bg-black/40"
        }
    `;

  const GroupCard = ({
    group,
    onJoin,
    joiningGroupId: currentJoiningGroupId,
  }: {
    group: StudyGroup;
    onJoin?: (id: string) => void;
    joiningGroupId?: string | null;
  }) => {
    const isJoinedByUser = group.isMember;
    const isCurrentlyJoining = currentJoiningGroupId === group.id;
    return (
      <div className="group relative rounded-xl border border-purple-500/20 bg-gradient-to-br from-gray-900/50 via-[#1a0b2e]/30 to-gray-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/10">
        <div className="mb-4 flex items-start justify-between">
          <h3 className="line-clamp-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-xl font-semibold text-transparent">
            {group.title}
          </h3>
        </div>
        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300">
          {group.description}
        </p>
        <div className="flex items-center justify-between border-t border-purple-500/20 pt-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-semibold text-white">
              {group.createdBy.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-xs">
              <div className="text-gray-500">
                Mentor: {group.createdBy.name || "Unknown Creator"}
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Users className="h-3 w-3" />
                <span>{group.memberCount || 0} members</span>
              </div>
            </div>
          </div>
          {!isJoinedByUser ? (
            <button
              onClick={() => onJoin?.(group.id)}
              disabled={isCurrentlyJoining}
              className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:from-purple-700 hover:to-pink-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCurrentlyJoining ? "Joining..." : "Join"}
            </button>
          ) : (
            <span className="rounded-lg border border-green-500/30 bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400">
              Joined 
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="mb-6 text-center">
            <h1 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
              Study Groups
            </h1>
          </div>
        </div>

        {/* Centered container for buttons */}
        <div className="mb-8 flex w-full justify-center">
          <div className="rounded-xl border border-purple-500/20 bg-black/30 p-4 backdrop-blur-sm">
            <div className="flex flex-row gap-4">
              <button
                onClick={() => setSelectedTab("Discover Groups")}
                className={getButtonClasses("Discover Groups")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span className="font-medium">Discover Groups</span>
              </button>

              <button
                onClick={() => setSelectedTab("Joined Groups")}
                className={getButtonClasses("Joined Groups")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                <span className="font-medium">Joined Groups</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content section based on selected tab */}
        <div>
          {selectedTab === "Discover Groups" && (
            <div>
              <div>
                {/* Mentor Filter Chips */}
                <div className="mb-8 rounded-xl border border-purple-500/20 bg-black/30 p-3 backdrop-blur-sm sm:p-4">
                  {/* Search Input */}
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Search mentors..."
                      value={mentorSearchQuery}
                      onChange={(e) => setMentorSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-purple-500/30 bg-black/40 px-4 py-2 text-sm text-white placeholder-gray-500 transition-all duration-300 focus:border-purple-500/60 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMentorId(null)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                        selectedMentorId === null
                          ? "bg-purple-600 text-white"
                          : "border border-purple-500/30 bg-black/40 text-purple-200 hover:border-purple-500/60"
                      }`}
                    >
                      <span>All mentors</span>
                      <span className="rounded-full bg-black/40 px-2 py-0.5 text-xs text-purple-200">
                        {mentorGroups.length}
                      </span>
                    </button>
                    {selectedMentorId && (
                      <button
                        type="button"
                        onClick={() => setSelectedMentorId(null)}
                        className="rounded-full border border-purple-500/30 bg-black/40 px-4 py-2 text-sm text-purple-200 transition-all duration-300 hover:border-purple-500/60"
                      >
                        Clear filter
                      </button>
                    )}
                    {filteredMentorOptions.length > 0 ? (
                      filteredMentorOptions.map((mentor) => (
                        <button
                          key={mentor.id}
                          type="button"
                          onClick={() => setSelectedMentorId(mentor.userId)}
                          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                            selectedMentorId === mentor.userId
                              ? "bg-purple-600 text-white"
                              : "border border-purple-500/30 bg-black/40 text-purple-200 hover:border-purple-500/60"
                          }`}
                        >
                          {mentor.user.image ? (
                            <Image
                              src={mentor.user.image}
                              alt={mentor.user.name ?? "Mentor"}
                              width={20}
                              height={20}
                              className="h-5 w-5 rounded-full object-cover"
                            />
                          ) : (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-500/30 text-[10px] text-white">
                              {(mentor.user.name ?? "M")
                                .charAt(0)
                                .toUpperCase()}
                            </span>
                          )}
                          <span>{mentor.user.name ?? "Mentor"}</span>
                          <span className="rounded-full bg-black/40 px-2 py-0.5 text-xs text-purple-200">
                            {mentorGroupCounts[mentor.userId] ?? 0}
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="w-full py-2 text-center text-sm text-gray-400">
                        No mentors found matching &apos;{mentorSearchQuery}
                        &apos;
                      </div>
                    )}
                  </div>
                </div>

                {/* Discover Groups Grid */}
                <div className="mb-8">
                  {groupsLoading || mentorsLoading ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div
                          key={i}
                          className="animate-pulse rounded-xl border border-purple-500/20 bg-black/30 p-6 backdrop-blur-sm"
                        >
                          <div className="mb-4 h-6 rounded bg-purple-500/20"></div>
                          <div className="mb-2 h-4 rounded bg-purple-500/10"></div>
                          <div className="mb-4 h-4 w-3/4 rounded bg-purple-500/10"></div>
                          <div className="h-8 rounded bg-purple-500/20"></div>
                        </div>
                      ))}
                    </div>
                  ) : filteredGroups.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                      {filteredGroups.map((group: StudyGroup) => (
                        <GroupCard
                          key={group.id}
                          group={group}
                          onJoin={joinGroup}
                          joiningGroupId={joiningGroupId}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center">
                      <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
                        <BookOpen className="h-12 w-12 text-purple-400" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-white">
                        {selectedMentorId
                          ? "No available groups from this mentor"
                          : "No Groups Available to Join"}
                      </h3>
                      <p className="text-gray-400">
                        {selectedMentorId
                          ? "You may have already joined all their groups or they haven't created any yet"
                          : "You've joined all available groups! Check the Joined Groups tab to see them."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {selectedTab === "Joined Groups" && <JoinedGroupsSection />}
        </div>
      </div>
    </div>
  );
}

export default NavStudyGroup;
