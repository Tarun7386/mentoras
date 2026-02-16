import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { addDays, isYesterday, isToday } from 'date-fns';

export const streakRouter = createTRPCRouter({
    // updateTaskStreak: protectedProcedure.mutation(async ({ ctx }) => {
    //     try {
    //         const aspirant = await ctx.db.aspirant.findFirst({
    //             where: {
    //                 userId: ctx.session.user.id,
    //             },
    //         });

    //         if (!aspirant) {
    //             throw new Error('Aspirant not found');
    //         }

    //         const currentDate = new Date();
    //         const lastStreakDate = aspirant.lastStreakDate;

    //         // If there is no last streak date or it's more than a day ago, reset the streak
    //         if (!lastStreakDate || addDays(lastStreakDate, 1) < currentDate) {
    //             // If the streak was missed for more than 1 day, reset it
    //             await ctx.db.aspirant.update({
    //                 where: {
    //                     id: aspirant.id
    //                 },
    //                 data: {
    //                     streak: 0,
    //                     lastStreakDate: currentDate, // Set the current date as the new streak date
    //                 },
    //             });
    //         } else if (isYesterday(lastStreakDate)) {
    //             // If the last streak date was yesterday, increment the streak by 2
    //             const newStreak = aspirant.streak + 2;
    //             const maxStreak = newStreak > aspirant.maxStreak ? newStreak : aspirant.maxStreak;
    //             await ctx.db.aspirant.update({
    //                 where: {
    //                     id: aspirant.id, // Use aspirant.id
    //                 },
    //                 data: {
    //                     streak: newStreak, 
    //                     maxStreak: maxStreak,
    //                     lastStreakDate: currentDate, // Update the streak date
    //                 },
    //             });
    //         } else if (isToday(lastStreakDate)) {
    //             // If the last streak date was today, increment the streak
    //             const newStreak = aspirant.streak + 1;

    //             // Update max streak if the current streak is higher
    //             const maxStreak = newStreak > aspirant.maxStreak ? newStreak : aspirant.maxStreak;

    //             await ctx.db.aspirant.update({
    //                 where: {
    //                     id: aspirant.id, // Use aspirant.id
    //                 },
    //                 data: {
    //                     streak: newStreak, // Increment the streak count by 1
    //                     maxStreak: maxStreak, // Update max streak if necessary
    //                     lastStreakDate: currentDate, // Update the streak date to today
    //                 },
    //             });
    //         }
    //     } catch (error) {
    //         throw new Error(`An error occurred while updating streak: ${String(error) }`);
    //     }
    // }),

    // getStreak: protectedProcedure.query(async ({ ctx }) => {
    //     try {
    //         const aspirant = await ctx.db.aspirant.findFirst({
    //             where: {
    //                 userId: ctx.session.user.id,
    //             },
    //         });

    //         if (!aspirant) {
    //         return {
    //             streak: 0,
    //             maxStreak: 0,
    //             isAspirant: false
    //         };
    //     }

    //         return {
    //             streak: aspirant.streak,
    //             maxStreak: aspirant.maxStreak,
    //             isAspirant: true
    //         };
    //     } catch (error) {
    //         console.error("Error fetching streak:", error);
    //     return {
    //         streak: 0,
    //         maxStreak: 0,
    //         isAspirant: false
    //     }
    // }),
    updateTaskStreak: protectedProcedure.mutation(async ({ ctx }) => {
    try {
        const aspirant = await ctx.db.aspirant.findFirst({
            where: {
                userId: ctx.session.user.id,
            },
        });

        // If no aspirant found, return early without error
        if (!aspirant) {
            return {
                message: "Streak not updated - user is not an aspirant",
                streak: 0,
                maxStreak: 0
            };
        }

        const currentDate = new Date();
        const lastStreakDate = aspirant.lastStreakDate;

        // If there is no last streak date or it's more than a day ago, reset the streak
        if (!lastStreakDate || addDays(lastStreakDate, 1) < currentDate) {
            // If the streak was missed for more than 1 day, reset it
            const updatedAspirant = await ctx.db.aspirant.update({
                where: {
                    id: aspirant.id
                },
                data: {
                    streak: 2, // Start with 2 for completing a task
                    lastStreakDate: currentDate,
                },
            });
            
            return {
                message: "Streak reset and updated",
                streak: updatedAspirant.streak,
                maxStreak: updatedAspirant.maxStreak
            };
        } else if (isYesterday(lastStreakDate)) {
            // If the last streak date was yesterday, increment the streak by 2
            const newStreak = aspirant.streak + 2;
            const maxStreak = newStreak > aspirant.maxStreak ? newStreak : aspirant.maxStreak;
            
            const updatedAspirant = await ctx.db.aspirant.update({
                where: {
                    id: aspirant.id,
                },
                data: {
                    streak: newStreak, 
                    maxStreak: maxStreak,
                    lastStreakDate: currentDate,
                },
            });
            
            return {
                message: "Streak updated successfully",
                streak: updatedAspirant.streak,
                maxStreak: updatedAspirant.maxStreak
            };
        } else if (isToday(lastStreakDate)) {
            // If the last streak date was today, increment the streak
            const newStreak = aspirant.streak + 1;
            console.log("Incrementing streak for today:", newStreak);
            const maxStreak = newStreak > aspirant.maxStreak ? newStreak : aspirant.maxStreak;
            console.log("Max streak after increment:", maxStreak);
            const updatedAspirant = await ctx.db.aspirant.update({
                where: {
                    id: aspirant.id,
                },
                data: {
                    streak: newStreak,
                    maxStreak: maxStreak,
                    lastStreakDate: currentDate,
                },
            });
            
            return {
                message: "Streak updated successfully",
                streak: updatedAspirant.streak,
                maxStreak: updatedAspirant.maxStreak
            };
        }
        
        return {
            message: "No streak update needed",
            streak: aspirant.streak,
            maxStreak: aspirant.maxStreak
        };
    } catch (error) {
        console.error("Error updating streak:", error);
        return {
            message: "Error updating streak",
            streak: 0,
            maxStreak: 0
        };
    }
}),
    getStreak: protectedProcedure.query(async ({ ctx }) => {
    try {
      const aspirant = await ctx.db.aspirant.findFirst({
        where: {
          userId: ctx.session.user.id,
        },
      });

      // If no aspirant found, return default values instead of throwing error
      if (!aspirant) {
        return {
          streak: 0,
          maxStreak: 0,
          isAspirant: false,
        };
      }

      return {
        streak: aspirant.streak,
        maxStreak: aspirant.maxStreak,
        isAspirant: true,
      };
    } catch (error) {
      console.error("Error fetching streak:", error);
      return {
        streak: 0,
        maxStreak: 0,
        isAspirant: false,
      };
    }
  }),
    topStreak: publicProcedure.query(async ({ ctx }) => {
        try {
            const topAspirants = await ctx.db.aspirant.findMany({
                orderBy: {
                    streak: 'desc',
                },
                take: 10,
                select: {
                    user: {
                        select: {
                            name: true,
                        },
                    },
                    streak: true,
                },
            });

            return topAspirants;
        } catch (error) {
            throw new Error(`An error occurred while fetching top streaks: ${String(error)}`);
        }
    }),

});
