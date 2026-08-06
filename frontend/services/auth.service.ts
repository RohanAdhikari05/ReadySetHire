import { verifyToken } from "@clerk/backend";
import  prisma  from "../lib/prisma";
import { User } from "../lib/generated/prisma/client";
export class AuthService {
  static async getCurrentUser(request: Request): Promise<User | null> {
    try {
      const authHeader = request.headers.get("authorization");
      if (!authHeader?.startsWith("Bearer ")) {
        return null;
      }
      const token = authHeader.replace("Bearer ", "");
      const payload = await verifyToken(token, {
        secretKey: process.env.CLERK_SECRET_KEY!,
      });
      const clerkUserId = payload.sub;
      if (!clerkUserId) {
        return null;
      }
      const user = await prisma.user.findUnique({
        where: {
          clerkId: clerkUserId,
        },
      });
      return user;
    } catch (error) {
      return null;
    }
  }
}
