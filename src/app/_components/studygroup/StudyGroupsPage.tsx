import { useState } from "react";
import { Search, Plus, Users, BookOpen } from "lucide-react";
import { useSession } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import CreateStudyGroupForm from "./CreateStudyGroupForm";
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
  createdAt: Date | string;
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

const StudyGroupsPage: React.FC = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Get current user session
  const { data: session } = useSession();
  const userId = session?.user.id ?? "";

  // Fetch user role
  const { data: userRole } = api.profileData.getRole.useQuery({
    ownerId: undefined,
  });

  // Access tRPC utils for query invalidation
  const apiUtils = api.useUtils();

  // Join group mutation
  const { mutate: joinGroupMutation, isPending: isJoining } =
    api.studyGroupRouter.joinStudyGroup.useMutation({
      onSuccess: async () => {
        // Refetch both user groups and all groups to refresh UI with updated data
        await Promise.all([
          apiUtils.studyGroupRouter.getStudyGroupsByMe.refetch(),
          apiUtils.studyGroupRouter.getAllStudyGroups.refetch(),
          apiUtils.studyGroupRouter.getMemberStudyGrp.refetch(),
        ]);
      },
    });

  const handleJoinGroup = (groupId: string) => {
    joinGroupMutation({ studyGroupId: groupId });
  };

  // Fetch all study groups with search support
  const { data: allGroupsData, isLoading } =
    api.studyGroupRouter.getAllStudyGroups.useQuery({
      search: searchQuery,
      limit: 100,
    });

  const { data: mentorsData, isLoading: mentorsLoading } =
    api.mentorsData.getMentors.useQuery();

  // Fetch user's created groups for stats
  const { data: userGroups } = api.studyGroupRouter.getStudyGroupsByMe.useQuery(
    { ownerId: undefined },
  );

  // Calculate stats
  const stats = {
    totalGroups: userGroups?.length ?? 0,
  };

  // For mentors, show only their own groups; for aspirants, show all mentor groups
  const mentorOptions = (mentorsData ?? []) as MentorOption[];
  const mentorUserIds = new Set(mentorOptions.map((mentor) => mentor.userId));
  const allMentorGroups = (allGroupsData?.groups ?? []).filter((group) =>
    mentorUserIds.has(group.createdBy.id),
  );

  const filteredGroups =
    userRole?.role === "MENTOR"
      ? (userGroups ?? []).filter(
          (group) =>
            group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            group.description.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      : allMentorGroups.filter(
          (group) =>
            group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            group.description.toLowerCase().includes(searchQuery.toLowerCase()),
        );

  const canCreate = userRole?.role !== "ASPIRANT";

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-[#300171]/30 to-slate-900 p-4 sm:p-6 lg:p-8">
      <ToastContainer />

      {/* Header Section */}
      <div className="mx-auto mb-8 max-w-7xl">
        <div className="mb-6 text-center">
          <h1 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
            Study Groups
          </h1>
        </div>

        {/* Compact Stats and Search Section */}
        <div className="mb-4 rounded-xl border border-purple-500/20 bg-black/30 p-4 backdrop-blur-sm sm:p-6">
          <div className="flex flex-col items-center gap-4 lg:flex-row">
            {/* Compact Stats */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
              <div className="min-w-[110px] rounded-lg border border-purple-500/30 bg-black/40 p-3 transition-all duration-300 hover:scale-105 hover:border-purple-500/50">
                <div className="flex items-center gap-2">
                  <div className="rounded-md bg-purple-500/20 p-1.5">
                    <Users className="h-4 w-4 text-purple-400" />
                  </div>
                  <div>
                    {/* <div className="text-lg font-bold text-purple-400">{stats.totalGroups} Created</div> */}
                    <span className="text-lg text-purple-400">
                      {stats.totalGroups}
                    </span>{" "}
                    <span className="text-purple-300">Created</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Search and Create Button */}
            <div className="flex w-full flex-1 flex-col gap-3 sm:flex-row lg:w-auto">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                <input
                  type="text"
                  placeholder="Search study groups..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-purple-500/30 bg-black/50 py-3 pl-10 pr-4 text-white placeholder-gray-500 transition-colors duration-300 focus:border-purple-500 focus:outline-none"
                />
              </div>

              {/* Create Button */}
              {canCreate && (
                <button
                  onClick={() => setIsCreating(true)}
                  className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:from-purple-700 hover:to-pink-700 hover:shadow-lg hover:shadow-purple-500/25"
                >
                  <Plus className="h-5 w-5" />
                  <span className="hidden sm:inline">Create Study Group</span>
                  <span className="sm:hidden">Create</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl">
        {isLoading || mentorsLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[...Array<undefined>(6)].map((_, i) => (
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
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredGroups.map((group: StudyGroup) => (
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
                  <div className="mb-4 grid grid-cols-2 gap-4"></div>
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
                    {!group.isMember ? (
                      userRole?.role === "MENTOR" &&
                      group.createdBy.id === userId ? (
                        <span className="rounded-lg border border-blue-500/30 bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-400">
                          Created
                        </span>
                      ) : (
                        <button
                          onClick={() => handleJoinGroup(group.id)}
                          disabled={isJoining}
                          className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:from-purple-700 hover:to-pink-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isJoining ? "Joining..." : "Join"}
                        </button>
                      )
                    ) : (
                      <span className="rounded-lg border border-green-500/30 bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400">
                        Joined 
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-purple-500/20">
              <BookOpen className="h-12 w-12 text-purple-400" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-white">
              {searchQuery ? "No groups found" : "No Study Groups Yet"}
            </h3>
            <p className="mb-6 text-gray-400">
              {searchQuery
                ? `No study groups match your search for "${searchQuery}". Try different keywords.`
                : userRole?.role === "MENTOR"
                  ? "Create a study group to get started"
                  : "Create or join study groups to collaborate and learn together"}
            </p>
            {!searchQuery && canCreate && (
              <button
                onClick={() => setIsCreating(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105"
              >
                <Plus className="h-5 w-5" />
                Create Study Group
              </button>
            )}
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      {isCreating && canCreate && (
        <CreateStudyGroupForm onClose={() => setIsCreating(false)} />
      )}
    </div>
  );
};

export default StudyGroupsPage;
