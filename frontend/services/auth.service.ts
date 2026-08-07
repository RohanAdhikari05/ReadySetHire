import { verifyToken } from "@clerk/backend";
import prisma from "../lib/prisma";
import { User } from "../lib/generated/prisma/client";

export class AuthService {
  static async getCurrentUser(request: Request): Promise<User | null> {
    try {
      const authHeader = request.headers.get("authorization");
      console.log('🔍 Auth header:', authHeader?.substring(0, 50));
      
      if (!authHeader?.startsWith("Bearer ")) {
        console.log('❌ No Bearer token');
        return null;
      }
      
      const token = authHeader.replace("Bearer ", "");
      
      const payload = await verifyToken(token, {
        secretKey: process.env.CLERK_SECRET_KEY!,
      });
      
      console.log('🔍 Payload:', payload);
      
      const clerkUserId = payload.sub;
      console.log('🔍 ClerkUserId from token:', clerkUserId);
      
      if (!clerkUserId) {
        console.log('❌ No clerkUserId in payload');
        return null;
      }
      
      const user = await prisma.user.findUnique({
        where: {
          clerkId: clerkUserId,
        },
      });
      
      console.log('🔍 User found in DB:', user?.id);
      
      return user;
    } catch (error) {
      console.error('❌ Auth error:', error);
      return null;
    }
  }
}