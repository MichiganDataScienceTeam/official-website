import { useEffect, useState } from "react";
import Link from "next/link";
import Timeline from "@/components/timeline";

// Past the deadline in config/timeline.json ("closes_at")? Checked once at
// build time (passed in as closedAtBuild, so a rebuilt page never flashes the
// old schedule) and again on the visitor's clock, so a page built before the
// deadline still switches over once it passes.
export function isTimelineClosed(timeline, now = Date.now()) {
  if (!timeline.closes_at || !timeline.closed) return false;
  return now > new Date(timeline.closes_at).getTime();
}

export default function RecruitingCard({
  timeline,
  closedAtBuild = false,
  className = "",
  titleClassName = "",
}) {
  const [closed, setClosed] = useState(closedAtBuild);
  useEffect(() => {
    setClosed(isTimelineClosed(timeline));
  }, [timeline]);

  if (!closed) {
    return (
      <div className={`bg-grey p-4 sm:p-8 rounded-lg ${className}`}>
        <h2 className={`text-3xl font-bold mb-4 ${titleClassName}`}>{timeline.title}</h2>
        <Timeline events={timeline.events} />
      </div>
    );
  }

  const next = timeline.closed;
  return (
    <div className={`bg-grey p-4 sm:p-8 rounded-lg ${className}`}>
      <h2 className={`text-3xl font-bold mb-4 ${titleClassName}`}>{next.title}</h2>
      {next.message && (
        <p className="mb-4 text-base font-normal text-white">{next.message}</p>
      )}
      {next.events?.length > 0 && <Timeline events={next.events} />}
      {next.external && (
        <Link
          href={next.external.link}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline"
        >
          {next.external.name}
        </Link>
      )}
    </div>
  );
}
