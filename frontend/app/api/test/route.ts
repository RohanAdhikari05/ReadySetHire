// app/api/test/get-token/route.ts
import { auth } from '@clerk/nextjs/server'

export async function GET() {
  const authObj = await auth()
  const { getToken } = authObj
  const token = await getToken()
  
  console.log('🔍 Token generated:', token?.substring(0, 50))
  
  return Response.json({ 
    token,
  })
}