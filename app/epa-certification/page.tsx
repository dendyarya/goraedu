import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import TradeIcon from "@/components/TradeIcon";
import { assertQuotes } from "@/lib/guides";
import { formatDate } from "@/lib/news";

export const metadata: Metadata = {
  title: "EPA Certification: Which One Do You Need? Section 608, 609, Lead RRP or Pesticide Applicator",
  description:
    "Four EPA certifications for trade work, side by side: who needs Section 608, Section 609, Lead RRP or pesticide applicator certification, in the rules' own words, with free practice tests.",
  alternates: { canonical: "/epa-certification/" },
};

const CHECKED = "2026-12-04";
const F82 = "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82";
const R = "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-R/part-745";
const P = "https://www.ecfr.gov/current/title-40/chapter-I/subchapter-E/part-171";

type Cert = {
  name: string;
  work: string;
  certifies: string;
  rule: string;
  href: string;
  cluster: string;
  facts: { text: string; quote: string; cite: string; url: string }[];
};

// Every quote is checked against the cluster's dated snapshot at build time (assertQuotes).
const CERTS: Cert[] = [
  {
    name: "EPA Section 608",
    work: "Maintaining, servicing, repairing or disposing of appliances containing refrigerant, such as air conditioners, refrigerators, chillers and freezers (MVACs serviced for consideration fall under Section 609, and disposing of small appliances, MVACs and MVAC-like appliances needs no certification)",
    certifies: "An EPA-approved technician certification program (exam)",
    rule: "40 CFR 82.161",
    href: "/epa-608/",
    cluster: "epa-608",
    facts: [
      {
        text: "Anyone who could reasonably be expected to open the refrigerant circuit while maintaining, servicing, repairing or disposing of appliances with a covered refrigerant must pass a certification exam from an approved program, with the certification types and exceptions that paragraph lists.",
        quote:
          "Any person who could be reasonably expected to violate the integrity of the refrigerant circuit during the maintenance, service, repair, or disposal of appliances (as follows in this paragraph) containing a class I or class II refrigerant or a non-exempt substitute refrigerant must pass a certification exam offered by an approved technician certification program.",
        cite: "40 CFR 82.161(a)(1)",
        url: `${F82}/subpart-F/section-82.161`,
      },
    ],
  },
  {
    name: "EPA Section 609",
    work: "Repairing or servicing motor vehicle air conditioners (MVACs) for consideration, and MVAC-like appliances, when the service involves the refrigerant",
    certifies: "A technician training and certification program approved by EPA",
    rule: "40 CFR 82.34 and 82.40",
    href: "/epa-609/",
    cluster: "epa-609",
    facts: [
      {
        text: "No one who repairs or services motor vehicle air conditioners for pay may do refrigerant work on them unless trained and certified by an EPA-approved program.",
        quote:
          "Unless any such person repairing or servicing an MVAC has been properly trained and certified by a technician certification program approved by the Administrator pursuant to § 82.40; and",
        cite: "40 CFR 82.34(a)(2)",
        url: `${F82}/subpart-B/section-82.34`,
      },
    ],
  },
  {
    name: "EPA Lead RRP",
    work: "Renovations for compensation that disturb painted surfaces in target housing (housing built before 1978, with stated exceptions) and child-occupied facilities",
    certifies:
      "EPA certifies the firm (where no EPA-authorized State or Tribal renovation program applies); the renovator completes a course accredited by EPA or an EPA-authorized State or Tribal program",
    rule: "40 CFR 745 Subpart E",
    href: "/lead-rrp/",
    cluster: "lead-rrp",
    facts: [
      {
        text: "Firms that do renovations for pay must apply to EPA for certification.",
        quote:
          "Firms that perform renovations for compensation must electronically apply to EPA for certification to perform renovations or dust sampling.",
        cite: "40 CFR 745.89(a)(1)",
        url: `${R}/subpart-E/section-745.89`,
      },
      {
        text: "A certified renovator is someone who completed a renovator course accredited by EPA or an EPA-authorized State or Tribal program.",
        quote:
          "A certified renovator is a renovator who has successfully completed a renovator course accredited by EPA or an EPA-authorized State or Tribal program.",
        cite: "40 CFR 745.83",
        url: `${R}/subpart-E/section-745.83`,
      },
    ],
  },
  {
    name: "Pesticide applicator",
    work: "Using or supervising the use of restricted use pesticides",
    certifies:
      "EPA, or a State, Tribal or Federal agency that issues certifications under a certification plan EPA approved",
    rule: "40 CFR Part 171",
    href: "/pesticide-applicator/",
    cluster: "pesticide-applicator",
    facts: [
      {
        text: "You count as a certified applicator only while you hold a certification issued under an EPA-approved plan that is valid where you work.",
        quote:
          "A person is a certified applicator for purposes of the Federal Insecticide, Fungicide and Rodenticide Act (FIFRA), 7 U.S.C. 136 et seq., only if the person holds a certification issued pursuant to a plan approved in accordance with this part and currently valid in the pertinent jurisdiction.",
        cite: "40 CFR 171.1(b)",
        url: `${P}/subpart-A/section-171.1`,
      },
    ],
  },
];

for (const c of CERTS)
  assertQuotes(
    c.cluster,
    c.facts.map((f) => f.quote),
  );

export default function EpaCertificationPage() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Certifications", href: "/certifications/" },
        { label: "EPA certification" },
      ]}
      title="EPA certification: which one do you need?"
      lead="“EPA certification” can mean four different things in the trades. Which one you need depends on the work you do: refrigeration and air conditioning, car air conditioning, renovation in older homes, or restricted use pesticides. Here they are side by side, with each rule in its own words."
      meta={
        <>
          Fact-checked against official sources (eCFR) · Last checked{" "}
          <time dateTime={CHECKED}>{formatDate(CHECKED)}</time>
        </>
      }
    >
      <div className="max-w-[72ch]">
        <div className="overflow-x-auto rounded-3xl border border-line">
          <table className="w-full text-left text-[0.9375rem]">
            <thead className="bg-panel">
              <tr>
                <th className="p-4 font-bold">Certification</th>
                <th className="p-4 font-bold">The work it covers</th>
                <th className="p-4 font-bold">Who certifies</th>
                <th className="p-4 font-bold">Federal rule</th>
              </tr>
            </thead>
            <tbody>
              {CERTS.map((c) => (
                <tr key={c.name} className="border-t border-line align-top">
                  <td className="p-4 font-semibold">
                    <Link href={c.href} className="text-low underline">
                      {c.name}
                    </Link>
                  </td>
                  <td className="p-4">{c.work}</td>
                  <td className="p-4">{c.certifies}</td>
                  <td className="p-4">{c.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {CERTS.map((c) => (
          <section key={c.name} className="mt-12">
            <h2 className="text-[1.75rem] font-bold">{c.name}</h2>
            <ul className="mt-5 space-y-6">
              {c.facts.map((f) => (
                <li key={f.cite} className="flex gap-3">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-low text-white">
                    <TradeIcon name="check" size={13} />
                  </span>
                  <div>
                    <p>{f.text}</p>
                    <blockquote className="mt-1.5 text-[0.9375rem] text-muted">&ldquo;{f.quote}&rdquo;</blockquote>
                    <a href={f.url} className="text-[0.9375rem] text-low underline" rel="noopener">
                      {f.cite}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5">
              <Link href={c.href} className="font-semibold text-low underline">
                {c.name}: free practice tests and study guides
              </Link>
            </p>
          </section>
        ))}

        <div className="mt-12 rounded-3xl border border-[#f3dca0] bg-hose-soft p-6">
          <h2 className="text-[1.25rem] font-bold">What this page does not cover</h2>
          <p className="mt-2">
            This page compares the federal rules only. States, Tribes and local governments can add their own
            requirements, and some EPA programs are run by authorized States, so check the rules where you work. goraedu
            is an independent study site: it does not certify anyone, and it is not affiliated with or endorsed by the
            U.S. EPA or any certification program.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
