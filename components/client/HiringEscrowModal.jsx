import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, DollarSign, Clock, ArrowRight, Lock, Sparkles } from 'lucide-react';

export default function HiringEscrowModal({ 
  creator, 
  job, 
  isOpen, 
  onClose, 
  onConfirmEscrow 
}) {
  const [secured, setSecured] = useState(false);

  if (!isOpen || !creator) return null;

  const handleConfirm = () => {
    setSecured(true);

    const projectData = {
      id: `proj-${Date.now()}`,
      jobTitle: job?.title || 'YouTube Retention Video Editor',
      category: job?.category || 'Video Editing',
      budget: job?.budget || '$1,200',
      creatorName: creator.name,
      creatorAvatarBg: creator.avatarBg || 'from-purple-600 to-indigo-700',
      creatorInitials: creator.avatarInitials || 'AR',
      creatorLevel: creator.levelTitle || 'Level 3 • Pro Visual Creator',
      creatorRating: creator.rating || 4.98,
      status: 'Work In Progress',
      escrowStatus: 'Protected',
      timelineStage: 3, // 1: Secured, 2: Hired, 3: In Progress, 4: Delivered, 5: Released
      deadline: job?.deadline || '4 Days',
      startedDate: 'Today'
    };

    onConfirmEscrow(projectData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl rounded-3xl bg-[#0D111D] border border-white/15 p-6 sm:p-8 shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => { setSecured(false); onClose(); }}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!secured ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                {creator.avatarInitials || 'AR'}
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white">
                  HIRE {creator.name.toUpperCase()}
                </h3>
                <p className="text-xs text-purple-300 font-semibold">
                  {creator.levelTitle || 'Level 3 — Pro Visual Creator'}
                </p>
              </div>
            </div>

            {/* Project Specs Box */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 mb-6 space-y-3">
              <div className="flex items-center justify-between text-xs py-1 border-b border-white/5">
                <span className="text-slate-400">Project Brief</span>
                <span className="font-bold text-white max-w-xs truncate">{job?.title || 'YouTube Retention Video Editor'}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1 border-b border-white/5">
                <span className="text-slate-400">Agreed Budget</span>
                <span className="font-extrabold text-cyan-400">{job?.budget || '$1,200'}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1">
                <span className="text-slate-400">Target Delivery</span>
                <span className="font-bold text-white">{job?.deadline || '4 Days'}</span>
              </div>
            </div>

            {/* Escrow Information */}
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 mb-6 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-emerald-300">HireUp Escrow Protection</div>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  Your payment will be safely held in HireUp Escrow before the creator begins work. Funds are only released after you inspect and approve the final deliverables.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirm}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-500 hover:from-emerald-400 text-white font-bold text-xs shadow-lg shadow-emerald-500/30 flex items-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Confirm & Secure Escrow</span>
              </button>
            </div>
          </>
        ) : (
          /* ESCROW CONFIRMATION SCREEN */
          <div className="text-center py-6 animate-in zoom-in duration-200">
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold font-display text-white mb-1">
              ✓ ESCROW PAYMENT SECURED
            </h3>
            <div className="text-3xl font-extrabold text-cyan-400 mb-3">
              {job?.budget || '$1,200'}
            </div>
            
            <p className="text-xs text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
              The payment is securely held in HireUp Escrow until agreed work is completed and approved by NeuralCraft Studio.
            </p>

            {/* Project Status Timeline */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-left space-y-2 mb-6 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>1. Payment Secured (HireUp Escrow) ✓</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>2. Creator Hired ({creator.name}) ✓</span>
              </div>
              <div className="flex items-center gap-2 text-purple-300 font-semibold">
                <Clock className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>3. Work In Progress (First draft window)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <div className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center text-[9px]">4</div>
                <span>4. Client Review & Proofing</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <div className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center text-[9px]">5</div>
                <span>5. Payment Released to Creator</span>
              </div>
            </div>

            <button
              onClick={() => { setSecured(false); onClose(); }}
              className="px-8 py-3 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-lg shadow-purple-600/30 hover:bg-purple-500 transition-colors"
            >
              Go to My Jobs & Track Project
            </button>

          </div>
        )}

      </div>
    </div>
  );
}
