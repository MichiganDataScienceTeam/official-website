import loadStaticData from "@/shared/static";

import HeadContent from "@/components/headContent";
import Hero from "@/components/hero";
import Layout from "@/components/layout";
import RecruitingCard, { isTimelineClosed } from "@/components/recruitingCard";
import Markdown from "markdown-to-jsx";

export default function Join({ join_info, faq, timeline, timelineClosed }) {
  return (
    <Layout>
      <HeadContent
        title={"Michigan Data Science Team - Join Today"}
        description={
          "Are you curious about harnessing the power of data to drive insights and make informed decisions? Join our community of data enthusiasts and collaborate with like-minded students to tackle real-world challenges. Whether you're an experienced data scientist or just getting started with the fundamentals, MDST provides a supportive environment for learning, growing, and contributing to meaningful projects."
        }
      />

      <Hero title="Joining MDST" />
      {/* After the deadline the closed card goes first: the steps below still
          describe the last round, and a phone visitor would otherwise scroll
          through all of them before learning applications are closed. */}
      {timelineClosed && (
        <div className="container mx-auto mb-12 px-2 sm:px-7 max-w-3xl">
          <RecruitingCard timeline={timeline} closedAtBuild={timelineClosed} />
        </div>
      )}
      <div className="container mx-auto mb-16 px-2">
        <div className="mb-8">
          <Markdown className="markdown font-light">{join_info}</Markdown>
        </div>
      </div>
      <div className="container mx-auto px-2 sm:px-7 pb-24 justify-center grid md:grid-flow-col grid-flow-row gap-8">
        {!timelineClosed && (
          <div>
            <RecruitingCard timeline={timeline} closedAtBuild={timelineClosed} />
          </div>
        )}

        <div className="container mx-auto px-2">
          <Markdown id="FAQ" className="markdown font-light">{faq}</Markdown>
        </div>
      </div>
    </Layout>
  );
}
export async function getStaticProps() {
  const join_info = loadStaticData("join.md");
  const faq = loadStaticData("faq.md");
  const timeline = loadStaticData("timeline.json");

  return {
    props: { join_info, faq, timeline, timelineClosed: isTimelineClosed(timeline) },
  };
}
