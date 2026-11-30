import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { ResumeWorkspace, type ResumeVersion } from "@/components/resume-workspace";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${site.name}'s résumé: ${site.role} (${site.focus}).`,
};

export default function ResumePage() {
  const base = site.name.replace(/\s+/g, "-");
  const role = `${site.role}, ${site.focus}`;
  const versions: ResumeVersion[] = [
    {
      id: "condensed",
      label: "Condensed",
      pdf: site.resumePdf,
      fileName: `${base}-Resume.pdf`,
      title: `${site.name} résumé`,
      emailBody: `${site.name}'s résumé (${role}). Portfolio: ${site.url}`,
    },
  ];
  // The switch appears only once public/resume-full.pdf exists, so it never points at a missing file.
  if (existsSync(join(process.cwd(), "public", site.resumeFullPdf))) {
    versions.push({
      id: "full",
      label: "Full length",
      pdf: site.resumeFullPdf,
      fileName: `${base}-Resume-Full.pdf`,
      title: `${site.name} résumé, full length`,
      emailBody: `${site.name}'s full-length résumé (${role}). Portfolio: ${site.url}`,
    });
  }

  return (
    <div className="mx-auto max-w-[880px] px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
      <ResumeWorkspace
        heading={
          <div>
            <p className="eyebrow">Résumé</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg">{site.name}</h1>
            <p className="mt-1 text-sm text-muted">
              {site.role} ({site.focus})
            </p>
          </div>
        }
        versions={versions}
        siteUrl={site.url}
        emailSubject={`Résumé: ${site.name}, ${site.role}`}
      />
    </div>
  );
}
