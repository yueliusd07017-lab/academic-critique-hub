import React from "react";
import { BookOpen, ShieldAlert, Award, FileText, AlertTriangle } from "lucide-react";

export default function DataManipulationCorrectionPolicyEssay() {
  return (
    <article className="max-w-4xl mx-auto p-6 md:p-10 bg-white rounded-3xl shadow-xl border border-slate-100 space-y-8 my-8 text-slate-800">
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-rose-600 font-semibold text-sm tracking-wider uppercase mb-2">
          <ShieldAlert className="w-4 h-4" /> Research Misconduct & Corrigenda Policy Critique
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
          The Myth of Harmless Data Fabrication: Why Corrigenda, Supervisory Panels, and Thesis Defenses Evade True Logical Audit
        </h1>
        <p className="text-slate-500 mt-2 text-sm">
          A rigorous critique of how modern academic institutions sanitize data fabrication through superficial "author corrections," evade logical scrutiny, and reduce doctoral defenses to formatting checks, by Dr. Yue Liu.
        </p>
      </div>

      <div className="space-y-6 text-slate-700 leading-relaxed">
        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            1. The Different Natures of Self-Correction vs. Forced Disclosure
          </h2>
          <p>
            A glaring ethical flaw in modern publishing policy is treating proactive self-correction and reactive exposure as identical administrative events.
          </p>
          <p>
            When researchers independently discover honest oversights and notify editors, it demonstrates scientific integrity. However, when fraudulent or spliced data panels are exposed by independent sleuths (e.g., on PubPeer) and authors merely issue a quiet corrigendum substituting "new" raw data under the shield that <em>"conclusions remain unaffected,"</em> it is an act of damage control, not scientific self-correction.
          </p>
        </section>

        <section className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            2. The Logical Fallacy of "Conclusions Remain Unaffected"
          </h2>
          <p>
            Editorial offices routinely grant corrigenda without requiring any explicit proof or explanation of <strong>why</strong> changing the fabricated evidence leaves the overarching logic intact.
          </p>
          <p>
            If empirical data supporting a claim are contaminated, manipulated, or fabricated, the validity of the premise is fundamentally compromised. Asserting that a conclusion still stands when supporting data are proven fraudulent turns empirical science into dogma, completely bypassing the rules of logical deduction.
          </p>
        </section>

        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-purple-600" />
            3. Institutional Committees: Auditing Files Instead of Logic
          </h2>
          <p>
            When data manipulation is exposed, institutional investigatory panels and journal inquiry boards almost never re-examine the core scientific logic or reproducibility of the work.
          </p>
          <p>
            Instead, committees engage in bureaucratic self-preservation: they merely check whether alternative digital files exist, verify if replacement images look superficially plausible, and shield high-profile researchers from liability. They treat data integrity as a bookkeeping exercise rather than a test of truth.
          </p>
        </section>

        <section className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-rose-600" />
            4. The Doctoral Defense Analogy: Typographical Policing Over Logical Rigor
          </h2>
          <p>
            This superficial oversight mirrors doctoral thesis defenses, where evaluation committees rarely challenge core hypotheses, underlying assumptions, or foundational theoretical logic.
          </p>
          <p>
            Instead, experts nitpick typographical errors, reference formats, and margin widths. When the academic hierarchy prioritizes formatting compliance over unsparing logical critique, it trains succeeding generations to value administrative polish over intellectual honesty.
          </p>
        </section>
      </div>

      <div className="border-t border-slate-200 pt-6 mt-8 text-center text-sm text-slate-500">
        <p>Published in the Dr. Yue Liu Academic Critique Repository • Dedicated to First-Principles Truth and Scientific Freedom.</p>
      </div>
    </article>
  );
}
