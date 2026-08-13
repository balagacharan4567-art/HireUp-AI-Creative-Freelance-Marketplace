import React, { useState } from 'react';
import { Briefcase, Clock, CheckCircle2, ShieldCheck, ArrowRight, PlusCircle } from 'lucide-react';
import ProjectTracker from './ProjectTracker';

export default function MyJobsClient({ 
  jobs = [], 
  hiredProjects = [], 
  onPostJobClick,
  onApproveDelivery 
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProjectForView, setSelectedProjectForView] = useState(null);

  // Combine jobs & hired projects into list
  const allClientJobs = [
    ...hiredProjects,
    ...jobs.map(j => ({
      id: j.id,
      jobTitle: j.title,
      category: j.category,
      budget: j.budget,
      creatorName: j.hiredCreator ? j.hiredCreator.name : 'Unassigned',
      creatorAvatarBg: j.hiredCreator ? j.hiredCreator.avatarBg : 'from-purple-600 to-indigo-700',
      creatorInitials: j.hiredCreator ? j.hiredCreator.avatarInitials : 'UC',
      creatorLevel: j.hiredCreator ? j.hiredCreator.levelTitle : 'Open for Applicants',
      creatorRating: j.hiredCreator ? j.hiredCreator.rating : 4.9,
      status: j.status,
      escrowStatus: j.escrowStatus || 'Protected',
      deadline: j.deadline,
      applicationsCount: j.applicationsCount
    }))
  ];

  const filteredJobs = allClientJobs.filter(j => {
    if (activeTab === 'All') return true;
    if (activeTab === 'In Progress') return j.status === 'Work In Progress' || j.status === 'Hiring' || j.status === 'Reviewing Applicants';
    if (activeTab === 'Completed') return j.status === 'Completed';
    return true;
  });

  if (selectedProjectForView) {
    return (
      <ProjectTracker
        project={selectedProjectForView}
        onBack={() => setSelectedProjectForView(null)}
        onApproveDelivery={(projId, rating, review) => {
          onApproveDelivery(projId, rating, review);
          setSelectedProjectForView(prev => ({ ...prev, status: 'Completed' }));
        }}
      />
    );
  }

  return (
    <div className="py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2 border border-cyan-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            Job Management
          </div>
          <h1 className="text-3xl font-extrabold font-display text-white tracking-tight">
            My Posted Jobs & Projects
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Track active hires, review project deliverables, and manage escrow payouts.
          </p>
        </div>

        <button
          onClick={onPostJobClick}
          className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Gig</span>
        </button>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {['All', 'In Progress', 'Completed'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === tab
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30'
                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <div
            key={job.id}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-purple-500/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded border border-purple-500/20">
                  {job.category}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                  job.status === 'Completed'
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                    : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                }`}>
                  {job.status}
                </span>
              </div>

              <h3 className="text-lg font-bold font-display text-white mb-3 line-clamp-2">
                {job.jobTitle}
              </h3>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 mb-4 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Assigned Creator:</span>
                  <span className="font-semibold text-white">{job.creatorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Escrow Status:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {job.escrowStatus || 'Protected'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Deadline:</span>
                  <span className="font-bold text-white">{job.deadline}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="text-base font-extrabold text-cyan-400">{job.budget}</div>

              <button
                onClick={() => setSelectedProjectForView(job)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-purple-600 text-slate-200 hover:text-white text-xs font-semibold border border-white/10 transition-all flex items-center gap-1 group"
              >
                <span>View Project</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
