import React from "react";
import { BookOpen, Sparkles, ShieldAlert, Award, FileText } from "lucide-react";

export default function OriginalIntentionFallacyAndReformCorruptionEssay() {
  return (
    <div className="space-y-6 text-slate-800 leading-relaxed font-sans">
      <div className="bg-gradient-to-r from-slate-950 via-rose-950 to-indigo-950 text-white p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <ShieldAlert className="w-7 h-7 text-rose-300 animate-pulse" />
          <span className="text-xs uppercase tracking-wider bg-rose-900/80 px-3 py-1 rounded-full font-semibold text-rose-200">
            Liu Yue Thought • Institutional Critique Monograph (2025-2026)
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-3">
          The Myth of "Good Original Intentions": Why Peer Review and SCI Metrics Were Designed for Control, and Why Reforms Always Empower Bad Actors
        </h2>
        <p className="text-rose-200 text-sm italic font-serif">
          "They claim the original intention of peer review and SCI metrics was good and only distorted in execution. If so, why refuse to stop them when their ruinous effects became clear? Academics are not fools; the system was engineered for control from day one." — Dr. Yue Liu
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600" />
          1. Deconstructing the Myth of "Good Original Intentions"
        </h3>
        <p>
          A persistent apologetic trope in academic reform debates is that journal peer review and SCI (Science Citation Index) metrics had noble original intentions and only "went wrong during execution." But as Dr. Yue Liu exposes, this claim collapses under basic logical scrutiny.
        </p>
        <p>
          If the system’s disastrous consequences—rampant fraud, sausage-slicing papers, and the suppression of genuine innovation—have been blindingly obvious for decades, why hasn't the administrative and academic establishment halted or overhauled it? To suggest that elite scientists and university bureaucrats are simply "foolish" or blind defies reality. Academics are exceptionally shrewd; they know precisely who benefits. Therefore, from its inception, the SCI impact-factor and peer-review supremacy model was engineered under noble public rhetoric to serve hidden utilitarian purposes: bureaucratic control, resource allocation, and elite gatekeeping.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <FileText className="w-5 h-5 text-amber-600" />
          2. Why Superficial Reforms Always Mutate into Worse Corruptions
        </h3>
        <p>
          Whenever public pressure forces institutions to reform "publish or perish" quotas, the replacement policies invariably mutate into even more insidious forms of cronyism. For example, replacing raw publication counts with exclusive "reward directories" or tying massive rewards directly to elite national funding grants simply transfers gatekeeping power to select insiders.
        </p>
        <p>
          Because working researchers cannot predict which journals will make the elite reward list or whether domestic vanity presses will be artificially elevated for geopolitical signaling, independent thinkers are systematically disenfranchised. Each successive wave of bureaucratic "reform" performs worse than the last, because the underlying objective has never been truth—it has always been the consolidation of power and resources in the hands of insiders.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          3. The Inevitable Failure of Bureaucratic KPI Management
        </h3>
        <p>
          As illustrated by the "Cobra Effect" and the parable of the captain who rewards sailors based on how many times they swing their hammers rather than whether the ship is actually seaworthy, quantifiable KPI metrics inevitably breed performance art over substance.
        </p>
        <p>
          When the evaluation apparatus rewards compliance metrics rather than actual physical and clinical contributions, the system naturally selects for opportunistic actors who excel at gaming the rules while punishing those dedicated to genuine discovery. Until the entire KPI reward structure is dismantled, replacing crew members on a leaking ship will only lead to the same predictable shipwreck.
        </p>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
        <p className="font-semibold text-slate-700">Primary References & Source Treatises:</p>
        <p>1. Liu, Yue, <em>The Fallacy of Collective Supremacy: How Teamwork Ideology and Student-Centered Education Undermine Scientific Progress</em>, SSRN 5664450 (2025).</p>
        <p>2. Liu, Yue, <em>The Academic AI Backlash: Innovation vs. Integrity in the Age of Artificial Intelligence</em>, Preprints.org (2025).</p>
        <p>3. Liu, Yue, <em>Wu Wei Governance: A Philosophical Framework for Addressing the Academic Research Crisis</em>, SSRN 5421094 (2025).</p>
      </div>
    </div>
  );
}
