import React, { useState } from "react";
import { Mail, Copy, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";

export default function FrontiersEmailResponseEssay() {
  const [copied, setCopied] = useState(false);

  const emailText = `Subject: Re: Reviewer invitation for manuscript 1848008 - Expertise and Editorial Bureaucracy

Dear Diana Paskonyte,

I am writing in response to your follow-up demanding that I justify my expertise and provide DOIs to "prove" my qualification to review manuscript 1848008 ("Academic jealousy: power, prestige, and the policing of emerging scholars"). 

Let us be entirely clear: by inviting me to review in the first place, your editorial system already acknowledged that my background merited consideration. I have zero interest in jumping through bureaucratic verification hoops or participating in administrative gatekeeping rituals to validate my competence to a publishing platform. I view peer review strictly as an uncompensated professional duty, not a badge of honor or career resume builder.

However, since you ask for my background, I will briefly introduce myself so you understand who you are addressing:

1. Peer Review Record: You may inspect my verified reviewing history on Clarivate / Web of Science (https://access.clarivate.com/), having evaluated rigorous manuscripts for international journals such as the *Journal of Academic Ethics* (e.g., reviewing works by J.L. Powell and M.J.T.F. Cabbolet on scientific ethics and reform). I also frequently review for *The Journal of Chemical Education*.

2. Academic Affiliation & Group: My colleague Prof. Ying Liu (Shenyang Normal University) is an editorial board member of *Chemical Education* (http://www.hxjy.chemsoc.org.cn/CN/column/column4314.shtml), and we belong to the same dedicated science education and theoretical research group.

3. Selected Publications in Science Education & Physics:
- Liu Y, Liu Y, Drew MGB. Relationship between heat capacities derived by different but connected approaches. American Journal of Physics 2020, 88(1): 51-59.
- Liu Y, Drew MGB, Liu Y, Liu L. Anodic Polarization Curves Revisited. Journal of Chemical Education 2013, 90(1): 76-81.
- Liu Y, Liu B, Liu Y, Drew MGB. Connections between Concepts Revealed by the Electronic Structure of Carbon Monoxide. Journal of Chemical Education 2011, 89(3): 355-359.
- Liu Y, Liu Y, Liu B. A New Method for Obtaining Russell — Saunders Terms. Journal of Chemical Education 2010, 88(3): 295-298.
- Liu Y, Liu Y, Drew MGB. Where Should the Nuclei Be Located? Journal of Chemical Education 2005, 82(2): 320-322.

4. Epistemological Position & Theoretical Treatises:
My core research investigates systemic intellectual decline, cargo cult science, and the foundational flaws of modern academic publishing:
- Epistemological Crisis in Modern Science & Wave Mechanics of Microwave Absorption: https://yueliusd.substack.com/p/epistemological-crisis-in-modern
- Cargo Cult Science & Theoretical Poverty: https://ssrn.com/abstract=5463155
- Critiques of Impedance Matching and Quarter-Wavelength Models: https://doi.org/10.1088/1402-4896/ac3c3f

Whether your editorial team chooses to retain me as a reviewer or remove me from the assignment is entirely inconsequential to me. True scholarship and rigorous theoretical critique stand independently of administrative approval.

Dr. Yue Liu
Independent Researcher & Physical Chemist`;

  const handleCopy = () => {
    navigator.clipboard.writeText(emailText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-6 text-slate-800 leading-relaxed font-sans">
      <div className="bg-gradient-to-r from-slate-950 via-rose-950 to-indigo-950 text-white p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <Mail className="w-7 h-7 text-rose-300 animate-pulse" />
          <span className="text-xs uppercase tracking-wider bg-rose-900/80 px-3 py-1 rounded-full font-semibold text-rose-200">
            Frontiers Editorial Defiance • Correspondence Archive
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">
          Unapologetic Response to Frontiers Editorial Bureaucracy
        </h2>
        <p className="text-rose-200 text-sm italic">
          An assertive, unyielding email response rejecting administrative hoop-jumping while articulating Dr. Yue Liu's rigorous publishing and reviewing credentials.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            Email Draft (Ready to Copy & Send)
          </h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-black text-white text-xs px-4 py-2 rounded-lg font-bold transition shadow-sm cursor-pointer"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied to Clipboard!" : "Copy Email Draft"}
          </button>
        </div>

        <pre className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs md:text-sm font-mono text-slate-800 whitespace-pre-wrap leading-relaxed select-all">
          {emailText}
        </pre>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg text-amber-900 text-sm">
        <p className="font-semibold mb-1">Strategic Intent:</p>
        <p>
          This email refuses to submit to petty administrative verification while forcefully establishing Dr. Liu's elite reviewing pedigree (Clarivate Web of Science, Journal of Academic Ethics, Journal of Chemical Education) and uncompromising theoretical independence.
        </p>
      </div>
    </div>
  );
}
