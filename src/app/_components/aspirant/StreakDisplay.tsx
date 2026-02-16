import { Loader } from "lucide-react";
import { api } from "~/trpc/react";

function StreakDisplay() {

    const {data,isLoading} = api.streakRouter.getStreak.useQuery();
     if (!isLoading && data && !data.isAspirant) {
        return null;
    }
    return ( 
        <span className="text-sm font-medium sm:text-base">
            {isLoading ? <Loader/> : `Streak: ${data?.streak ?? 0}`}
        </span>
     );
}

export default StreakDisplay;