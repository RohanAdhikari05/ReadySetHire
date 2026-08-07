export const runtime = "nodejs";
import { AuthService } from "@/services/auth.service";
import { ResumeService } from "@/services/resumes.service";
import { uploadResumeToCloudinary } from "@/utils/cloudinary.utils";
import { NextResponse } from "next/server";
import { extractPdfText } from "@/utils/pdf.utils";
export async function POST(request: Request) {
  try {
    const user = await AuthService.getCurrentUser(request);

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "PDF file is required" },
        { status: 400 }
      );
    }

    // Optional PDF validation
    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF files are allowed" },
        { status: 400 }
      );
    }

    const text = await extractPdfText(file);

    const uploadResult = await uploadResumeToCloudinary(file);

    await ResumeService.uploadResume(
      {
        fileName: file.name,
        fileUrl: uploadResult.secure_url,
        rawText: text,
      },
      user.id
    );

    return NextResponse.json(
      {
        message: "Resume uploaded successfully",
        url: uploadResult.secure_url,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Resume upload error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
export async function GET(request: Request) {
  const user = await AuthService.getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const resumes = await ResumeService.getAllResumes(user.id);
  return NextResponse.json(resumes, { status: 200 });
}
