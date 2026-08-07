import cloudinary from "@/lib/cloudinary";
import type { UploadApiResponse } from "cloudinary";

export async function uploadResumeToCloudinary(
  file: File
): Promise<UploadApiResponse> {
  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise<UploadApiResponse>((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: "resumes",
        resource_type: "raw",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result) {
          reject(new Error("Cloudinary upload failed"));
          return;
        }

        resolve(result);
      }
    ).end(buffer);
  });
}
