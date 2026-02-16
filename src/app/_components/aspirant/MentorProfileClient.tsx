"use client";

import { api } from "~/trpc/react";
import MentorProfilePage from "../mentor/MentorProfilePage";
import LoaderComponent from "../LoaderComponent";

interface MentorProfileClientProps {
    id: string;
}

const MentorProfileClient: React.FC<MentorProfileClientProps> = ({ id }) => {
    const { data, isLoading, error } = api.mentorsData.getProfileDetailsById.useQuery({ id });

    console.log("🔍 MentorProfileClient Debug:", {
        id: id,
        isLoading: isLoading,
        hasError: !!error,
        errorMessage: error?.message,
        errorData: error?.data,
        data: data
    });

    if (isLoading) {
        return <LoaderComponent />;
    }

    if (error) {
        console.error("❌ MENTOR PROFILE ERROR:", error);
        return (
            <div className="text-center text-red-500 p-8">
                <h2 className="text-xl font-bold mb-4">Error Loading Mentor Profile</h2>
                <p className="mb-2">Error: {error.message}</p>
                <p className="text-sm text-gray-400">Mentor ID: {id}</p>
                <button 
                    onClick={() => window.location.reload()}
                    className="mt-4 px-4 py-2 bg-purple-600 text-white rounded"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!data?.profileData) {
        return (
            <div className="text-center text-gray-500 p-8">
                <h2 className="text-xl font-bold mb-4">Mentor Profile Not Found</h2>
                <p>No mentor found with ID: {id}</p>
            </div>
        );
    }

    const { user, mainWork, createdAt, description, hashtags, followedByMe } = data.profileData;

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
            mentorId={id}        />
    );
};

export default MentorProfileClient;
