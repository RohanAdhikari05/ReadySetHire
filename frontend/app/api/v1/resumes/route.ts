import { AuthService } from "@/services/auth.service";
import { ResumeService } from "@/services/resumes.service";
import { uploadResumeToCloudinary } from "@/utils/cloudinary.utils";
import { NextResponse } from "next/server";
export async function POST(request: Request) {
  const user = await AuthService.getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const formData = await request.formData();

  const file = formData.get("file") as File;

  const uploadResult = await uploadResumeToCloudinary(file);
  const body = await request.json();
  await ResumeService.uploadResume(
    {
        fileName: body.fileName,
        fileUrl: uploadResult.secure_url,
    },
    user.id,
  );

  return NextResponse.json(
    { message: "Resume uploaded successfully" },
    { status: 200 },
  );
}
export async function GET(request: Request) {
  const user = await AuthService.getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const resumes = await ResumeService.getAllResumes(user.id);
  return NextResponse.json(resumes, { status: 200 });
}
