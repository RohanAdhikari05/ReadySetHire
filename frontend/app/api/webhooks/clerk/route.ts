import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'

export async function POST(req: Request) {
  // Validate webhook secret exists
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET
 
  if (!WEBHOOK_SECRET) {
    console.error('CLERK_WEBHOOK_SECRET is not set')
    return new Response('Webhook secret not configured', { status: 500 })
  }
 
  // Get Svix headers
  const headerPayload = await headers()
  const svix_id =  headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')
 
  // Verify we have all required headers
  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error('Missing Svix headers')
    return new Response('Missing required headers', { status: 400 })
  }
 
  // Get raw body for verification
  const body = await req.text()
 
  // Initialize Svix webhook validator
  const wh = new Webhook(WEBHOOK_SECRET)
 
  let evt: WebhookEvent
 
  // Verify webhook authenticity
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return new Response('Unauthorized', { status: 401 })
  }
 
  // Route to appropriate handler
  try {
    const  {type}  = evt
 
    switch (type) {
      case 'user.created':
        await onUserCreated(evt.data)
        break
 
      case 'user.updated':
        await onUserUpdated(evt.data)
        break
 
      case 'user.deleted':
        await onUserDeleted(evt.data)
        break
 
      case 'email.created':
        await onEmailCreated(evt.data)
        break
 
      default:
        console.warn(`Unhandled webhook event: ${type}`)
    }
 
    return new Response('Webhook processed', { status: 200 })
  } catch (error) {
    console.error('Error processing webhook:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
 
/**
 * Handle user.created event
 * Triggered when a new user signs up
 */
async function onUserCreated(data: any) {
  const { id, email_addresses, first_name, last_name, created_at } = data
 
  console.log('✓ New user created')
  console.log({
    userId: id,
    email: email_addresses?.[0]?.email_address,
    name: `${first_name || ''} ${last_name || ''}`.trim(),
    createdAt: created_at,
  })
 
  // Example: Log to external service
  // await logToService('user_created', { userId: id, email: email_addresses?.[0]?.email_address })
 
  // Example: Send welcome email
  // await sendWelcomeEmail(email_addresses?.[0]?.email_address, first_name)
 
  // When you add a database (Prisma, Supabase, etc.):
  // await prisma.user.create({
  //   data: {
  //     clerkId: id,
  //     email: email_addresses[0].email_address,
  //     firstName: first_name,
  //     lastName: last_name,
  //   },
  // })
}
 
/**
 * Handle user.updated event
 * Triggered when user profile is modified
 */
async function onUserUpdated(data: any) {
  const { id, email_addresses, first_name, last_name, updated_at } = data
 
  console.log('✓ User updated')
  console.log({
    userId: id,
    email: email_addresses?.[0]?.email_address,
    name: `${first_name || ''} ${last_name || ''}`.trim(),
    updatedAt: updated_at,
  })
 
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
  const { id, deleted_at } = data
 
  console.log('✓ User deleted')
  console.log({
    userId: id,
    deletedAt: deleted_at,
  })
 
  // Example: Cleanup external services
  // await deleteUserFromExternalService(id)
 
  // When you add a database:
  // await prisma.user.delete({
  //   where: { clerkId: id },
  // })
}
 
/**
 * Handle email.created event (optional)
 * Triggered when a new email address is added
 */
async function onEmailCreated(data: any) {
  const { id, user_id, email_address, created_at } = data
 
  console.log('✓ Email address added')
  console.log({
    emailId: id,
    userId: user_id,
    email: email_address,
    createdAt: created_at,
  })
 
  // When you add a database:
  // await prisma.userEmail.create({
  //   data: {
  //     clerkId: user_id,
  //     email: email_address,
  //     isPrimary: false,
  //   },
  // })
}