import prisma from "../lib/prisma";
import type { UploadResume, UpdateResume } from "../types/resume.types";
import { ResumeStatus } from "../lib/generated/prisma/client";

export class ResumeRepository {
  /**
   * Creates a new resume record in the database.
   *
   * Used when a user uploads a resume.
   * Stores basic upload information:
   * - user ownership
   * - file name
   * - file URL
   * - upload status
   */
  static async uploadResume(input: any): Promise<void> {
    await prisma.resume.create({
      data: {
        userId: input.userId,
        fileName: input.fileName,
        fileUrl: input.fileUrl,
        rawText: input.rawText,
        status: input.status,
      },
    });
  }

  /**
   * Updates an existing resume record.
   *
   * Before updating:
   * - Checks if the resume exists
   * - Verifies that the resume belongs to the user
   *
   * Can be used for:
   * - Adding extracted raw text
   * - Updating file information
   * - Updating resume status
   */
  static async updateResume(
    input: UpdateResume,
    userId: string,
    resumeId: string,
  ) {
    const resume = await prisma.resume.findFirst({
      where: {
        id: resumeId,
        userId: userId,
      },
    });

    if (!resume) {
      throw new Error("Resume not found");
    }

    return await prisma.resume.update({
      where: {
        id: resumeId,
      },
      data: input,
    });
  }

  /**
   * Deletes a resume from the database.
   *
   * Before deletion:
   * - Checks if the resume exists
   * - Verifies ownership
   *
   * Related records will be handled based on Prisma relations.
   */
  static async deleteResume(userId: string, resumeId: string) {
    const resume = await prisma.resume.findFirst({
      where: {
        id: resumeId,
        userId: userId,
      },
    });

    if (!resume) {
      throw new Error("Resume not found");
    }

    return await prisma.resume.delete({
      where: {
        id: resumeId,
      },
    });
  }

  /**
   * Retrieves a single resume by its ID.
   *
   * Used when:
   * - Viewing resume details
   * - Fetching resume data for processing
   */
  static async getResumeById(resumeId: string) {
    return await prisma.resume.findFirst({
      where: {
        id: resumeId,
      },
    });
  }

  /**
   * Retrieves all resumes belonging to a specific user.
   *
   * Used for:
   * - Resume dashboard
   * - Resume history/list views
   */
  static async getAllResumesByUserId(userId: string) {
    return await prisma.resume.findMany({
      where: {
        userId: userId,
      },
    });
  }

  /**
   * TODO: Get resume with analysis data.
   *
   * Future use:
   * - Fetch resume together with ResumeAnalysis relation
   * - Used for displaying AI analysis results
   */
    static async getResumeWithAnalysis(resumeId: string) {
    return await prisma.resume.findFirst({
      where: {
        id: resumeId,
        },
        include: {
            analysis: true,
        },
    });
  }
  /**
   * TODO: Update only resume status.
   *
   * Future use:
   * - Change status from:
   *   UPLOADED -> ANALYZED
   *   UPLOADED -> FAILED
   *
   * Useful when processing happens asynchronously.
   */
  static async updateResumeStatus(
    resumeId: string,
    userId: string,
    status: ResumeStatus,
  ) {
    const resume = await prisma.resume.findFirst({
      where: {
        id: resumeId,
        userId: userId,
      },
    });
    if (!resume) {
      throw new Error("Resume not found");
    }
    return await prisma.resume.update({
      where: {
        id: resumeId,
        },
        data: {
            status: status,
        },
    });
  }

    /**
     * TODO: Store extracted resume text.
     *
     * Future use:
     * - Update rawText after PDF parsing
     * - Keep upload and extraction steps separate
     */

    static async updateResumeRawText(
        resumeId: string,
        userId: string,
        rawText: string,
    ) {
        const resume = await prisma.resume.findFirst({
            where: {
                id: resumeId,
                userId: userId,
            },
        });
        if (!resume) {
            throw new Error("Resume not found");
        }
        return await prisma.resume.update({
            where: {
                id: resumeId,
            },
            data: {
                rawText: rawText,
            },
        });
    }
    
    /**
     * TODO: Check if a user owns a resume.
     *
     * Future use:
     * - Reuse ownership validation
     * - Avoid repeating findFirst queries
     */

    static async isResumeOwnedByUser(resumeId: string, userId: string): Promise<boolean> {
        const resume = await prisma.resume.findFirst({
            where: {
                id: resumeId,
                userId: userId,
            },
        });
        return !!resume;
    }

    /**
     * TODO: Search resumes.
     *
     * Future use:
     * - Search by filename
     * - Search by extracted text
     * - Add pagination and filters
     */

    static async searchResumes(userId: string, query: string) {
        return await prisma.resume.findMany({
            where: {
                userId: userId,
                OR: [
                    { fileName: { contains: query, mode: 'insensitive' } },
                    { rawText: { contains: query, mode: 'insensitive' } },
                ],
            },
        }); 
  }
}