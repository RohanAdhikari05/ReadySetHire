import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { UserService } from "@/services/user.service";

export async function POST(req: Request) {
  // Validate webhook secret exists
  console.log("🔔 Webhook received!");
  console.log("URL:", req.url);
  console.log("Method:", req.method);
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 },
    );
  }

  // Get Svix headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  // Verify we have all required headers
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return NextResponse.json(
      { error: "Missing required Svix headers" },
      { status: 400 },
    );
  }

  // Get raw body for verification
  const body = await req.text();

  // Initialize Svix webhook validator
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  // Verify webhook authenticity
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 400 },
    );
  }

  // Route to appropriate handler
  try {
    const { type } = evt;

    switch (type) {
      case "user.created":
        await onUserCreated(evt.data);
        break;

      case "user.updated":
        await onUserUpdated(evt.data);
        break;

      case "user.deleted":
        await onUserDeleted(evt.data);
        break;

      default:
        console.warn(`Unhandled webhook event: ${type}`);
    }

    return NextResponse.json(
      { message: "Webhook processed successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Error processing webhook" },
      { status: 500 },
    );
  }
}

/**
 * Handle user.created event
 * Triggered when a new user signs up
 */
async function onUserCreated(data: any) {
  try {
    const { id, email_addresses, first_name, last_name, created_at } = data;
    await UserService.createUser({
      clerkId: id,
      email: email_addresses?.[0]?.email_address,
      firstName: first_name,
      lastName: last_name,
    });
    return NextResponse.json(
      { message: "User created successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json({ error: "Error creating user" }, { status: 500 });
  }
}

/**
 * Handle user.updated event
 * Triggered when user profile is modified
 */
async function onUserUpdated(data: any) {
  const { id, email_addresses, first_name, last_name, updated_at } = data;
  try {
    await UserService.updateUser(id, {
      email: email_addresses?.[0]?.email_address,
      firstName: first_name,
      lastName: last_name,
    });
    return NextResponse.json(
      { message: "User updated successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({ error: "Error updating user" }, { status: 500 });
  }
  // Example: Notify other services
  // await updateUserInExternalService(id, { firstName: first_name, lastName: last_name })

  // When you add a database:
  // await prisma.user.update({
  //   where: { clerkId: id },
  //   data: {
  //     email: email_addresses[0].email_address,
  //     firstName: first_name,
  //     lastName: last_name,
  //   },
  // })
}

/**
 * Handle user.deleted event
 * Triggered when user is removed from application
 */
async function onUserDeleted(data: any) {
  const { id, deleted_at } = data;
  try {
    await UserService.deleteUser(id);
    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json({ error: "Error deleting user" }, { status: 500 });
  }
}
