"use client";

import { useState, type ReactNode } from "react";
import { EmailResumeButton } from "@/components/email-resume-button";
import { ResumeViewer } from "@/components/resume-viewer";

export type ResumeVersion = {
  id: string;
  /** Label on the switch, e.g. "Condensed" or "Full length". */
  label: string;
  /** Public path of the PDF, e.g. "/resume.pdf". */
  pdf: string;
  /** Name the file downloads (and is shared) as. */
  fileName: string;
  /** Accessible title for the rendered pages. */
  title: string;
  emailBody: string;
};

const button =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors";

/**
 * The /resume header actions and viewer. With more than one version, a switch picks
 * which résumé is shown; Download PDF and Email it always use the version on screen.
 */
export function ResumeWorkspace({
  heading,
  versions,
  siteUrl,
  emailSubject,
}: {
  heading: ReactNode;
  versions: ResumeVersion[];
  siteUrl: string;
  emailSubject: string;
}) {
  const [active, setActive] = useState(0);
  const version = versions[active];

  return (
    <>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        {heading}
        <div className="flex flex-wrap items-center gap-2">
          {versions.length > 1 ? (
            <div role="group" aria-label="Résumé version" className="inline-flex rounded-full border border-line-strong p-0.5">
              {versions.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    i === active ? "bg-accent-soft text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          ) : null}
          <a href={version.pdf} download={version.fileName} className={`${button} bg-fg text-bg hover:opacity-85`}>
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M8 2v8.5M4.5 7 8 10.5 11.5 7M2.5 13.5h11" />
            </svg>
            Download PDF
          </a>
          <EmailResumeButton
            pdfPath={version.pdf}
            publicUrl={`${siteUrl}${version.pdf}`}
            fileName={version.fileName}
            subject={emailSubject}
            body={version.emailBody}
            className={`${button} border border-line-strong text-fg hover:border-fg`}
          />
        </div>
      </div>

      <div className="mt-8">
        {/* key: a new version mounts a fresh viewer, so the old pages never linger. */}
        <ResumeViewer key={version.pdf} src={version.pdf} title={version.title} />
      </div>
    </>
  );
}
