import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { 
  Briefcase, 
  ExternalLink,
  CheckCircle2,
  Clock,
  XCircle,
  Trophy
} from "lucide-react";

export default async function ApplicationsPage() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  // Fetch all jobs applied to
  const { data: applications } = await supabase
    .from('jobs')
    .select('*')
    .order('id', { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent flex items-center">
            <Briefcase className="w-8 h-8 mr-3 text-zinc-300" />
            My Applications
          </h1>
          <p className="text-zinc-400 mt-2 text-lg">Track the status of all your automated job submissions.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications && applications.length > 0 ? (
            applications.map((app) => (
              <div 
                key={app.id} 
                className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-md hover:bg-zinc-800/40 hover:border-zinc-700/50 transition-all group relative overflow-hidden"
              >
                {/* Status Indicator Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-500 opacity-50" />
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-zinc-100 group-hover:text-white transition-colors">{app.company}</h2>
                    <p className="text-zinc-400 font-medium text-sm mt-1">{app.role}</p>
                  </div>
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-700 shadow-inner">
                    <span className="font-bold text-emerald-400 text-sm">{app.score}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                    Applied
                  </span>
                  
                  <a 
                    href={app.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    View Job <ExternalLink className="w-4 h-4 ml-1.5" />
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center p-12 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/20">
              <Briefcase className="w-12 h-12 text-zinc-600 mb-4" />
              <h3 className="text-xl font-semibold text-zinc-300">No applications yet</h3>
              <p className="text-zinc-500 mt-2 text-center max-w-md">
                Run the LinkedIn automation script to start applying for jobs and they will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
