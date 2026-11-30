import React from "react";
import { BookOpen, Sparkles, ShieldAlert, FileText, Award } from "lucide-react";

export default function PeerReviewMythosAndRawDataAuditingFallacyEssay() {
  return (
    <div className="space-y-6 text-slate-800 leading-relaxed font-sans">
      <div className="bg-gradient-to-r from-slate-950 via-rose-950 to-indigo-950 text-white p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <ShieldAlert className="w-7 h-7 text-rose-300 animate-pulse" />
          <span className="text-xs uppercase tracking-wider bg-rose-900/80 px-3 py-1 rounded-full font-semibold text-rose-200">
            Liu Yue Thought • Publishing Critique Monograph (2025-2026)
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-3">
          The Peer Review Mythos: Why "Not Being an Auditor" is No Excuse for Missing Elementary Logic and Fabricated Data in Elite Journals
        </h2>
        <p className="text-rose-200 text-sm italic font-serif">
          "They claim reviewers check logic and conclusions, not raw data. But if data is fabricated or physical concepts are elementary wrong—like mixing up wave interference with material resonance—and reviewers catch none of it, what is peer review guarding?" — Dr. Yue Liu
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600" />
          1. The Three "Hardcore Defenses" and Their Fatal Collapse
        </h3>
        <p>
          Defenders of elite journals like *Nature*, *Science*, and *Cell* frequently excuse the lack of raw data verification during peer review by citing three structural reasons: <strong>no time</strong> (professors are too busy), <strong>no permission</strong> (raw data stays on author hard drives), and <strong>no responsibility</strong> (the honor system assumes authors are honest).
        </p>
        <p>
          Yet this defense exposes a profound irony: *Nature* itself mandates that raw Excel spreadsheets, uncropped blots, and primary data be publicly uploaded as supplementary information upon acceptance. The raw data is publicly downloadable by anyone, yet the official expert reviewers never look at it. The auditing work is left entirely to unpaid volunteer grassroots sleuths (such as Gen Tongxue and Elisabeth Bik) who spot elementary Excel anomalies (non-random decimal tails, cloned rows, arithmetic progressions) that require no advanced software.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <FileText className="w-5 h-5 text-amber-600" />
          2. The Contradiction of "Checking Logic, Not Data"
        </h3>
        <p>
          Publishers argue that peer reviewers are academic gatekeepers, not forensic auditors—their job is to evaluate whether the story is logical and the conclusions are supported. But this argument collapses under critical inspection: <strong>fabricated data and false physics invariably leave fingerprints in the logical and physical consistency of a manuscript</strong>.
        </p>
        <p>
          When elite reviewers fail to catch elementary undergraduate errors—such as confusing wave interference with energy addition, misidentifying boundary reflection coefficients, or swapping Z_in and Z_M—it proves that peer review is failing its primary logical mandate. If reviewers assume every author is honest and every story is true, the entire multi-billion-dollar peer-review apparatus loses its reason for existing.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 border-b pb-2 flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-600" />
          3. The Impact Factor Illusion and the Child's Play of Elite Publishing
        </h3>
        <p>
          The stark contrast between the status of elite, world-renowned professors acting as peer reviewers and the reality of independent students uncovering glaring anomalies exposes the fragility of journal prestige.
        </p>
        <p>
          High Impact Factors derive their allure from the assumption of infallible rigor. When that rigor is bypassed by superficial editorial screening and uncritical peer review, high metrics reflect brand marketing and storytelling optics rather than absolute scientific reliability. Scholarship is not about telling a polished story with pretty figures; it is about unyielding physical truth.
        </p>
      </div>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
        <p className="font-semibold text-slate-700">Primary References & Source Treatises:</p>
        <p>1. Liu, Yue, <em>The Academic AI Backlash: Innovation vs. Integrity in the Age of Artificial Intelligence</em>, Preprints.org (2025).</p>
        <p>2. Liu, Yue, <em>Where Does Nature Get the Nerve? The Risks of Publishing Academic Flaws</em>, Substack (2025).</p>
        <p>3. Retraction Watch Database & Pubpeer Case Archives on Elite Journal Retractions (2025-2026).</p>
      </div>
    </div>
  );
}
