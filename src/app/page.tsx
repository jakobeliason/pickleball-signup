"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",

    phone: "",
    agreeWaiver: false,
    agreeMarketing: false,
  });

  function updateField(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.firstName.trim()) errs.firstName = "First name is required";
    if (!form.lastName.trim()) errs.lastName = "Last name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.company.trim()) errs.company = "Company is required";
    if (!form.agreeWaiver)
      errs.agreeWaiver = "You must agree to the waiver to participate";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      router.push("/confirmation");
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error ? err.message : "Something went wrong",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 pickle-pattern">
      {/* Header */}
      <header className="w-full border-b border-pickle-light-gray/50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-white">Pickle</span>
              <span className="text-pickle-green"> Robot</span>
            </div>
          </div>
          <div className="text-sm text-gray-400">
            MODEX 2026 &bull; Booth C14174
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 pt-10 pb-6 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-pickle-green/30 bg-pickle-green/5 text-pickle-green text-sm font-medium">
          MODEX 2026 &bull; Atlanta, GA &bull; April 13&ndash;16
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
          Play <span className="text-pickle-green">Pickleball</span> at
          <br />
          the Pickle Robot Booth
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-2">
          Take a break from the show floor and play a game of pickleball with
          us! Fill out the form below to sign up and hit the court.
        </p>
        <p className="text-sm text-gray-500">
          Booth C14174 &bull; Building ABC, Level 1 &bull; Georgia World
          Congress Center
        </p>
      </section>

      {/* Form Section */}
      <section className="max-w-2xl mx-auto px-4 pb-16">
        <form
          onSubmit={handleSubmit}
          className="bg-pickle-gray border border-pickle-light-gray rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <h2 className="text-xl font-semibold mb-1">Sign Up to Play</h2>
          <p className="text-sm text-gray-400 -mt-4">
            Complete the form and agree to the waiver to reserve your spot.
          </p>

          {/* Name Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                First Name <span className="text-pickle-green">*</span>
              </label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className={`w-full bg-pickle-dark border ${
                  errors.firstName
                    ? "border-red-500"
                    : "border-pickle-light-gray"
                } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pickle-green transition-colors`}
                placeholder="John"
              />
              {errors.firstName && (
                <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Last Name <span className="text-pickle-green">*</span>
              </label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className={`w-full bg-pickle-dark border ${
                  errors.lastName
                    ? "border-red-500"
                    : "border-pickle-light-gray"
                } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pickle-green transition-colors`}
                placeholder="Doe"
              />
              {errors.lastName && (
                <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Email <span className="text-pickle-green">*</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={`w-full bg-pickle-dark border ${
                errors.email ? "border-red-500" : "border-pickle-light-gray"
              } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pickle-green transition-colors`}
              placeholder="john@company.com"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Company <span className="text-pickle-green">*</span>
            </label>
            <input
              type="text"
              value={form.company}
              onChange={(e) => updateField("company", e.target.value)}
              className={`w-full bg-pickle-dark border ${
                errors.company
                  ? "border-red-500"
                  : "border-pickle-light-gray"
              } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pickle-green transition-colors`}
              placeholder="Acme Corp"
            />
            {errors.company && (
              <p className="text-red-400 text-xs mt-1">{errors.company}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full bg-pickle-dark border border-pickle-light-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pickle-green transition-colors"
              placeholder="(555) 123-4567"
            />
          </div>

          {/* Waiver Section */}
          <div className="border border-pickle-light-gray rounded-xl p-4 sm:p-5 bg-pickle-dark/50">
            <h3 className="text-sm font-semibold text-pickle-green mb-3 uppercase tracking-wider">
              Participation Waiver &amp; Release
            </h3>
            <div className="max-h-48 overflow-y-auto text-xs text-gray-400 leading-relaxed space-y-3 pr-2 mb-4">
              <p>
                <strong className="text-gray-300">
                  Pickleball 901 Liability Release and Waiver
                </strong>
              </p>
              <p>
                <strong className="text-gray-300">READ ENTIRE DOCUMENT BEFORE SIGNING</strong>
              </p>
              <p>
                I, (the &ldquo;Participant&rdquo;), in consideration of being allowed to participate in the events and activities associated with Pickleball 901 Events, LLC, hereby acknowledge and agree for myself, my executors, administrators, heirs, next of kin, successors and assigns as follows:
              </p>
              <p>
                <strong className="text-gray-300">1. RISK OF INJURY.</strong>{" "}
                I am aware that the events and activities associated with pickleball (the &ldquo;Activities&rdquo;) can be hazardous, and my participation in the Activities may result in injury to me including, without limitation, bodily injury, fractures, allergic reactions, eye injury, blindness, heat stroke, heart attack, permanent paralysis and other injuries that could cause serious disability and death, and while particular rules, equipment and personal discipline may reduce this risk, such risks exist. These risks and dangers may be caused by the negligence of (i) Pickleball 901 Events, LLC, Pickle Robot company or their affiliated companies (ii) their respective directors, officers, employees, equity holders, volunteers, representatives, agents, successors and assigns (collectively, &ldquo;Representatives&rdquo;) and (iii) the record title holder and persons with a possessory right or interest in the premises on which the Activities take place (the persons and entities referred to in clauses (i), (ii), and (iii) are, collectively, the &ldquo;Releasees&rdquo;), the negligence of the participants of the Activities, the negligence of others, accidents, breaches of contract, the forces of nature or other causes. These risks and dangers may arise from foreseeable or unforeseeable causes.
              </p>
              <p>
                <strong className="text-gray-300">2. ASSUMPTION OF RISK.</strong>{" "}
                I EXPRESSLY AND VOLUNTARILY ASSUME THE RISK OF DEATH OR OTHER PERSONAL INJURY SUSTAINED WHILE PARTICIPATING IN THE ACTIVITIES, WHETHER OR NOT CAUSED IN WHOLE OR IN PART BY THE NEGLIGENCE OR OTHER FAULT OF ANY OF THE RELEASEES, or any other person, including, but not limited to, equipment malfunction from whatever cause, inadequate training, and deficiencies in or on the premises on which the Activities take place, or any other fault of any of the Releasees. I assume full responsibility for my use of equipment and participation in the Activities. I acknowledge that the Releasees have made no warranties, express or implied, applicable to any equipment made available for my use at my sole discretion. Any equipment I may receive, rent, or borrow from the Releasees, if any, I use voluntarily and at my own risk, and I agree that the Releasees shall not be liable for any loss, damage, injury, bodily harm, or death resulting from the use or non-use of said equipment. It is my responsibility to check and maintain the safety, condition and fit of any and all personal or safety equipment that I utilize while in or on the premises on which the Activities take place.
              </p>
              <p>
                <strong className="text-gray-300">3. RELEASE FROM LIABILITY.</strong>{" "}
                I, for myself and on behalf of my heirs, assigns, personal representatives, and next of kin, hereby RELEASE, WAIVE AND DISCHARGE the Releasees from any and all liability, claims, demands or causes of action that I, my heirs, assigns, personal representatives and next of kin, might hereafter have for injuries or damages arising out of my participation in the Activities, EVEN IF CAUSED BY NEGLIGENCE OR OTHER FAULT OF THE RELEASEES. I acknowledge that the Releasees are NOT responsible for the errors, omission, acts or failures to act of any party or entity conducting a specific activity on the premises on which the Activities take place.
              </p>
              <p>
                <strong className="text-gray-300">4. COVENANT NOT TO SUE.</strong>{" "}
                I, for myself and on behalf of my heirs, assigns, personal representatives, and next of kin, further agree that I WILL NOT SUE OR MAKE ANY CLAIM against the Releasees for damages or other losses sustained as a result of my participation in the Activities.
              </p>
              <p>
                <strong className="text-gray-300">5. INDEMNIFICATION AND HOLD HARMLESS.</strong>{" "}
                I, for myself and on behalf of my heirs, assigns, personal representatives, and next of kin, also agree to INDEMNIFY, DEFEND AND HOLD HARMLESS the Releasees, and all other persons on the premises on which the Activities take place, except for the Participant and any parent or guardian of the Participant, from all claims, liabilities, losses, judgments, demands, actions, attorneys&rsquo; fees and legal costs arising out of or related to my participation in the Activities, and I agree to reimburse the Releasees for any such expenses or costs whatsoever, including attorneys&rsquo; fees.
              </p>
              <p>
                <strong className="text-gray-300">6. PROPERTY DAMAGE.</strong>{" "}
                I acknowledge and accept full and complete responsibility for damage to the Releasees&rsquo; real and personal property that I cause or to which I contribute by my acts or omissions without regard to whether such acts or omissions are willful or negligent.
              </p>
              <p>
                <strong className="text-gray-300">7. PHOTOGRAPH CONSENT.</strong>{" "}
                I understand while participating in the Activities, I may be photographed. I hereby agree to allow my photo, video, or film likeness to be used for any legitimate purpose by the Releasees.
              </p>
              <p>
                <strong className="text-gray-300">
                  I have read this Waiver and Release of Liability Agreement and fully understand its terms and conditions, and fully understand that I have given up substantial rights by signing it. I sign it freely and voluntarily without any inducement, compulsion or duress.
                </strong>
              </p>
            </div>

            <label
              className={`flex items-start gap-3 cursor-pointer ${
                errors.agreeWaiver ? "text-red-400" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={form.agreeWaiver}
                onChange={(e) => updateField("agreeWaiver", e.target.checked)}
                className="mt-0.5 h-5 w-5 rounded border-pickle-light-gray bg-pickle-dark accent-pickle-green cursor-pointer flex-shrink-0"
              />
              <span className="text-sm text-gray-300">
                I have read and agree to the Participation Waiver &amp;
                Release of Liability{" "}
                <span className="text-pickle-green">*</span>
              </span>
            </label>
            {errors.agreeWaiver && (
              <p className="text-red-400 text-xs mt-2">{errors.agreeWaiver}</p>
            )}
          </div>

          {/* Marketing Opt-in */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.agreeMarketing}
              onChange={(e) =>
                updateField("agreeMarketing", e.target.checked)
              }
              className="mt-0.5 h-5 w-5 rounded border-pickle-light-gray bg-pickle-dark accent-pickle-green cursor-pointer flex-shrink-0"
            />
            <span className="text-sm text-gray-400">
              I&rsquo;d like to receive updates from Pickle Robot about
              products, events, and supply chain automation news.
            </span>
          </label>

          {/* Submit Error */}
          {errors.submit && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
              {errors.submit}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-pickle-green text-pickle-dark font-bold text-lg py-4 rounded-xl glow-green hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {submitting ? "Signing Up..." : "Sign Up & Play Pickleball"}
          </button>

          <p className="text-center text-xs text-gray-500">
            Your information will be used solely for event participation and, if
            opted in, marketing communications from Pickle Robot.
          </p>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-pickle-light-gray/50 py-6 text-center text-xs text-gray-500">
        <p>
          &copy; 2026 Pickle Robot, Inc. &bull; Physical
          AI for Supply Chain Automation
        </p>
        <p className="mt-1">MODEX 2026 &bull; Atlanta, GA &bull; April 13&ndash;16, 2026</p>
      </footer>
    </main>
  );
}
