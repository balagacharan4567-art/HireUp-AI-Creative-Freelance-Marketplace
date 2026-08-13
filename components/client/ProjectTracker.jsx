import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Play, Star, Clock, MessageSquare, AlertCircle, Sparkles, Send } from 'lucide-react';

export default function ProjectTracker({ 
  project, 
  onBack, 
  onApproveDelivery 
}) {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('Outstanding retention pacing, clear sound design, and super fast turnarounds!');
  const [completed, setCompleted] = useState(project?.status === 'Completed');

  if (!project) return null;

  const handleCompleteRelease = (e) => {
    e.preventDefault();
    setCompleted(true);
    setShowReviewModal(false);
    onApproveDelivery(project.id, rating, reviewText);
  };

  return (
    <div className="py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <button
            onClick={onBack}
            className="text-xs text-purple-400 hover:text-purple-300 font-semibold mb-2 inline-block"
          >
            &larr; Back to My Jobs
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded border border-purple-500/20">
              {project.category}
            </span>
            <span className="text-xs text-slate-400">ID: {project.id}</span>
          </div>
          <h1 className="text-3xl font-extrabold font-display text-white tracking-tight mt-1">
            {project.jobTitle}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-right">
            <div className="text-[11px] text-slate-400">Escrow Protected</div>
            <div className="text-xl font-extrabold text-cyan-400">{project.budget}</div>
          </div>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl mb-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">
          Project Workflow Timeline
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-center relative">
          {[
            { step: 1, label: 'Payment Secured', done: true },
            { step: 2, label: 'Creator Started', done: true },
            { step: 3, label: 'First Draft', done: true },
            { step: 4, label: 'Client Review', done: true },
            { step: 5, label: 'Final Delivery', done: true },
            { step: 6, label: 'Payment Released', done: completed }
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-2 ${
                item.done ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-500'
              }`}>
                {item.done ? <CheckCircle2 className="w-4 h-4" /> : item.step}
              </div>
              <span className="text-[11px] font-semibold text-slate-300">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Delivery & Hired Creator View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Final Deliverable Preview */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-base font-bold text-white">FINAL CREATIVE DELIVERY READY</h3>
              </div>
              <span className="text-xs text-slate-400">Submitted today at 2:15 PM</span>
            </div>

            {/* Video Preview Box */}
            <div className="w-full h-64 rounded-2xl bg-gradient-to-tr from-purple-900 via-indigo-900 to-slate-900 flex flex-col items-center justify-center relative mb-6 border border-white/10">
              <div className="w-16 h-16 rounded-full bg-purple-600/80 text-white flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-8 h-8 fill-white ml-1" />
              </div>
              <div className="text-sm font-bold text-white mt-3">Final Cut — YouTube Retention Edit (14m 20s).mp4</div>
              <div className="text-xs text-slate-300">Color Graded • 4K 60FPS • Custom SFX Pass</div>
            </div>

            {/* Approval / Revision Actions */}
            {!completed ? (
              <div className="p-5 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-bold text-white">Ready to approve and release escrow?</div>
                  <div className="text-xs text-slate-300 mt-0.5">Releasing payment awards +250 XP and updates creator level.</div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => alert('Revision request submitted to creator!')}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold border border-white/10"
                  >
                    Request Revision
                  </button>

                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 text-white text-xs font-bold shadow-lg shadow-emerald-500/30"
                  >
                    Approve & Release Payment
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 border border-emerald-500/30">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">✓ PROJECT COMPLETED & PAYMENT RELEASED</h4>
                <p className="text-xs text-slate-300 mt-1">
                  Payment of {project.budget} released to {project.creatorName}. +250 XP awarded to creator profile!
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Right Col: Creator Card */}
        <div>
          <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Assigned Creator</h4>
            
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.creatorAvatarBg} flex items-center justify-center text-white font-bold text-base shadow-md`}>
                {project.creatorInitials}
              </div>
              <div>
                <h4 className="text-base font-bold text-white">{project.creatorName}</h4>
                <div className="text-xs text-purple-300 font-semibold">{project.creatorLevel}</div>
                <div className="flex items-center gap-1 text-amber-400 text-xs mt-0.5">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{project.creatorRating}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Escrow Protection:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Active
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Project Deadline:</span>
                <span className="font-bold text-white">{project.deadline}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* RATING & REVIEW MODAL */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-3xl bg-[#0D111D] border border-white/15 p-6 shadow-2xl text-white">
            <h3 className="text-xl font-bold font-display text-white mb-2">
              Rate Your Experience with {project.creatorName}
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Your 5-star rating awards +250 XP towards their Creator Level progression.
            </p>

            <form onSubmit={handleCompleteRelease} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Star Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star className={`w-8 h-8 ${s <= rating ? 'fill-amber-400' : 'text-slate-600'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Public Review Feedback</label>
                <textarea
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/30"
                >
                  Confirm & Release {project.budget}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
