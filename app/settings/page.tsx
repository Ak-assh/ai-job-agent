import { 
  Settings, 
  Key, 
  User, 
  Shield, 
  Database,
  Save
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-6 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent flex items-center">
            <Settings className="w-8 h-8 mr-3 text-zinc-300" />
            Settings
          </h1>
          <p className="text-zinc-400 mt-2 text-lg">Configure your AI Job Agent preferences and credentials.</p>
        </header>

        <div className="space-y-8">
          
          {/* API Keys Section */}
          <section className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-6 md:p-8 backdrop-blur-md">
            <div className="flex items-center mb-6 border-b border-zinc-800 pb-4">
              <Key className="w-5 h-5 text-teal-500 mr-3" />
              <h2 className="text-xl font-semibold text-zinc-100">API Credentials</h2>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Gemini API Key</label>
                <input 
                  type="password" 
                  placeholder="AIzaSy..." 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all font-mono text-sm"
                  defaultValue="************************"
                />
                <p className="text-xs text-zinc-500 mt-2">Required for AI Resume Tailoring. Get it from Google AI Studio.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Supabase URL</label>
                <input 
                  type="text" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-500 cursor-not-allowed focus:outline-none transition-all font-mono text-sm"
                  defaultValue="https://zujxjrdfxuhpdpmzkodf.supabase.co"
                  disabled
                />
              </div>
            </div>
          </section>

          {/* Bot Preferences Section */}
          <section className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-6 md:p-8 backdrop-blur-md">
            <div className="flex items-center mb-6 border-b border-zinc-800 pb-4">
              <User className="w-5 h-5 text-amber-500 mr-3" />
              <h2 className="text-xl font-semibold text-zinc-100">Automation Preferences</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Minimum Match Score</label>
                <select className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all">
                  <option value="60">60%</option>
                  <option value="70" selected>70% (Recommended)</option>
                  <option value="80">80%</option>
                  <option value="90">90%</option>
                </select>
                <p className="text-xs text-zinc-500 mt-2">The bot will skip jobs scoring below this threshold.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Daily Apply Limit</label>
                <input 
                  type="number" 
                  defaultValue={50}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                />
                <p className="text-xs text-zinc-500 mt-2">Maximum number of applications per day to avoid bans.</p>
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex justify-end pt-4">
            <button className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-teal-500 text-zinc-950 font-bold hover:bg-teal-400 transition-colors shadow-[0_0_20px_rgba(20,184,166,0.2)]">
              <Save className="w-5 h-5 mr-2" />
              Save Settings
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
