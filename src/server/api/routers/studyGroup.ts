// import { z } from "zod";

// import {
//   createTRPCRouter,
//   protectedProcedure,
//   publicProcedure,
// } from "~/server/api/trpc";


// export const studyGroupRouter = createTRPCRouter({
//     createStudyGroup: protectedProcedure
//         .input(
//             z.object({
//                 title: z.string(),
//                 description: z.string(),
//             })
//         )
//         .mutation(async ({ ctx, input }) => {
//             try {
//                 // Create a new study group
//                 const newStudyGroup = await ctx.db.studyGroup.create({
//                     data: {
//                         title: input.title,
//                         description: input.description,
//                         createdBy: {
//                             connect: {
//                                 id: ctx.session.user.id,
//                             },
//                         },
//                     },
//                 });

//                 return {
//                     message: "Study group created successfully!",
//                     studyGroup: newStudyGroup,
//                 };
//             } catch (error) {
//                 console.error("Error creating study group:", error);
//                 throw new Error("Failed to create study group. Please try again later.");
//             }
//         }),

//     getStudyGroupsByMe: protectedProcedure
//         .input(z.object({
//             ownerId: z.string().optional(),
//         }))
//         .query(async ({ ctx, input: { ownerId } }) => {
//             try {
//                 // Get all study groups created by the given owner (or the logged-in user if no ownerId is provided)
//                 const studyGroups = await ctx.db.studyGroup.findMany({
//                     where: {
//                         createdById: ownerId ?? ctx.session.user.id,
//                     },
//                     include: {
//                         createdBy: {
//                             select: { name: true },
//                         },
//                         members: {
//                             select: { userId: true }, // Fetch user IDs to check membership
//                         },
//                     },
//                 });

//                 // Add `isMember` field as a boolean, but remove `members`
//                 const enrichedStudyGroups = studyGroups.map(({ members, ...group }) => ({
//                     ...group,
//                     isMember: Boolean(members.some(member => member.userId === ctx.session.user.id)),
//                 }));

//                 return enrichedStudyGroups;
//             } catch (error) {
//                 console.error("Error fetching study groups:", error);
//                 throw new Error("Failed to fetch study groups. Please try again later.");
//             }
//         }),
//     joinStudyGroup: protectedProcedure
//         .input(
//             z.object({
//                 studyGroupId: z.string(),
//             })
//         )
//         .mutation(async ({ ctx, input }) => {
//             try {
//                 // Check if user is already a member of the study group
//                 const isMember = await ctx.db.studyGroupMember.findFirst({
//                     where: {
//                         userId: ctx.session.user.id,
//                         studyGroupId: input.studyGroupId,
//                     },
//                 });

//                 if (isMember) {
//                     throw new Error("You are already a member of this study group.");
//                 }

//                 // Add user to the study group
//                 await ctx.db.studyGroupMember.create({
//                     data: {
//                         role: "member", // or any appropriate role
//                         user: {
//                             connect: {
//                                 id: ctx.session.user.id,
//                             },
//                         },
//                         studyGroup: {
//                             connect: {
//                                 id: input.studyGroupId,
//                             },
//                         },
//                     },
//                 });

//                 return {
//                     message: "You have successfully joined the study group!",
//                 };
//             } catch (error) {
//                 console.error("Error joining study group:", error);
//                 throw new Error("Failed to join study group. Please try again later.");
//             }
//         }),
//     getMemberStudyGrp: protectedProcedure
//     .query(async ({ctx})=>{
//         const studyGrp = await ctx.db.studyGroup.findMany({
//             where:{
//                 members:{
//                     some :{ userId : ctx.session.user.id}
//                 }
//             },
//             include: {
//                 createdBy: {
//                     select: { name: true },
//                 },
//             },

//         })
//         return studyGrp
//     }),
// countOfmembers: publicProcedure
//     .input(z.object({
//         groupId: z.string()
//     }))
//     .query(async ({ ctx }) => {
//         const groupStatus = await ctx.db.studyGroup.findMany({
//             select: {
//                 _count: {
//                     select: {
//                         members: true  // Get the count of members in the group
//                     }
//                 },
//                 members: {
//                     where: {
//                         userId: ctx.session?.user.id
//                     },
//                     select: { id: true }  // Select member IDs to check if the user is part of the group
//                 }
//             }
//         });

//         // Check if the user is a member of any group
//         const isMember = groupStatus.length > 0 && (groupStatus[0]?.members?.length ?? 0) > 0;

//         // Get the count of members in the first group (or 0 if no groups found)
//         const membersCount = groupStatus.length > 0 ? groupStatus[0]?._count.members : 0;

//         // Return both the `isMember` status and the `membersCount`
//         return {
//             isMember,   // boolean indicating if the user is a member
//             membersCount  // count of members in the group
//         };
//     }
//     )
// });


import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";


export const studyGroupRouter = createTRPCRouter({
    createStudyGroup: protectedProcedure
        .input(
            z.object({
                title: z.string().min(3, "Title must be at least 3 characters").max(50, "Title must be less than 50 characters"),
                description: z.string().min(10, "Description must be at least 10 characters").max(500, "Description must be less than 500 characters"),
            })
        )
        .mutation(async ({ ctx, input }) => {
            try {
                // Create a new study group
                const newStudyGroup = await ctx.db.studyGroup.create({
                    data: {
                        title: input.title.trim(),
                        description: input.description.trim(),
                        createdBy: {
                            connect: {
                                id: ctx.session.user.id,
                            },
                        },
                    },
                    include: {
                        createdBy: {
                            select: { name: true },
                        },
                    },
                });

                return {
                    message: "Study group created successfully!",
                    studyGroup: newStudyGroup,
                };
            } catch (error) {
                console.error("Error creating study group:", error);
                throw new Error("Failed to create study group. Please try again later.");
            }
        }),

    getStudyGroupsByMe: protectedProcedure
        .input(z.object({
            ownerId: z.string().optional(),
        }))
        .query(async ({ ctx, input: { ownerId } }) => {
            try {
                // Get all study groups created by the given owner (or the logged-in user if no ownerId is provided)
                const studyGroups = await ctx.db.studyGroup.findMany({
                    where: {
                        createdById: ownerId ?? ctx.session.user.id,
                    },
                    include: {
                        createdBy: {
                            select: { 
                                name: true,
                                id: true 
                            },
                        },
                        members: {
                            select: { userId: true }, // Fetch user IDs to check membership
                        },
                        _count: {
                            select: {
                                members: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                });

                // Add `isMember` field and member count, but remove `members`
                const enrichedStudyGroups = studyGroups.map(({ members, _count, ...group }) => ({
                    ...group,
                    isMember: Boolean(members.some(member => member.userId === ctx.session.user.id)),
                    memberCount: _count.members,
                    isActive: true, // You can add logic here to determine if a group is active
                }));

                return enrichedStudyGroups;
            } catch (error) {
                console.error("Error fetching study groups:", error);
                throw new Error("Failed to fetch study groups. Please try again later.");
            }
        }),

    getAllStudyGroups: publicProcedure
        .input(z.object({
            limit: z.number().min(1).max(100).default(20),
            cursor: z.string().optional(),
            search: z.string().optional(),
        }))
        .query(async ({ ctx, input }) => {
            try {
                const { limit, cursor, search } = input;
                
                const whereClause: {
                    OR?: Array<{
                        title?: { contains: string; mode: 'insensitive' };
                        description?: { contains: string; mode: 'insensitive' };
                    }>;
                } = {};
                
                if (search) {
                    whereClause.OR = [
                        { title: { contains: search, mode: 'insensitive' } },
                        { description: { contains: search, mode: 'insensitive' } },
                    ];
                }

                const studyGroups = await ctx.db.studyGroup.findMany({
                    where: whereClause,
                    include: {
                        createdBy: {
                            select: { 
                                name: true,
                                id: true 
                            },
                        },
                        members: {
                            where: ctx.session?.user?.id ? { userId: ctx.session.user.id } : undefined,
                            select: { userId: true },
                        },
                        _count: {
                            select: {
                                members: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                    take: limit + 1,
                    cursor: cursor ? { id: cursor } : undefined,
                });

                let nextCursor: typeof cursor | undefined = undefined;
                if (studyGroups.length > limit) {
                    const nextItem = studyGroups.pop();
                    nextCursor = nextItem?.id;
                }

                const enrichedStudyGroups = studyGroups.map(({ members, _count, ...group }) => ({
                    ...group,
                    isMember: Boolean(members.length > 0),
                    memberCount: _count.members,
                    isActive: true,
                }));

                return {
                    groups: enrichedStudyGroups,
                    nextCursor,
                };
            } catch (error) {
                console.error("Error fetching all study groups:", error);
                throw new Error("Failed to fetch study groups. Please try again later.");
            }
        }),

    joinStudyGroup: protectedProcedure
        .input(
            z.object({
                studyGroupId: z.string(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            try {
                // Check if user is already a member of the study group
                const isMember = await ctx.db.studyGroupMember.findFirst({
                    where: {
                        userId: ctx.session.user.id,
                        studyGroupId: input.studyGroupId,
                    },
                });

                if (isMember) {
                    throw new Error("You are already a member of this study group.");
                }

                // Check if the study group exists
                const studyGroup = await ctx.db.studyGroup.findUnique({
                    where: { id: input.studyGroupId },
                    select: { id: true, title: true },
                });

                if (!studyGroup) {
                    throw new Error("Study group not found.");
                }

                // Add user to the study group
                await ctx.db.studyGroupMember.create({
                    data: {
                        role: "member",
                        user: {
                            connect: {
                                id: ctx.session.user.id,
                            },
                        },
                        studyGroup: {
                            connect: {
                                id: input.studyGroupId,
                            },
                        },
                    },
                });

                return {
                    message: `You have successfully joined "${studyGroup.title}"!`,
                    groupTitle: studyGroup.title,
                };
            } catch (error) {
                console.error("Error joining study group:", error);
                if (error instanceof Error) {
                    throw new Error(error.message);
                }
                throw new Error("Failed to join study group. Please try again later.");
            }
        }),

    leaveStudyGroup: protectedProcedure
        .input(
            z.object({
                studyGroupId: z.string(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            try {
                // Check if user is a member of the study group
                const membership = await ctx.db.studyGroupMember.findFirst({
                    where: {
                        userId: ctx.session.user.id,
                        studyGroupId: input.studyGroupId,
                    },
                });

                if (!membership) {
                    throw new Error("You are not a member of this study group.");
                }

                // Remove user from the study group
                await ctx.db.studyGroupMember.delete({
                    where: {
                        id: membership.id,
                    },
                });

                return {
                    message: "You have successfully left the study group.",
                };
            } catch (error) {
                console.error("Error leaving study group:", error);
                if (error instanceof Error) {
                    throw new Error(error.message);
                }
                throw new Error("Failed to leave study group. Please try again later.");
            }
        }),

    getMemberStudyGrp: protectedProcedure
        .query(async ({ ctx }) => {
            try {
                const studyGroups = await ctx.db.studyGroup.findMany({
                    where: {
                        members: {
                            some: { userId: ctx.session.user.id }
                        }
                    },
                    include: {
                        createdBy: {
                            select: { 
                                name: true,
                                id: true 
                            },
                        },
                        _count: {
                            select: {
                                members: true,
                            },
                        },
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                });

                const enrichedStudyGroups = studyGroups.map(({ _count, ...group }) => ({
                    ...group,
                    memberCount: _count.members,
                    isMember: true, // Always true since we're filtering by membership
                }));

                return enrichedStudyGroups;
            } catch (error) {
                console.error("Error fetching member study groups:", error);
                throw new Error("Failed to fetch your study groups. Please try again later.");
            }
        }),

    countOfmembers: publicProcedure
        .input(z.object({
            groupId: z.string()
        }))
        .query(async ({ ctx, input }) => {
            try {
                const groupData = await ctx.db.studyGroup.findUnique({
                    where: { id: input.groupId },
                    select: {
                        _count: {
                            select: {
                                members: true
                            }
                        },
                        members: ctx.session?.user?.id ? {
                            where: {
                                userId: ctx.session.user.id
                            },
                            select: { id: true }
                        } : false,
                    }
                });

                if (!groupData) {
                    throw new Error("Study group not found.");
                }

                const isMember = ctx.session?.user?.id ? (groupData.members && groupData.members.length > 0) : false;
                const membersCount = groupData._count.members;

                return {
                    isMember,
                    membersCount
                };
            } catch (error) {
                console.error("Error fetching group member count:", error);
                throw new Error("Failed to fetch group information. Please try again later.");
            }
        }),

    getStudyGroupById: publicProcedure
        .input(z.object({
            groupId: z.string(),
        }))
        .query(async ({ ctx, input }) => {
            try {
                const studyGroup = await ctx.db.studyGroup.findUnique({
                    where: { id: input.groupId },
                    include: {
                        createdBy: {
                            select: { 
                                name: true,
                                id: true,
                                image: true 
                            },
                        },
                        members: {
                            include: {
                                user: {
                                    select: {
                                        name: true,
                                        image: true,
                                    },
                                },
                            },
                        },
                        _count: {
                            select: {
                                members: true,
                            },
                        },
                    },
                });

                if (!studyGroup) {
                    throw new Error("Study group not found.");
                }

                const { _count, members, ...group } = studyGroup;
                const userId = ctx.session?.user?.id;
                const isMember = userId ? 
                    members.some(member => member.userId === userId) : false;

                return {
                    ...group,
                    memberCount: _count.members,
                    isMember,
                    members: members.map(member => ({
                        id: member.id,
                        role: member.role,
                        user: member.user,
                        joinedAt: member.joinedAt,
                    })),
                };
            } catch (error) {
                console.error("Error fetching study group:", error);
                throw new Error("Failed to fetch study group details. Please try again later.");
            }
        }),

    updateStudyGroup: protectedProcedure
        .input(z.object({
            groupId: z.string(),
            title: z.string().min(3, "Title must be at least 3 characters").max(50, "Title must be less than 50 characters").optional(),
            description: z.string().min(10, "Description must be at least 10 characters").max(500, "Description must be less than 500 characters").optional(),
        }))
        .mutation(async ({ ctx, input }) => {
            try {
                // Check if user owns the group
                const studyGroup = await ctx.db.studyGroup.findFirst({
                    where: {
                        id: input.groupId,
                        createdById: ctx.session.user.id,
                    },
                });

                if (!studyGroup) {
                    throw new Error("Study group not found or you don't have permission to edit it.");
                }

                const updateData: {
                    title?: string;
                    description?: string;
                } = {};
                if (input.title) updateData.title = input.title.trim();
                if (input.description) updateData.description = input.description.trim();

                const updatedGroup = await ctx.db.studyGroup.update({
                    where: { id: input.groupId },
                    data: updateData,
                    include: {
                        createdBy: {
                            select: { name: true },
                        },
                    },
                });

                return {
                    message: "Study group updated successfully!",
                    studyGroup: updatedGroup,
                };
            } catch (error) {
                console.error("Error updating study group:", error);
                if (error instanceof Error) {
                    throw new Error(error.message);
                }
                throw new Error("Failed to update study group. Please try again later.");
            }
        }),

    deleteStudyGroup: protectedProcedure
        .input(z.object({
            groupId: z.string(),
        }))
        .mutation(async ({ ctx, input }) => {
            try {
                // Check if user owns the group
                const studyGroup = await ctx.db.studyGroup.findFirst({
                    where: {
                        id: input.groupId,
                        createdById: ctx.session.user.id,
                    },
                });

                if (!studyGroup) {
                    throw new Error("Study group not found or you don't have permission to delete it.");
                }

                // Delete all related data first
                await ctx.db.studyGroupMember.deleteMany({
                    where: { studyGroupId: input.groupId },
                });

                await ctx.db.dailyTask.deleteMany({
                    where: { groupId: input.groupId },
                });

                // Delete the group
                await ctx.db.studyGroup.delete({
                    where: { id: input.groupId },
                });

                return {
                    message: "Study group deleted successfully!",
                };
            } catch (error) {
                console.error("Error deleting study group:", error);
                if (error instanceof Error) {
                    throw new Error(error.message);
                }
                throw new Error("Failed to delete study group. Please try again later.");
            }
        }),
});

