import React, { useState } from 'react';
import { X, Sparkles, Send, CheckCircle2, DollarSign, Clock, Link, FileText } from 'lucide-react';

export default function ApplyModal({ job, isOpen, onClose, onSubmitProposal }) {
  const [proposalText, setProposalText] = useState('');
  const [proposedBid, setProposedBid] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('3 Days');
  const [portfolioLink, setPortfolioLink] = useState('https://hireup.ai/creator/alex_creates');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !job) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    const applicationData = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      clientName: job.client.name,
      clientAvatar: job.client.avatar,
      clientAvatarBg: job.client.avatarBg,
      category: job.category,
      bidAmount: proposedBid || job.budget,
      deliveryTime: deliveryTime,
      proposalText: proposalText || 'Exited to collaborate on this project! I specialize in high-retention cuts and sound design.',
      portfolioLink: portfolioLink,
      status: 'Under Review',
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      aiMatch: job.aiMatch
    };

    onSubmitProposal(applicationData);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D111D] border border-white/15 p-6 sm:p-8 shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => { setSubmitted(false); onClose(); }}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6 pr-8">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white line-clamp-1">
                  Submit Proposal
                </h3>
                <p className="text-xs text-slate-400 line-clamp-1">
                  {job.title}
                </p>
              </div>
            </div>

            {/* Quick Job Summary Chip */}
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 mb-6 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400">Client Budget: </span>
                <span className="font-bold text-cyan-400">{job.budget}</span>
              </div>
              <div className="flex items-center gap-1 text-purple-300 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                <span>{job.aiMatch}% Match</span>
              </div>
            </div>

            {/* Proposal Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Proposal Text / Pitch */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Your Cover Letter / Pitch *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Explain why you are the best fit for this creative project, your relevant tools, and how you approach pacing/design..."
                  value={proposalText}
                  onChange={(e) => setProposalText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors leading-relaxed"
                />
              </div>

              {/* Rate & Delivery Row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Your Bid Amount ($)
                  </label>
                  <input
                    type="text"
                    placeholder={`e.g. ${job.budget}`}
                    value={proposedBid}
                    onChange={(e) => setProposedBid(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Estimated Delivery
                  </label>
                  <select
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#121826] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="2 Days">2 Days</option>
                    <option value="3 Days">3 Days</option>
                    <option value="5 Days">5 Days</option>
                    <option value="1 Week">1 Week</option>
                  </select>
                </div>
              </div>

              {/* Portfolio Link Attachment */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Relevant Portfolio / Reel Link
                </label>
                <div className="relative">
                  <Link className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={portfolioLink}
                    onChange={(e) => setPortfolioLink(e.target.value)}
                    placeholder="https://vimeo.com/your-reel or https://behance.net/..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Proposal Now</span>
              </button>

            </form>
          </>
        ) : (
          /* Confirmation State */
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30 animate-in zoom-in duration-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold font-display text-white mb-2">Proposal Submitted!</h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
              Your application for <span className="text-purple-300 font-semibold">"{job.title}"</span> has been dispatched to {job.client.name}.
            </p>

            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-500 transition-colors shadow-lg shadow-purple-600/30"
            >
              Done & View Gigs
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
