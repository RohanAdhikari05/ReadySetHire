import { ResumeRepository } from "../repository/resumes.repository";
import type { UploadResume, UpdateResume } from "../types/resume.types";
import { ResumeStatus } from "../lib/generated/prisma/client";

export class ResumeService {
  /**
   * Uploads a resume and creates a new resume record.
   *
   * Business logic handled here:
   * - Validates required file information.
   * - Assigns the initial resume status.
   * - Passes processed data to the repository layer.
   *
   * @param input - Resume file information.
   * @param userId - ID of the user uploading the resume.
   */
  static async uploadResume(
    input: UploadResume,
    userId: string
  ): Promise<void> {
    if (!input.fileName || !input.fileUrl) {
      throw new Error("Missing required fields for resume upload");
    }
    return await ResumeRepository.uploadResume({
      userId,
      fileName: input.fileName,
      fileUrl: input.fileUrl,
      rawText: input.rawText,
      status: ResumeStatus.UPLOADED,
    });
  }


  /**
   * Future use:
   * - Update extracted raw text after PDF processing.
   * - Update resume status after analysis.
   * - Modify file information if required.
   *
   * Business logic examples:
   * - Verify user ownership.
   * - Prevent invalid status transitions.
   */
  static async updateResume(
    input: UpdateResume,
    userId: string,
    resumeId: string
  ) {
    const isOwned = await ResumeRepository.isResumeOwnedByUser(resumeId, userId);
    if (!isOwned) {
      throw new Error("Resume not found or not owned by user");
    }
    if (!await ResumeRepository.getResumeById(resumeId)) {
      throw new Error("Resume not found");
    }
    if (input.status && !Object.values(ResumeStatus).includes(input.status)) {
      throw new Error("Invalid resume status");
    }
    return await ResumeRepository.updateResume(
      input,
      userId,
      resumeId
    );
  }

  /**
   * Future use:
   * - Remove resume record.
   * - Delete uploaded file from storage (Cloudinary/S3).
   * - Clean related analysis data if required.
   *
   * Business logic examples:
   * - Confirm user ownership.
   * - Check if deletion is allowed.
   */
  static async deleteResume(
    userId: string,
    resumeId: string
  ) {
    const isOwned = await ResumeRepository.isResumeOwnedByUser(resumeId, userId);
    if (!isOwned) {
      throw new Error("Resume not found or not owned by user");
    }
    if (!await ResumeRepository.getResumeById(resumeId)) {
      throw new Error("Resume not found");
    }
    return await ResumeRepository.deleteResume(
      userId,
      resumeId
    );
  }

  /**
   * Future use:
   * - Fetch resume details.
   * - Include analysis data.
   * - Return data for resume details page.
   */
  static async getResumeById(
    resumeId: string,
    userId: string
  ) {
    const isOwned = await ResumeRepository.isResumeOwnedByUser(resumeId, userId);
    if (!isOwned) {
      throw new Error("Resume not found or not owned by user");
    }
    return await ResumeRepository.getResumeById(resumeId);
  }


  /**
   * Future use:
   * - Resume dashboard.
   * - Resume history.
   * - Pagination and filtering.
   */
  static async getAllResumes(
    userId: string
  ) {
    return await ResumeRepository.getAllResumesByUserId(userId);
  }


  /**
   * TODO: Extract resume text.
   *
   * Future use:
   * - Read uploaded PDF.
   * - Convert file contents into rawText.
   * - Update resume record with extracted text.
   *
   * Example flow:
   * Upload -> Extract text -> Save rawText -> Analyze
   */
  static async extractResumeText(
    resumeId: string
  ) {
    // TODO: Integrate PDF parser service.
  }


  /**
   * TODO: Analyze resume.
   *
   * Future use:
   * - Send rawText to AI analysis service.
   * - Store ResumeAnalysis result.
   * - Update status to ANALYZED.
   */
  static async analyzeResume(
    resumeId: string
  ) {
    // TODO: Integrate AI analysis service.
  }
}
