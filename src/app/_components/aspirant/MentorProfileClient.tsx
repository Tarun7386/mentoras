"use client";

import { api } from "~/trpc/react";
import MentorProfilePage from "../mentor/MentorProfilePage";
import LoaderComponent from "../LoaderComponent";

interface MentorProfileClientProps {
  id: string;
}

const MentorProfileClient: React.FC<MentorProfileClientProps> = ({ id }) => {
  const { data, isLoading, error } =
    api.mentorsData.getProfileDetailsById.useQuery({ id });

  console.log("🔍 MentorProfileClient Debug:", {
    id: id,
    isLoading: isLoading,
    hasError: !!error,
    errorMessage: error?.message,
    errorData: error?.data,
    data: data,
  });

  if (isLoading) {
    return <LoaderComponent />;
  }

  if (error) {
    console.error("❌ MENTOR PROFILE ERROR:", error);
    return (
      <div className="p-8 text-center text-red-500">
        <h2 className="mb-4 text-xl font-bold">Error Loading Mentor Profile</h2>
        <p className="mb-2">Error: {error.message}</p>
        <p className="text-sm text-gray-400">Mentor ID: {id}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded bg-purple-600 px-4 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!data?.profileData) {
    return (
      <div className="p-8 text-center text-gray-500">
        <h2 className="mb-4 text-xl font-bold">Mentor Profile Not Found</h2>
        <p>No mentor found with ID: {id}</p>
      </div>
    );
  }

  const {
    user,
    mainWork,
    createdAt,
    description,
    hashtags,
    followedByMe,
    followerCount,
    postCount,
  } = data.profileData;

  return (
    <MentorProfilePage
      id={user.id}
      profilePic={user.image ?? "/images/default-profile.png"}
      name={user.name}
      mainWork={mainWork}
      createdAt={new Date(createdAt).toLocaleDateString()}
      description={description}
      hashtags={hashtags}
      followedByMe={followedByMe}
      mentorId={id}
      followerCount={followerCount}
      postCount={postCount}
    />
  );
};

export default MentorProfileClient;
