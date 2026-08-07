import { UserRepository } from "@/repository/user.repository";
import type { createUser, updateUser } from "@/types/user.types";

/**
 * Handles user-related business logic.
 */
export class UserService {
  /**
   * Validates input and creates a new user.
   */
  static async createUser(input: createUser): Promise<void> {
    // Ensure all required fields are provided.
    try {
      if (
        !input.clerkId ||
        !input.email ||
        !input.firstName ||
        !input.lastName
      ) {
        throw new Error("Missing required fields for user creation");
      }

      // Delegate user creation to the repository.
      return await UserRepository.createUser(input);
    } catch (error) {
      console.error("Error creating user:", error);
      throw new Error("Failed to create user");
    }
  }

  /**
   * Updates an existing user's information.
   */
  static async updateUser(id: string, input: updateUser): Promise<void> {
    if (!UserRepository.getUserByClerkId(id)) {
      throw new Error("User not found");
    }
    if (!input.email && !input.firstName && !input.lastName) {
      throw new Error("No fields provided for update");
    }
    return await UserRepository.updateUser(input, id);
  }

  /**
   * Retrieves a user by their ID.
   */
  static async getUserById(id: string) {
    const user = await UserRepository.getUserByClerkId(id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  /**
   * Deletes a user by their ID.
   */
  static async deleteUser(id: string): Promise<void> {
    if (!UserRepository.getUserByClerkId(id)) {
      throw new Error("User not found");
    }
    return await UserRepository.deleteUser(id);
  }
}
