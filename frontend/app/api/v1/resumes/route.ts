import { AuthService } from "@/services/auth.service";
import { ResumeService } from "@/services/resumes.service";
export async function POST(request: Request) {
  const user = await AuthService.getCurrentUser(request);
    if (!user) {
        return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }
    await ResumeService.uploadResume(await request.json(), user.id);
    return new Response(JSON.stringify({ message: "Resume uploaded successfully" }), { status: 200 });
}
export async function GET(request: Request) {
  const user = await AuthService.getCurrentUser(request);
    if (!user) {
        return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }
    const resumes = await ResumeService.getAllResumes(user.id);
    return new Response(JSON.stringify(resumes), { status: 200 });
}
