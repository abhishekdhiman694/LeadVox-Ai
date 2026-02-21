"use client";

import React from "react";

const GDPRCompliance = () => {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-slate-900 selection:bg-blue-50">
      {/* Google Fonts Import: Playfair Display for headings, Inter for body */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap");

        .heading-serif {
          font-family: "Playfair Display", serif;
        }
        .body-sans {
          font-family: "Inter", sans-serif;
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-6 py-24 sm:py-32 body-sans">
        {/* Header Section */}
        <header className="mb-20 border-b border-slate-100 pb-16">
          <h1 className="heading-serif text-5xl md:text-6xl mb-8 text-slate-950 tracking-tight">
            GDPR Compliance
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
            Our commitment to the General Data Protection Regulation (GDPR)
            ensures that your enterprise data—from AI-driven call transcripts to
            pharmaceutical order records—is processed with transparency,
            security, and absolute integrity.
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-20 text-slate-700 text-lg leading-relaxed">
          {/* Section 1: Roles and Responsibilities */}
          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              1. Data Controller vs. Data Processor
            </h2>
            <p className="mb-6">
              Under the framework of the General Data Protection Regulation (EU)
              2016/679 ("GDPR"), roles are clearly defined to ensure
              accountability. In our service relationship, the **Customer (the
              enterprise organization)** acts as the Data Controller,
              maintaining ultimate authority over the purposes and means of
              processing personal data. Our platform acts as the **Data
              Processor**, executing sophisticated AI orchestration and order
              management strictly according to the Controller’s documented
              instructions.
            </p>
            <p>
              We maintain a comprehensive Data Processing Addendum (DPA) that
              outlines our obligations as a Processor, ensuring that all
              sub-processing activities meet or exceed the requirements set
              forth in Article 28 of the GDPR. This includes ensuring that any
              personnel authorized to process data have committed themselves to
              confidentiality or are under an appropriate statutory obligation
              of secrecy.
            </p>
          </section>

          {/* Section 2: Lawful Basis for Processing */}
          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              2. Lawful Basis for Processing
            </h2>
            <p>
              Our platform processes personal data only when a valid lawful
              basis is established. For our B2B SaaS operations, this typically
              involves the **Performance of a Contract**, where processing is
              necessary to deliver the call orchestration and order fulfillment
              services agreed upon. In specific instances, we may process data
              based on **Legitimate Interests**, such as for platform security
              and fraud prevention, or to comply with **Legal Obligations**
              inherent to the pharmaceutical industry, such as pharmacological
              vigilance and audit trail maintenance.
            </p>
          </section>

          {/* Section 3: Data Subject Rights */}
          <section className="bg-slate-50 p-10 rounded-2xl border border-slate-100">
            <h2 className="heading-serif text-3xl mb-8 text-slate-950">
              3. Facilitating Data Subject Rights
            </h2>
            <p className="mb-6">
              The GDPR grants individuals ("Data Subjects") significant rights
              regarding their personal data. Our platform is engineered with
              built-in tools to help our Clients fulfill these requests
              efficiently:
            </p>
            <ul className="space-y-4 list-disc pl-6 marker:text-slate-400">
              <li>
                <strong>Right of Access & Rectification:</strong> Authorized
                administrators can export or update user profiles and
                transaction records directly via the platform dashboard.
              </li>
              <li>
                <strong>Right to Erasure ("Right to be Forgotten"):</strong> We
                provide mechanisms for the permanent deletion of call
                recordings, transcripts, and personal identifiers once the
                retention period has lapsed or upon a valid request.
              </li>
              <li>
                <strong>Right to Data Portability:</strong> Data can be exported
                in structured, commonly used, and machine-readable formats
                (e.g., JSON or CSV) for transfer to other service providers.
              </li>
              <li>
                <strong>Right to Restriction & Objection:</strong> Clients can
                configure the platform to restrict certain processing activities
                for specific data sets, ensuring compliance with individual
                preferences.
              </li>
            </ul>
          </section>

          {/* Section 4: Security and Tenant Isolation */}
          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              4. Technical and Organizational Measures
            </h2>
            <p className="mb-6">
              In accordance with Article 32 of the GDPR, we implement
              state-of-the-art security measures to protect data against
              unauthorized access or accidental loss. Our **Tenant-Level
              Encryption** ensures that each enterprise client’s data is
              cryptographically isolated using unique keys managed via Hardware
              Security Modules (HSMs). Even within our cloud infrastructure,
              your data remains "blind" to our platform administrators.
            </p>
            <p>
              Furthermore, our platform maintains granular **Audit Logs** that
              track every access attempt, modification, and deletion event.
              These logs provide the necessary transparency for pharmaceutical
              regulatory audits and GDPR compliance reviews. Our **Zero-Trust
              Access Control** model ensures that only authenticated users with
              specific roles can interact with sensitive PII or call data.
            </p>
          </section>

          {/* Section 5: DPIA and Breach Notification */}
          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              5. Accountability and Governance
            </h2>
            <p className="mb-6">
              We conduct regular **Data Protection Impact Assessments (DPIAs)**
              for any high-risk processing activities, particularly those
              involving large-scale AI analysis or sensitive health-related
              communications. This proactive approach allows us to identify and
              mitigate privacy risks before they manifest.
            </p>
            <p>
              In the highly unlikely event of a personal data breach, we have
              established rigorous **Breach Notification Procedures**. We commit
              to notifying our Clients without undue delay—and in any event
              within 72 hours—after becoming aware of a breach, providing full
              cooperation to help the Client meet their notification obligations
              to supervisory authorities and affected individuals.
            </p>
          </section>

          {/* Section 6: International Data Transfers */}
          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              6. Cross-Border Data Transfers
            </h2>
            <p>
              While our primary processing infrastructure is located within the
              European Economic Area (EEA), certain AI sub-processors may
              operate in other jurisdictions. We ensure that any international
              transfers are protected by **Standard Contractual Clauses (SCCs)**
              and supplementary safety measures, ensuring that the level of
              protection guaranteed by the GDPR is not undermined.
            </p>
          </section>

          {/* Contact and DPO */}
          <footer className="pt-20 border-t border-slate-200">
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              7. Submitting a GDPR Request
            </h2>
            <p className="mb-8">
              If you are a Data Subject whose information is processed by our
              platform on behalf of one of our Clients, please contact that
              Client (your employer or service provider) directly to exercise
              your rights. If you have inquiries regarding our compliance
              posture or wish to reach our Data Protection Officer, please
              contact:
            </p>
            <div className="bg-white border border-slate-200 p-8 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">
                Data Protection Officer
              </p>
              <p className="text-slate-600 mb-4">
                Attn: Privacy & Regulatory Affairs
              </p>
              <p className="text-blue-600 font-medium">
                dpo@enterprise-saas-platform.com
              </p>
              <p className="text-slate-500 mt-2">
                1024 GDPR Way, Dublin, Ireland
              </p>
            </div>
            <p className="mt-12 text-sm text-slate-400 italic text-center">
              Document Ref: GDPR-v4.0 | Effective 2026
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default GDPRCompliance;
