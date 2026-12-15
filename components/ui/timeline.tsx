// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  type CSSProperties,
  useMemo,
  useRef,
  useSyncExternalStore,
  useLayoutEffect,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export type TimelineMilestone = {
  id: string;
  year: string;
  content: string;
};

type JourneyItem = TimelineMilestone;

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
  milestones: TimelineMilestone[];
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_TIMELINE_QUERY = "(max-width: 600px)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);

  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;

  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

function useMobileTimeline() {
  return useSyncExternalStore(
    (callback) => {
      const mediaQueryList = window.matchMedia(MOBILE_TIMELINE_QUERY);
      mediaQueryList.addEventListener("change", callback);
      return () => mediaQueryList.removeEventListener("change", callback);
    },
    () => window.matchMedia(MOBILE_TIMELINE_QUERY).matches,
    () => false,
  );
}

export default function Timeline({
  title = "Milestones in the making of Autopack.",
  periodLabel = "1978 — 2018",
  textColor = "#172127",
  mutedTextColor = "#58636a",
  activeColor = "#244de3",
  backgroundColor = "#f4f2ec",
  imageUrl = "/img/plant/2.jpg",
  imageAlt = "Autopack filling and capping equipment on a production floor",
  duration,
  scrollDuration = 1.2,
  milestones,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const mobileLayout = useMobileTimeline();
  const allJourneyItems = useMemo<JourneyItem[]>(
    () => [...milestones].sort((a, b) => Number(a.year) - Number(b.year)),
    [milestones],
  );
  const topJourneyData = useMemo(
    () => allJourneyItems.filter((_, index) => index % 2 === 0),
    [allJourneyItems],
  );
  const bottomJourneyData = useMemo(
    () => allJourneyItems.filter((_, index) => index % 2 === 1),
    [allJourneyItems],
  );
  const panelWidth = Math.max(
    (topJourneyData.length * 30 + Math.max(0, topJourneyData.length - 1) * 15) / 0.8,
    (bottomJourneyData.length * 25 + Math.max(0, bottomJourneyData.length - 1) * 20 + 7) / 0.66,
  ) + 2;
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);
  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = wholeSliderRef.current;
    if (!section || !viewport || !track) return;

    if (reducedMotion || mobileLayout || allJourneyItems.length === 0) {
      gsap.set(track, { clearProps: "transform" });
      return;
    }

    const context = gsap.context(() => {
      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};
      const trackWidth = 5 + 30 + 5 + panelWidth + 5;
      gsap.set(track, { width: `${trackWidth}vw`, x: 0 });
      let horizontal: gsap.core.Timeline | undefined;

      const build = () => {
        const horizontalDistance = Math.max(0, track.scrollWidth - viewport.clientWidth);
        if (horizontalDistance < 1) return;

        const line = section.querySelector<HTMLElement>(".journey-line");
        const items = allJourneyItems;

        items.forEach((item) => {
          const title = section.querySelector<HTMLElement>(`.title-${item.id}`);
          const description = section.querySelector<HTMLElement>(`.description-${item.id}`);
          if (title) titleSplits[item.id] = new SplitText(title, { type: "lines", mask: "lines" });
          if (description) descriptionSplits[item.id] = new SplitText(description, { type: "lines", mask: "lines" });
          gsap.set(`.jl-${item.id}`, {
            scaleY: 0,
            transformOrigin: topJourneyData.some((topItem) => topItem.id === item.id) ? "bottom bottom" : "top top",
          });
          gsap.set(`.jd-${item.id}`, { scale: 0 });
        });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            pin: section,
            start: "top top",
            end: `+=${horizontalDistance}`,
            scrub: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        timeline.to(track, { x: -horizontalDistance, duration: 1 }, 0);
        if (line) timeline.to(line, { width: "98%", duration: 1 }, 0);

        items.forEach((item, index) => {
          const position = items.length === 1 ? 0.08 : 0.04 + (index / (items.length - 1)) * 0.62;
          const titleLines = titleSplits[item.id]?.lines ?? [];
          const descriptionLines = descriptionSplits[item.id]?.lines ?? [];
          timeline
            .to(`.jl-${item.id}`, { scaleY: 1, duration: Math.min(0.12, normalizedDuration * 0.08) }, position)
            .to(`.jd-${item.id}`, { scale: 1, duration: Math.min(0.12, normalizedDuration * 0.08) }, position)
            .fromTo(titleLines, { yPercent: 100 }, { yPercent: 0, duration: Math.min(0.16, normalizedDuration * 0.12), stagger: 0.02, ease: "power2.out" }, position + 0.08)
            .fromTo(descriptionLines, { yPercent: 100 }, { yPercent: 0, duration: Math.min(0.16, normalizedDuration * 0.12), stagger: 0.02, ease: "power2.out" }, position + 0.08);
        });
        return timeline;
      };

      horizontal = build();
      const resizeObserver = new ResizeObserver(() => {
        horizontal?.scrollTrigger?.kill();
        horizontal?.kill();
        Object.values(titleSplits).forEach((split) => split?.revert());
        Object.values(descriptionSplits).forEach((split) => split?.revert());
        Object.keys(titleSplits).forEach((key) => delete titleSplits[key]);
        Object.keys(descriptionSplits).forEach((key) => delete descriptionSplits[key]);
        horizontal = build();
        ScrollTrigger.refresh();
      });
      resizeObserver.observe(viewport);
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      ScrollTrigger.refresh();

      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("load", refresh);
        horizontal?.scrollTrigger?.kill();
        horizontal?.kill();
        Object.values(titleSplits).forEach((split) => split?.revert());
        Object.values(descriptionSplits).forEach((split) => split?.revert());
      };
    }, section);

    return () => context.revert();
  }, [allJourneyItems, mobileLayout, normalizedDuration, panelWidth, reducedMotion, topJourneyData]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="timeline-journey relative w-full"
      style={sectionStyle}
    >
      <h2 className="sr-only">{title}</h2>
      <ol className="sr-only" aria-label="Autopack company history">
        {allJourneyItems.map((item) => (
          <li key={`accessible-${item.id}`}>
            <time dateTime={item.year}>{item.year}</time> — {item.content}
          </li>
        ))}
      </ol>
      <div className="timeline-journey__static" aria-hidden="true">
        <div className="timeline-journey__static-image">
          <Image src={imageUrl} alt="" fill sizes="(min-width: 900px) 32vw, 100vw" />
        </div>
        <div>
          <p className="about-eyebrow">Company history · {periodLabel}</p>
          <h3>{title}</h3>
          <ol>
            {allJourneyItems.map((item) => (
              <li key={`static-${item.id}`}>
                <time dateTime={item.year}>{item.year}</time>
                <p>{item.content}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="timeline-journey__animated" aria-hidden="true">
      <div ref={viewportRef} className="timeline-journey__viewport">
        <div
          ref={wholeSliderRef}
          className="timeline-journey__track mr-[2vw] flex h-[30vw] items-center gap-[5vw] px-[5vw]"
        >
          <div className="relative h-full w-[30vw] shrink-0 overflow-hidden rounded-[1vw] max-[600px]:h-[65vw] max-[600px]:w-[85vw] max-[600px]:rounded-[5vw]">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              sizes="(min-width: 900px) 30vw, 85vw"
              draggable={false}
              className="object-cover"
            />
          </div>

          <div className="timeline-journey__panel relative h-full" style={{ width: `${panelWidth}vw` }}>
            <div className="absolute left-0 top-[49%] flex h-fit w-full -translate-y-1/2 items-center">
              <div
                className="h-[.8vw] max-[600px]:h-[2vw] max-[600px]:w-[2vw] w-[.8vw] rounded-full"
                style={activeStyle}
              ></div>
              <div
                className="h-px w-[0%] rounded-full journey-line"
                style={activeStyle}
              ></div>
              <div
                className="h-[.8vw] max-[600px]:h-[2vw] max-[600px]:w-[2vw] w-[.8vw] rounded-full"
                style={activeStyle}
              ></div>
            </div>

            <div className="flex h-1/2 w-full items-center justify-start gap-[.5vw]">
              <div className="h-full w-[20%] pt-[2vw] max-[600px]:h-fit max-[600px]:pt-[5vw]">
                <h2 className="w-[65%]  text-[3vw] leading-[0.95] max-[600px]:text-[8.5vw]">
                  {title}
                </h2>
              </div>

              <div className="w-full flex h-full gap-x-[15vw] max-[600px]:gap-x-[40vw]">
                {topJourneyData.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[30vw] px-[3vw] max-[600px]:flex max-[600px]:w-[70vw] max-[600px]:flex-col max-[600px]:px-[7vw]"
                  >
                    <div className="w-full absolute left-0 bottom-0 top-0 h-full">
                      <div
                        className={`size-[1vw] max-[600px]:size-[2.5vw] translate-x-[-50%] relative aspect-square rounded-full jd-${item.id}`}
                        style={activeStyle}
                      ></div>
                      <div
                        className={`h-[94%] w-px origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      ></div>
                    </div>

                    <div className="mt-[-1vw] space-y-[1vw] max-[600px]:mt-[-2vw]">
                      <h4
                        className={`title-${item.id}  text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}
                      >
                        {item.year}
                      </h4>
                      <p
                        className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:w-[90%] max-[600px]:text-[4.8vw]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-1/2 flex items-center justify-start w-full">
              <div className="w-[34%] pt-[2vw] max-[600px]:pt-[5vw] max-[600px]:w-[30%] h-full">
                <p
                  className=" text-[1.65vw] leading-none max-[600px]:text-[4.2vw]"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="w-full flex h-full gap-x-[20vw] ml-[7vw] max-[600px]:gap-x-[40vw] max-[600px]:ml-[7vw]">
                {bottomJourneyData.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[25vw] px-[3vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]"
                  >
                    <div className="w-full absolute left-0 bottom-[-1%] h-full">
                      <div
                        className={`h-[94%] origin-top w-px rounded-full max-[600px]:h-full jl-${item.id}`}
                        style={activeStyle}
                      ></div>
                      <div
                        className={`size-[1vw] max-[600px]:size-[2.5vw] translate-x-[-50%] relative w-auto aspect-square rounded-full jd-${item.id}`}
                        style={activeStyle}
                      ></div>
                    </div>

                    <div className="flex h-full w-full flex-col justify-end space-y-[1vw]">
                      <h4
                        className={`title-${item.id}  text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}
                      >
                        {item.year}
                      </h4>
                      <p
                        className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:w-[90%] max-[600px]:text-[4.8vw]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
