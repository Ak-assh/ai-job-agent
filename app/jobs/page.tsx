import { supabase } from '@/lib/supabase'

export default async function JobsPage() {
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*')

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-10 font-sans selection:bg-teal-500/30">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
        AI Job Dashboard
      </h1>

      <div className="space-y-4">
        {jobs?.map((job) => (
          <div
            key={job.id}
            className="border border-zinc-800/50 bg-zinc-900/40 rounded-xl p-6 backdrop-blur-md hover:bg-zinc-800/40 transition-colors"
          >
            <h2 className="font-bold text-xl text-zinc-100">
              {job.company}
            </h2>

            <p className="text-zinc-400 mt-1">{job.role}</p>

            <div className="flex items-center justify-between mt-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-teal-500/10 text-teal-500 border border-teal-500/20">
                Match Score: {job.score}
              </span>

              <a
                href={job.link}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-white bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors shadow-sm"
              >
                Apply
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
