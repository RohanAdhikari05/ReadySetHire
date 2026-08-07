export interface createUser {
    clerkId: string;
    email: string;
    firstName: string;
    lastName: string;
}
export interface updateUser {
    email?: string;
    firstName?: string;
    lastName?: string;
}
export interface deleteUser {
    clerkId: string;
}