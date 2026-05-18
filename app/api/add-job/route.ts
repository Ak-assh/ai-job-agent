import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  const body = await req.json()

  const { company, role, score, link } = body

  const { data, error } = await supabase
    .from('jobs')
    .insert([
      {
        company,
        role,
        score,
        link
      }
    ])

  if (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    })
  }

  return NextResponse.json({
    success: true,
    data
  })
}
