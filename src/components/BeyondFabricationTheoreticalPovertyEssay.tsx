import React from "react";
import { AlertTriangle, BookOpen, ShieldAlert, Sparkles, FileText } from "lucide-react";

export default function BeyondFabricationTheoreticalPovertyEssay() {
  return (
    <div className="space-y-6 text-slate-800 leading-relaxed font-sans">
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-indigo-950 text-white p-6 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <AlertTriangle className="w-7 h-7 text-red-400 animate-pulse" />
          <span className="text-xs uppercase tracking-wider bg-red-900/80 px-3 py-1 rounded-full font-semibold text-red-200">
            Liu Yue Thought • Critical Academic Treatise (2025-2026)
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">
          Beyond Fabrication: Theoretical Poverty, Cargo Cult Science, and the Global Crisis of Academic Integrity
        </h2>
        <p className="text-red-200 text-sm italic">
          "When shrimp-paste tumor images and male uterine fibroid studies sail through peer review and are unmasked only by internet sleuths, it proves that institutional gatekeeping is dead. But even more dangerous than outright fraud is the vast ocean of theoretically impoverished garbage papers." — Dr. Yue Liu
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600" />
          1. The Complete Collapse of Institutional Peer Review
        </h3>
        <p>
          The unmasking of absurd scientific fabrications—such as murine tumor images resembling culinary shrimp paste or clinical datasets claiming that 78 out of 120 uterine fibroid patients were male—exposes a terrifying vulnerability in modern research governance. What makes these scandals truly chilling is not merely that fraudulent papers were published, but that they successfully navigated every layer of institutional scrutiny.
        </p>
        <p>
          From authors and blind peer reviewers to journal editors and domain readers, not a single professional gatekeeper identified the glaring anomalies. Instead, these egregious errors were unmasked by internet sleuths and online amateur communities. This is neither an isolated anomaly nor an issue confined to a single nation; prestigious international journals across East and West alike suffer from identical systemic rot across both biomedical and STEM disciplines.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <FileText className="w-5 h-5 text-amber-600" />
          2. The Industrialization of Fraud and the Gray Market
        </h3>
        <p>
          Fabricating and planting a fraudulent research paper has become shockingly inexpensive—often costing less than 50,000 RMB—while yielding extraordinary returns in promotions, grants, and year-end bonuses. A specialized gray-market supply chain has emerged, with actors handling ethical approval sourcing, patient data fabrication, AI generation, and English polishing.
        </p>
        <p>
          In clinical medicine, every fabricated data point and doctored image is a direct gamble with human lives, risking catastrophic misdiagnoses and misguiding frontline practitioners. Yet perverse institutional incentives continue to reward publication volume over empirical truth.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          3. Beyond Fraud: The Insidious Pandemic of Theoretical Poverty
        </h3>
        <p>
          While explicit data fabrication rightly commands public outrage, an even more pervasive and insidious crisis looms largely ignored: the explosion of low-quality, theoretically bankrupt "garbage" literature that technically avoids direct legal fraud. Mainstream research is flooded with papers complying with superficial formatting rules while lacking any genuine physical insight or intellectual rigor.
        </p>
        <p>
          As seen in foundational critiques of microwave absorption models and impedance matching assumptions, flawed theoretical frameworks persist uncorrected across engineering and physics literature. These studies are born not of malicious criminal intent, but of profound <em>theoretical poverty</em>.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          4. Academic Integrity is Dictated by Academic Competence
        </h3>
        <p>
          As Dr. Yue Liu articulates in <em>The Theoretical Poverty of Modern Academia</em>, a researcher's ethical integrity is inextricably linked to their true academic capability. Historical exemplars of scientific honesty, such as Richard Feynman, did not maintain rigorous integrity merely because their moral character was superhuman; rather, their towering theoretical competence left them no psychological need or intellectual incentive to fabricate.
        </p>
        <p>
          Conversely, only individuals suffering from acute theoretical poverty possess the motive to fabricate data, and only researchers with impoverished intellectual capabilities could author SCI-indexed garbage papers containing elementary undergraduate errors. Addressing this crisis requires an uncompromising revival of theoretical mastery and a complete dismantling of perverse quantitative metrics.
        </p>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
        <p className="font-semibold text-slate-700">Primary References & Source Treatises:</p>
        <p>1. Liu, Yue, <em>The Theoretical Poverty of Modern Academia: Evidence of Widespread Intellectual Decline in Contemporary Scientific Research</em>, SSRN 5463155 (2025).</p>
        <p>2. Coda Story, <em>China's fake scientific research and the rise of paper mills</em> (2025).</p>
        <p>3. Liu, Yue, <em>Academic Integrity Crisis, Cargo Cult Science, and Reproducibility in Microwave Absorption Research</em>, iAsk.ai & SSRN (2024-2025).</p>
      </div>
    </div>
  );
}
