import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { stats } from "../data/content";

const GITHUB_STATS = `https://github-readme-stats.vercel.app/api?username=${stats.githubUsername}&show_icons=true&hide_border=true&bg_color=00000000&title_color=22d3ee&text_color=b8b8d1&icon_color=8b5cf6&ring_color=8b5cf6`;
const GITHUB_STREAK = `https://github-readme-streak-stats.herokuapp.com/?user=${stats.githubUsername}&hide_border=true&background=00000000&stroke=00000000&ring=8b5cf6&fire=22d3ee&currStreakLabel=22d3ee&sideLabels=b8b8d1&currStreakNum=ede9fe&sideNums=ede9fe&dates=605f78`;
const LEETCODE_CARD = `https://leetcard.jacoblin.cool/${stats.leetcodeUsername}?theme=dark&font=Inter&ext=heatmap`;

/** Third-party stat-card services occasionally go down (rate limits, cold starts).
 *  Rather than show a broken-image icon, quietly collapse to nothing on error. */
function LiveStatImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="w-full"
      onError={() => setFailed(true)}
    />
  );
}

export default function StatsSection() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Live Stats"
          title="GitHub & LeetCode activity"
          subtitle="Pulled live — updates automatically as I ship code and solve problems."
          number="07"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl glass p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-ink">GitHub</h3>
                <a
                  href={`https://github.com/${stats.githubUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-300 hover:underline"
                >
                  View Profile <ExternalLink size={12} />
                </a>
              </div>
              <div className="mt-4 space-y-3 overflow-hidden rounded-xl">
                <LiveStatImage src={GITHUB_STATS} alt="GitHub stats for HarshitBihani" />
                <LiveStatImage src={GITHUB_STREAK} alt="GitHub streak for HarshitBihani" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl glass p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-ink">LeetCode</h3>
                <a
                  href={`https://leetcode.com/${stats.leetcodeUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-300 hover:underline"
                >
                  View Profile <ExternalLink size={12} />
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl">
                <LiveStatImage src={LEETCODE_CARD} alt="LeetCode stats for harshit_bihani" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
