import type {createUser, updateUser} from "../types/user.types";
import prisma from "../lib/prisma";

export class UserRepository {
    static async createUser(input: createUser): Promise<void> {
        await prisma.user.create({
            data: {
                clerkId: input.clerkId,
                email: input.email,
                firstName: input.firstName,
                lastName: input.lastName,
            },
        });
    }
    static async updateUser(input: updateUser, clerkId: string): Promise<void> {
        await prisma.user.update({
            where: {    
            clerkId: clerkId,
            },
            data: {
                email: input.email,
                firstName: input.firstName,
                lastName: input.lastName,
            },
        });
    }
    static async deleteUser(clerkId: string): Promise<void> {
        await prisma.user.delete({
            where: {
                clerkId: clerkId,
            },
        });
    }
    static async getUserByClerkId(clerkId: string) {
        return await prisma.user.findUnique({
            where: {
                clerkId: clerkId,
            },
        });
    }
}