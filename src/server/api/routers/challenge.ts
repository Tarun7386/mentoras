import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "~/server/api/trpc";

export const challengeRouter = createTRPCRouter({
  createChallenge: protectedProcedure
    .input(z.object({
      title: z.string().min(3).max(100),
      description: z.string().min(20).max(500),
      durationDays: z.number().int().min(1).max(365),
      category: z.string().min(1).max(50),
      difficulty: z.enum(["Easy", "Medium", "Hard"]).default("Medium"),
    }))
    .mutation(async ({ ctx, input }) => {
      const mentor = await ctx.db.mentor.findFirst({
        where: { userId: ctx.session.user.id },
        select: { id: true },
      });
      
      if (!mentor) {
        throw new Error("Only mentors can create challenges");
      }

      return ctx.db.challenge.create({
        data: {
          title: input.title,
          description: input.description,
          durationDays: input.durationDays,
          category: input.category,
          difficulty: input.difficulty,
          isActive: true,
          mentorId: mentor.id,
          createdBy: ctx.session.user.name ?? "Anonymous",
        },
      });
    }),

  getAll: publicProcedure
    .input(z.object({
      search: z.string().optional(),
      category: z.string().optional(),
    }).optional())
    .query(async ({ ctx }) => {
      try {
        const challenges = await ctx.db.challenge.findMany({
          include: {
            _count: { select: { participants: true, submissions: true } },
          },
          orderBy: { createdAt: "desc" },
        });

        // Calculate completion rate and format response
        return challenges.map((challenge) => ({
          ...challenge,
          participants: challenge._count?.participants ?? 0,
          completionRate: challenge.completionRate ?? 0,
        }));
      } catch (error) {
        console.error("Error fetching challenges:", error);
        throw new Error("Failed to fetch challenges");
      }
    }),

  getSubmissions: protectedProcedure
    .input(z.object({
      challengeId: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      // Verify mentor owns this challenge
      const challenge = await ctx.db.challenge.findUnique({
        where: { id: input.challengeId },
        select: { mentorId: true },
      });

      if (!challenge) {
        throw new Error("Challenge not found");
      }

      const mentor = await ctx.db.mentor.findFirst({
        where: { userId: ctx.session.user.id },
        select: { id: true },
      });

      if (!mentor || challenge.mentorId !== mentor.id) {
        throw new Error("Unauthorized to view submissions for this challenge");
      }

      return ctx.db.challengeSubmission.findMany({
        where: { challengeId: input.challengeId },
        include: {
          submittedBy: { select: { name: true, image: true, email: true } },
          participation: {
            select: { id: true, score: true },
          },
        },
        orderBy: { createdAt: "desc" },
      });
    }),

  scoreSubmission: protectedProcedure
    .input(z.object({
      submissionId: z.string(),
      score: z.number().int().min(0).max(100),
    }))
    .mutation(async ({ ctx, input }) => {
      const submission = await ctx.db.challengeSubmission.findUnique({
        where: { id: input.submissionId },
        include: { challenge: { select: { mentorId: true, id: true } } },
      });

      if (!submission) {
        throw new Error("Submission not found");
      }

      const mentor = await ctx.db.mentor.findFirst({
        where: { userId: ctx.session.user.id },
        select: { id: true },
      });

      if (!mentor || submission.challenge.mentorId !== mentor.id) {
        throw new Error("Unauthorized to score submissions");
      }

      // Update submission with score
      await ctx.db.challengeSubmission.update({
        where: { id: input.submissionId },
        data: {
          score: input.score,
          mentorId: mentor.id,
          scoredAt: new Date(),
        },
      });

      // Calculate new completion rate for the challenge
      const totalSubmissions = await ctx.db.challengeSubmission.count({
        where: { challengeId: submission.challenge.id },
      });

      const scoredSubmissions = await ctx.db.challengeSubmission.count({
        where: { 
          challengeId: submission.challenge.id,
          score: { not: null },
        },
      });

      const completionRate = totalSubmissions > 0 
        ? Math.round((scoredSubmissions / totalSubmissions) * 100)
        : 0;

      // Update challenge with new completion rate
      await ctx.db.challenge.update({
        where: { id: submission.challenge.id },
        data: { completionRate },
      });

      // Return updated submission
      return ctx.db.challengeSubmission.findUnique({
        where: { id: input.submissionId },
        include: {
          submittedBy: { select: { name: true, image: true } },
        },
      });
    }),

  joinChallenge: protectedProcedure
    .input(z.object({
      challengeId: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Check if already joined
      const existing = await ctx.db.challengeParticipation.findUnique({
        where: {
          userId_challengeId: {
            userId: ctx.session.user.id,
            challengeId: input.challengeId,
          },
        },
      });

      if (existing) {
        throw new Error("Already joined this challenge");
      }

      // Get aspirant ID if exists
      const aspirant = await ctx.db.aspirant.findFirst({
        where: { userId: ctx.session.user.id },
        select: { id: true },
      });

      return ctx.db.challengeParticipation.create({
        data: {
          userId: ctx.session.user.id,
          challengeId: input.challengeId,
          startDate: new Date(),
          aspirantId: aspirant?.id,
        },
      });
    }),

  submitSolution: protectedProcedure
    .input(z.object({
      challengeId: z.string(),
      solutionText: z.string().min(10),
      solutionImageUrl: z.string().url().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Get or create participation
      let participation = await ctx.db.challengeParticipation.findUnique({
        where: {
          userId_challengeId: {
            userId: ctx.session.user.id,
            challengeId: input.challengeId,
          },
        },
      });

      if (!participation) {
        // Auto-join if not already joined
        const aspirant = await ctx.db.aspirant.findFirst({
          where: { userId: ctx.session.user.id },
          select: { id: true },
        });

        participation = await ctx.db.challengeParticipation.create({
          data: {
            userId: ctx.session.user.id,
            challengeId: input.challengeId,
            startDate: new Date(),
            aspirantId: aspirant?.id,
          },
        });
      }

      return ctx.db.challengeSubmission.create({
        data: {
          participationId: participation.id,
          challengeId: input.challengeId,
          userId: ctx.session.user.id,
          solutionText: input.solutionText,
          solutionImageUrl: input.solutionImageUrl,
        },
        include: {
          submittedBy: { select: { name: true, image: true } },
        },
      });
    }),

  getMyParticipations: protectedProcedure
    .query(async ({ ctx }) => {
      return ctx.db.challengeParticipation.findMany({
        where: { userId: ctx.session.user.id },
        include: {
          challenge: {
            select: {
              id: true,
              title: true,
              description: true,
              category: true,
              difficulty: true,
              durationDays: true,
            },
          },
          submissions: {
            select: {
              id: true,
              solutionText: true,
              solutionImageUrl: true,
              score: true,
              createdAt: true,
            },
            orderBy: { createdAt: "desc" },
          },
        },
        orderBy: { createdAt: "desc" },
      });
    }),

  getLeaderboard: publicProcedure
    .input(z.object({
      challengeId: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      const submissions = await ctx.db.challengeSubmission.findMany({
        where: { 
          challengeId: input.challengeId,
          score: { not: null },
        },
        include: {
          submittedBy: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
        },
        orderBy: { score: "desc" },
      });

      interface LeaderboardEntry {
        userId: string;
        name: string | null;
        image: string | null;
        score: number;
        rank: number;
      }

      // Group by user and get their best score
      const leaderboard = submissions.reduce((acc: LeaderboardEntry[], sub) => {
        const existingUser = acc.find(u => u.userId === sub.userId);
        if (!existingUser) {
          acc.push({
            userId: sub.userId,
            name: sub.submittedBy.name,
            image: sub.submittedBy.image,
            score: sub.score!,
            rank: 0, // Will be assigned below
          });
        } else if (sub.score! > existingUser.score) {
          existingUser.score = sub.score!;
        }
        return acc;
      }, []);

      // Sort and assign ranks
      leaderboard.sort((a, b) => b.score - a.score);
      leaderboard.forEach((user, index) => {
        user.rank = index + 1;
      });

      // Debug: Log leaderboard with images
      console.log('Leaderboard data being returned:', JSON.stringify(leaderboard, null, 2));

      return leaderboard;
    }),
});
