import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { 
  Search, 
  Filter, 
  Briefcase, 
  Target, 
  CalendarDays,
  FileText,
  FileSignature,
  MoreVertical,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
  Trophy
} from "lucide-react";
import { mockDocuments } from "@/lib/mock-data";

// Since we changed from CSR (use client) to SSR for Supabase, 
// we will handle active state dynamically later or leave it static for the dashboard view.

const StatusBadge = ({ status = 'Applied' }: { status?: string }) => {
  const styles = {
    Applied: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Interviewing: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Offer: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    Rejected: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  };

  const icons = {
    Applied: <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />,
    Interviewing: <Clock className="w-3.5 h-3.5 mr-1.5" />,
    Offer: <Trophy className="w-3.5 h-3.5 mr-1.5" />,
    Rejected: <XCircle className="w-3.5 h-3.5 mr-1.5" />,
  };

  const currentStyle = styles[status as keyof typeof styles] || styles.Applied;
  const currentIcon = icons[status as keyof typeof icons] || icons.Applied;

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${currentStyle}`}>
      {currentIcon}
      {status}
    </span>
  );
};

const MatchScore = ({ score }: { score: number }) => {
  let color = "text-emerald-500";
  if (score < 70) color = "text-rose-500";
  else if (score < 85) color = "text-amber-500";

  return (
    <div className="flex items-center gap-2">
      <div className="relative w-8 h-8 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
          <path
            className="text-zinc-800"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className={color}
            strokeDasharray={`${score}, 100`}
            strokeWidth="3"
            strokeLinecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <span className="absolute text-[10px] font-bold">{score}</span>
      </div>
    </div>
  );
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  // Fetch jobs from Supabase
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*')
    .order('id', { ascending: false });

  const activeApplications = jobs?.length || 0;
  const avgMatchScore = activeApplications > 0 
    ? Math.round(jobs!.reduce((acc, job) => acc + job.score, 0) / activeApplications)
    : 0;

  const filters = ["All", "Software Engineer", "Frontend", "Full Stack"];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-4 md:p-8 font-sans selection:bg-teal-500/30">
      
      {/* Dashboard Header */}
      <header className="mb-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-zinc-400 mt-1">Track your job search progress and optimize your applications.</p>
          </div>
          
          <button className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <Plus className="w-5 h-5 mr-2" />
            New Application
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="text"
              placeholder="Search jobs, companies, or roles..."
              className="block w-full pl-10 pr-3 py-2.5 border border-zinc-800 rounded-xl leading-5 bg-zinc-900/50 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all backdrop-blur-sm"
            />
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto scrollbar-hide">
            <Filter className="h-5 w-5 text-zinc-500 mr-1 hidden sm:block" />
            {filters.map((filter) => (
              <button
                key={filter}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filter === 'All'
                    ? "bg-zinc-100 text-zinc-900"
                    : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
            <Briefcase className="w-24 h-24" />
          </div>
          <p className="text-zinc-400 font-medium mb-1">Total Applications</p>
          <p className="text-4xl font-bold">{activeApplications}</p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
            <Target className="w-24 h-24" />
          </div>
          <p className="text-zinc-400 font-medium mb-1">Avg. Match Score</p>
          <p className="text-4xl font-bold">{avgMatchScore}%</p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
            <CalendarDays className="w-24 h-24" />
          </div>
          <p className="text-zinc-400 font-medium mb-1">Upcoming Interviews</p>
          <p className="text-4xl font-bold">0</p>
          <p className="text-sm text-zinc-400 mt-2 flex items-center">
            Start applying to get interviews!
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column: Applications List */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center">
              <Briefcase className="w-5 h-5 mr-2 text-zinc-400" />
              Recent Applications
            </h2>
            <button className="text-sm text-zinc-400 hover:text-white transition-colors">View All</button>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden backdrop-blur-sm">
            <div className="overflow-x-auto">
              {jobs && jobs.length > 0 ? (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800/50 text-zinc-400 text-sm">
                      <th className="py-4 px-6 font-medium">Company & Role</th>
                      <th className="py-4 px-6 font-medium text-center">Match</th>
                      <th className="py-4 px-6 font-medium">Status</th>
                      <th className="py-4 px-6 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-zinc-800/20 transition-colors group">
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center mr-4 shrink-0 shadow-inner">
                              <span className="font-bold text-lg text-zinc-300">{job.company.charAt(0)}</span>
                            </div>
                            <div>
                              <p className="font-semibold text-zinc-100">{job.company}</p>
                              <p className="text-sm text-zinc-400">{job.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex justify-center">
                            <MatchScore score={job.score} />
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <StatusBadge status="Applied" />
                        </td>
                        <td className="py-4 px-6">
                           <a href={job.link} target="_blank" rel="noreferrer" className="text-teal-400 hover:text-teal-300 text-sm font-medium">View Job</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-zinc-500">
                  No applications found yet. Run the automation script!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Documents Manager */}
        <div className="space-y-8">
          
          {/* Resumes Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center">
                <FileText className="w-5 h-5 mr-2 text-zinc-400" />
                Resume Versions
              </h2>
              <button className="text-sm text-teal-400 hover:text-teal-300 font-medium">Upload</button>
            </div>
            
            <div className="space-y-3">
              {mockDocuments.filter(d => d.type === "Resume").map(doc => (
                <div key={doc.id} className="p-4 rounded-xl border border-zinc-800/50 bg-zinc-900/20 hover:bg-zinc-800/40 transition-colors flex items-start justify-between group cursor-pointer backdrop-blur-sm">
                  <div className="flex items-start">
                    <div className="p-2 bg-teal-500/10 text-teal-500 rounded-lg mr-3">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-zinc-200">{doc.name}</p>
                      <p className="text-xs text-zinc-500 mt-1">
                        Updated {new Date(doc.lastUpdated).toLocaleDateString('en-US')} • {doc.targetRole}
                      </p>
                    </div>
                  </div>
                  <button className="text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full py-3 border border-dashed border-zinc-700 rounded-xl text-zinc-400 hover:text-white hover:border-zinc-500 transition-all text-sm font-medium flex items-center justify-center bg-zinc-900/10 hover:bg-zinc-800/20">
              <Plus className="w-4 h-4 mr-2" /> Generate New Tailored Resume
            </button>
          </section>

          {/* Cover Letters Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center">
                <FileSignature className="w-5 h-5 mr-2 text-zinc-400" />
                Cover Letters
              </h2>
              <button className="text-sm text-teal-400 hover:text-teal-300 font-medium">Upload</button>
            </div>
            
            <div className="space-y-3">
              {mockDocuments.filter(d => d.type === "Cover Letter").map(doc => (
                <div key={doc.id} className="p-4 rounded-xl border border-zinc-800/50 bg-zinc-900/20 hover:bg-zinc-800/40 transition-colors flex items-start justify-between group cursor-pointer backdrop-blur-sm">
                  <div className="flex items-start">
                    <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg mr-3">
                      <FileSignature className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-zinc-200">{doc.name}</p>
                      <p className="text-xs text-zinc-500 mt-1">
                        Updated {new Date(doc.lastUpdated).toLocaleDateString('en-US')} • {doc.targetRole}
                      </p>
                    </div>
                  </div>
                  <button className="text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
