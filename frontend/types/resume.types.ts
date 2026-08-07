import { ResumeStatus } from "@/lib/generated/prisma/client";    
export interface UploadResume {
    fileName: string;
    fileUrl: string;
    rawText: string;
}
export interface UpdateResume {
  fileName?: string;
  fileUrl?: string;
  rawText?: string;
  status?: ResumeStatus;
}