"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { machineHref, modelLabel, type Machine } from "@/lib/catalog";

gsap.registerPlugin(ScrollTrigger);

const SECTION_HEIGHT_PER_ITEM = 14;
const FOCUS_POSITION = 0.75;

type RollItem = {
  id: string;
  title: string;
  image: string | null;
  description: string;
  model: string;
  href: string;
};

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

function wrapProgress(value: number) {
  const wrappedValue = value % 1;
  return wrappedValue < 0 ? wrappedValue + 1 : wrappedValue;
}

function getCircularPosition(
  progress: number,
  radiusX: number,
  radiusY: number,
  angleOffset: number,
) {
  const angle = progress * Math.PI * 2 + angleOffset;

  return {
    x: Math.sin(angle) * radiusX,
    y: Math.cos(angle) * radiusY,
    horizontalDepth: Math.sin(angle),
  };
}

function getStrength(value: number) {
  return gsap.utils.clamp(0, 1, (value + 1) / 2);
}

function shapeFocus(strength: number, start: number, power: number) {
  const normalized = gsap.utils.clamp(0, 1, (strength - start) / (1 - start));
  return Math.pow(normalized, power);
}

function smoothStep(value: number, start: number, end: number) {
  const normalized = gsap.utils.clamp(0, 1, (value - start) / (end - start));
  return normalized * normalized * (3 - 2 * normalized);
}

export default function CircularSplitRoll({
  machines,
}: {
  machines: Machine[];
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const items = useMemo<RollItem[]>(
    () =>
      machines.map((machine) => ({
        id: machine.slug,
        title: machine.name,
        image: machine.images[0] ?? null,
        description: machine.summary,
        model: machine.models.length ? modelLabel(machine) : "",
        href: machineHref(machine),
      })),
    [machines],
  );

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    if (!root || !pin || !items.length || prefersReducedMotion) return;

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        let scrollTrigger: ScrollTrigger | undefined;
        let onResize: (() => void) | undefined;
        const context = gsap.context(() => {
          const titleNodes = Array.from(
            root.querySelectorAll<HTMLElement>(".circular-roll__title"),
          );
          const imageNodes = Array.from(
            root.querySelectorAll<HTMLElement>(".circular-roll__image"),
          );
          const total = items.length;
          if (!total) return;

          const render = (scrollProgress: number) => {
            progressRef.current = scrollProgress;

            const width = document.documentElement.clientWidth;
            const height = document.documentElement.clientHeight;
            const compactLayout = width < 1100;
            const titleRadiusX = width * (compactLayout ? 0.05 : 0.065);
            const titleRadiusY = Math.min(270, height * 0.26);
            const titleCenterX = width * (compactLayout ? 0.1 : 0.2);
            const titleWidth = Math.min(
              width * (compactLayout ? 0.2 : 0.25),
              420,
            );
            const imageRadius = Math.min(height * 0.5, width * 0.46);
            const cardWidth = Math.min(width * 0.4, height * 0.46, 500);
            const cardHeight = cardWidth * 0.75;
            const itemProgress =
              total > 1 ? (scrollProgress * (total - 1)) / total : 0;
            const nextIndex = Math.min(
              total - 1,
              Math.round(scrollProgress * (total - 1)),
            );

            root.style.setProperty("--circular-card-width", `${cardWidth}px`);
            root.style.setProperty("--circular-card-height", `${cardHeight}px`);
            root.style.setProperty(
              "--circular-title-center-x",
              `${titleCenterX}px`,
            );
            root.style.setProperty("--circular-title-width", `${titleWidth}px`);

            titleNodes.forEach((node, index) => {
              node.dataset.active = String(index === nextIndex);
              const localProgress = wrapProgress(
                index / total - itemProgress + FOCUS_POSITION,
              );
              const position = getCircularPosition(
                localProgress,
                titleRadiusX,
                titleRadiusY,
                Math.PI,
              );
              const focus = shapeFocus(
                getStrength(position.horizontalDepth),
                0.4,
                2.4,
              );
              const frontVisibility = smoothStep(
                position.horizontalDepth,
                0,
                0.3,
              );

              gsap.set(node, {
                x: position.x,
                y: position.y,
                xPercent: -50,
                yPercent: -50,
                scale: gsap.utils.interpolate(0.7, 1.16, focus),
                autoAlpha:
                  frontVisibility * gsap.utils.interpolate(0.12, 1, focus),
                color: gsap.utils.interpolate("#657985", "#172d3d", focus),
                zIndex: Math.round(gsap.utils.interpolate(1, 30, focus)),
                transformOrigin: "50% 50%",
              });
            });

            imageNodes.forEach((node, index) => {
              node.dataset.active = String(index === nextIndex);
              const localProgress = wrapProgress(
                index / total - itemProgress + FOCUS_POSITION,
              );
              const position = getCircularPosition(
                localProgress,
                imageRadius,
                imageRadius,
                Math.PI,
              );
              const facingDepth = position.horizontalDepth;
              const arcVisibility = smoothStep(facingDepth, 0, 0.28);
              const focus = shapeFocus(getStrength(facingDepth), 0.42, 2.6);
              const relativeAngle = Math.atan2(
                Math.sin(localProgress * Math.PI * 2 - Math.PI * 1.5),
                Math.cos(localProgress * Math.PI * 2 - Math.PI * 1.5),
              );

              gsap.set(node, {
                x: -position.x,
                y: position.y,
                xPercent: -50,
                yPercent: -50,
                scale: gsap.utils.interpolate(0.6, 1.24, focus),
                rotation: relativeAngle * 8,
                autoAlpha:
                  arcVisibility * gsap.utils.interpolate(0.12, 1, focus),
                zIndex: Math.round(gsap.utils.interpolate(1, 40, focus)),
                transformOrigin: "50% 50%",
              });
            });

            if (nextIndex !== activeIndexRef.current) {
              activeIndexRef.current = nextIndex;
              setActiveIndex(nextIndex);
            }
          };

          render(0);

          scrollTrigger = ScrollTrigger.create({
            trigger: root,
            start: "top top",
            end: () =>
              `+=${Math.round((window.innerHeight * SECTION_HEIGHT_PER_ITEM * total) / 100)}`,
            pin,
            scrub: 0.8,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              render(self.progress);
            },
          });

          onResize = () => {
            render(progressRef.current);
            ScrollTrigger.refresh();
          };
          window.addEventListener("resize", onResize);
        }, root);

        return () => {
          if (onResize) window.removeEventListener("resize", onResize);
          scrollTrigger?.kill();
          context.revert();
        };
      },
    );

    return () => media.revert();
  }, [items, prefersReducedMotion]);

  if (!items.length) return null;

  const activeItem = items[activeIndex] ?? items[0];
  const activeNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(items.length).padStart(2, "0");

  return (
    <div ref={rootRef} className="circular-roll">
      <div ref={pinRef} className="circular-roll__pin">
        <div className="circular-roll__stage" aria-hidden="true">
          <div className="circular-roll__column circular-roll__column--titles">
            {items.map((item) => (
              <div
                key={item.id}
                className="circular-roll__title"
                data-machine-id={item.id}
              >
                {item.title}
              </div>
            ))}
          </div>
          <div className="circular-roll__column circular-roll__column--images">
            {items.map((item) => (
              <div
                key={item.id}
                className="circular-roll__image"
                data-machine-id={item.id}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1200px) 22vw, 35vw"
                    className="circular-roll__photo"
                  />
                ) : (
                  <span className="circular-roll__missing">
                    Machine photograph awaiting publication
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="circular-roll__details" data-machine-id={activeItem.id}>
          <div className="circular-roll__copy">
            <p className="circular-roll__model">
              {activeItem.model || "Machine"}
              {!activeItem.image && (
                <span>Photograph awaiting publication</span>
              )}
            </p>
            <h3>{activeItem.title}</h3>
            <p className="circular-roll__summary">{activeItem.description}</p>
          </div>
          <div className="circular-roll__actions">
            <span className="circular-roll__counter">
              {activeNumber} <i>/</i> {totalNumber}
            </span>
            <div className="circular-roll__progress" aria-hidden="true">
              <span
                style={{
                  transform: `scaleX(${items.length > 1 ? activeIndex / (items.length - 1) : 1})`,
                }}
              />
            </div>
            <Link href={activeItem.href} className="circular-roll__link">
              View machine <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="circular-roll__grid">
        {items.map((item) => (
          <article key={item.id} className="circular-roll__card">
            <Link href={item.href} className="circular-roll__card-link">
              <div className="circular-roll__card-image">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 600px) 45vw, (max-width: 767px) 30vw"
                    className="circular-roll__card-photo"
                  />
                ) : (
                  <span className="circular-roll__missing">
                    Machine photograph awaiting publication
                  </span>
                )}
              </div>
              <div className="circular-roll__card-copy">
                <p className="circular-roll__model">
                  {item.model || "Machine"}
                </p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
