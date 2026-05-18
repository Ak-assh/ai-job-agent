import { supabase } from '@/lib/supabase'

export default async function TestPage() {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')

  return (
    <div className="p-10 text-zinc-50 bg-zinc-950 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">
        Supabase Test
      </h1>

      {error && (
        <p className="text-red-500">{error.message}</p>
      )}

      <pre className="bg-zinc-900 p-4 rounded-xl overflow-x-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}
