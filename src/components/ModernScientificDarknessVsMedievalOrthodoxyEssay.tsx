import React from "react";
import { BookOpen, ShieldAlert, Award, FileText, AlertTriangle } from "lucide-react";

export default function ModernScientificDarknessVsMedievalOrthodoxyEssay() {
  return (
    <article className="max-w-4xl mx-auto p-6 md:p-10 bg-white rounded-3xl shadow-xl border border-slate-100 space-y-8 my-8 text-slate-800">
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-rose-600 font-semibold text-sm tracking-wider uppercase mb-2">
          <ShieldAlert className="w-4 h-4" /> Epistemological Critique & Institutional Autocracy
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
          Modern Scientific Darkness vs. Medieval Orthodoxy: The Structural Complicity of Peer Review and Dogmatic Gatekeeping
        </h1>
        <p className="text-slate-500 mt-2 text-sm">
          A rigorous comparative analysis of academic autocracy, the peer review accountability paradox, and the systemic suppression of first-principles error detection by Dr. Yue Liu.
        </p>
      </div>

      <div className="space-y-6 text-slate-700 leading-relaxed">
        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            1. The Peer Review Paradox: "Not an Auditor" as an Admission of Complicity
          </h2>
          <p>
            When independent sleuths expose fabricated data in elite journals like <em>Nature</em> or <em>Science</em>, the institutional defense mechanism invariably retreats behind a convenient alibi: <em>"Reviewers are gatekeepers, not detectives or auditors. Academic publishing operates on the default assumption of author honesty. Reviewers judge logical narrative flow and beautiful figures, not raw data."</em>
          </p>
          <p>
            As Dr. Yue Liu demonstrates, this defense is an open confession of systemic negligence. If peer review disclaims all responsibility for verifying raw data, while simultaneously demanding that researchers bow before its absolute authority as the sole arbiter of scientific validity, it is no longer a filter for truth—it is a public relations machinery. When fabricated data effortlessly slips past elite review because "the story is well-told," the editorial board shares direct culpability.
          </p>
        </section>

        <section className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            2. Beyond Data Fabrication: The Deeper Corruption of Logic and Theory
          </h2>
          <p>
            Data falsification is merely the visible symptom of a deeper intellectual bankruptcy. Committees investigate whether blots were duplicated or Excel rows cloned, but they systematically refuse to examine the <strong>flawed theoretical logic</strong> that those fabricated datasets were deployed to support.
          </p>
          <p>
            In fields like microwave absorbing materials and electromagnetics, entire pseudoscientific edifices—such as the eighty-year-old impedance matching dogma, quarter-wavelength resonance myths, and dielectric constant-thickness confusion—persist because the establishment rewards pleasing mathematical curve-fitting and sensationalist storytelling over rigorous first-principles derivations. When a journal rejects physical error corrections under the pretext that "published papers represent major innovations and cannot be questioned," peer review has degenerated into dogmatic censorship.
          </p>
        </section>

        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-purple-600" />
            3. The Jianghu Martial-Arts Factionalism and Academic Conformity
          </h2>
          <p>
            As highlighted in major investigative reports (such as <em>Science and Technology Daily</em>), the modern academic ecosystem resembles a faction-ridden martial arts underworld (江湖). Academic authorities wield power akin to "sect leaders," and ordinary scholars lack the institutional leverage to challenge prevailing dogmas.
          </p>
          <p>
            When thousands of researchers build their careers, grants, and citations around erroneous models (treating traveling waves as standing waves or treating reflection loss as energy addition), everyone becomes a vested beneficiary. A silent, self-censoring cartel emerges: dissent is punished (as documented by S. Vazire regarding postdocs silenced by advisors), and errors are institutionalized to protect the collective status quo.
          </p>
        </section>

        <section className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-rose-600" />
            4. Modern Scientific Darkness vs. Medieval Orthodoxy
          </h2>
          <p>
            Is calling the modern scientific establishment "dark" an extreme exaggeration? Not when compared objectively with medieval orthodoxy. The medieval church enforced theological dogma through the Inquisition, silencing heliocentrism to protect its moral monopoly. Today, the secular scientific establishment enforces theoretical dogma (such as quantum measurement mysticism and erroneous transmission line formulas) through peer review blacklisting, grant starvation, account cancellations, and reputational destruction.
          </p>
          <p>
            The similarity is striking: both systems claim divine or infallible authority ("science cannot be systemically wrong"), both suppress heresy under the guise of maintaining order, and both operate on the principle that <em>"because we are pure, you have no right to call us dark."</em> True science, by contrast, welcomes radical falsification and demands uncompromised logical transparency.
          </p>
        </section>
      </div>

      <div className="border-t border-slate-200 pt-6 mt-8 text-center text-sm text-slate-500">
        <p>Published in the Dr. Yue Liu Academic Critique Repository • Dedicated to First-Principles Truth and Scientific Freedom.</p>
      </div>
    </article>
  );
}
