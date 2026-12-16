"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, MoveUpRight } from "lucide-react";
import gsap from "gsap";
import type { Machine } from "@/lib/catalog";

const frames = [
  { label: "Overview", zoom: 1, x: "50%" },
  { label: "Closer", zoom: 1.2, x: "52%" },
  { label: "Detail", zoom: 1.42, x: "59%" },
] as const;

export function MachineMotionPreview({ machine }: { machine: Machine }) {
  const [activeFrame, setActiveFrame] = useState(0);
  const activeFrameRef = useRef(0);
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLSpanElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const transitionRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const art = artRef.current;
    const image = imageRefs.current[0];
    if (!root || !art || !image) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const context = gsap.context(() => {
      const images = imageRefs.current.filter(
        (element): element is HTMLDivElement => element !== null,
      );
      gsap.set(images, { autoAlpha: 0, yPercent: 0, rotation: 0 });
      gsap.set(image, { autoAlpha: 1 });
      if (reducedMotion) return;

      gsap.fromTo(
        root.querySelectorAll("[data-enter]"),
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
      if (sheenRef.current) {
        gsap.fromTo(
          sheenRef.current,
          { backgroundPosition: "145% center" },
          {
            backgroundPosition: "-35% center",
            duration: 1.25,
            delay: 0.35,
            ease: "power2.inOut",
          },
        );
      }
    }, root);

    return () => {
      transitionRef.current?.kill();
      context.revert();
    };
  }, []);

  useEffect(() => {
    const art = artRef.current;
    const floor = floorRef.current;
    const stage = stageRef.current;
    if (
      !art ||
      !floor ||
      !stage ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const float = gsap
      .timeline({
        repeat: -1,
        yoyo: true,
        defaults: { duration: 2.8, ease: "sine.inOut" },
      })
      .to(art, { y: -8 }, 0)
      .to(floor, { scaleX: 0.88, opacity: 0.55 }, 0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) float.resume();
        else float.pause();
      },
      { threshold: 0.1 },
    );
    observer.observe(stage);

    return () => {
      observer.disconnect();
      float.kill();
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const art = artRef.current;
    if (
      !stage ||
      !art ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    )
      return;

    gsap.set(art, {
      transformPerspective: 1200,
      transformOrigin: "center center",
    });
    const rotateX = gsap.quickTo(art, "rotationX", {
      duration: 0.7,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(art, "rotationY", {
      duration: 0.7,
      ease: "power3.out",
    });
    const onMove = (event: PointerEvent) => {
      const bounds = stage.getBoundingClientRect();
      const x = Math.max(
        -1,
        Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
      );
      const y = Math.max(
        -1,
        Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
      );
      rotateY(x * 5);
      rotateX(y * -3);
    };
    const onLeave = () => {
      rotateX(0);
      rotateY(0);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(art);
    };
  }, []);

  const selectFrame = (next: number) => {
    const previous = activeFrameRef.current;
    if (next === previous) return;
    activeFrameRef.current = next;
    setActiveFrame(next);

    const outgoing = imageRefs.current[previous];
    const incoming = imageRefs.current[next];
    if (!outgoing || !incoming) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(outgoing, { autoAlpha: 0, yPercent: 0, rotation: 0 });
      gsap.set(incoming, { autoAlpha: 1, yPercent: 0, rotation: 0 });
      return;
    }

    transitionRef.current?.kill();
    imageRefs.current.forEach((element, index) => {
      if (!element || index === previous || index === next) return;
      gsap.set(element, { autoAlpha: 0, yPercent: 0, rotation: 0 });
    });
    transitionRef.current = gsap
      .timeline()
      .to(
        outgoing,
        {
          yPercent: -115,
          rotation: -3,
          autoAlpha: 0,
          duration: 0.34,
          ease: "power2.in",
        },
        0,
      )
      .fromTo(
        incoming,
        { yPercent: 115, rotation: 3, autoAlpha: 0 },
        {
          yPercent: 0,
          rotation: 0,
          autoAlpha: 1,
          duration: 0.68,
          ease: "back.out(1.15)",
        },
        0.08,
      );

    if (sheenRef.current) {
      gsap.fromTo(
        sheenRef.current,
        { backgroundPosition: "145% center" },
        {
          backgroundPosition: "-35% center",
          duration: 0.95,
          ease: "power2.inOut",
        },
      );
    }
  };

  const quoteHref = `/quote?machine=${machine.slug}`;

  return (
    <section
      ref={rootRef}
      className="machine-motion"
      aria-labelledby="machine-motion-title"
    >
      <div className="machine-motion__body">
        <div className="machine-motion__intro" data-enter>
          <p className="machine-motion__eyebrow">
            {machine.category} / {machine.subcategory} · {machine.automation}
          </p>
          <h1 id="machine-motion-title">{machine.name}</h1>
          <p className="machine-motion__summary">{machine.summary}</p>
          <div className="machine-motion__models">
            <span className="machine-motion__label">Published models</span>
            <ul>
              {machine.models.map((model) => (
                <li key={model}>{model}</li>
              ))}
            </ul>
          </div>
          <Link href={quoteHref} className="machine-motion__cta">
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href={`/machines/${machine.category}/${machine.slug}`}
            className="machine-motion__text-link"
          >
            View current product page{" "}
            <MoveUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="machine-motion__visual" data-enter>
          <div className="machine-motion__visual-meta">
            <span>Autopack / {machine.models[0]}</span>
            <span>
              Machine study · {String(activeFrame + 1).padStart(2, "0")} /{" "}
              {String(frames.length).padStart(2, "0")}
            </span>
          </div>
          <div ref={stageRef} className="machine-motion__stage">
            <span className="machine-motion__ambient" aria-hidden="true" />
            <span className="machine-motion__word" aria-hidden="true">
              CF-70
            </span>
            <div ref={artRef} className="machine-motion__art">
              {frames.map((frame, index) => (
                <div
                  key={frame.label}
                  ref={(element) => {
                    imageRefs.current[index] = element;
                  }}
                  className={`machine-motion__frame${activeFrame === index ? " is-active" : ""}`}
                  aria-hidden={activeFrame !== index}
                >
                  <Image
                    src={machine.images[0]}
                    alt={
                      activeFrame === index
                        ? `${machine.name} product photograph`
                        : ""
                    }
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1100px) 52vw, 100vw"
                    draggable={false}
                    style={{
                      objectFit: "contain",
                      objectPosition: `${frame.x} center`,
                      transform: `scale(${frame.zoom})`,
                    }}
                  />
                </div>
              ))}
              <span
                ref={sheenRef}
                className="machine-motion__sheen"
                aria-hidden="true"
              />
            </div>
            <span
              ref={floorRef}
              className="machine-motion__floor"
              aria-hidden="true"
            />
            <span className="machine-motion__hint">
              <MoveUpRight size={13} aria-hidden="true" /> Move across the image
            </span>
          </div>
          <div
            className="machine-motion__gallery"
            role="group"
            aria-label="Change image framing"
          >
            {frames.map((frame, index) => (
              <button
                key={frame.label}
                type="button"
                aria-pressed={activeFrame === index}
                onClick={() => selectFrame(index)}
                className={`machine-motion__thumb${activeFrame === index ? " is-active" : ""}`}
              >
                <span
                  className="machine-motion__thumb-image"
                  style={{
                    backgroundImage: `url("${machine.images[0]}")`,
                    backgroundPosition: `${frame.x} center`,
                    backgroundSize: `${frame.zoom * 110}%`,
                  }}
                />
                <span>{frame.label}</span>
              </button>
            ))}
            <span className="machine-motion__gallery-note">
              Framing studies from the published product image
            </span>
          </div>
        </div>

        <aside
          className="machine-motion__facts"
          data-enter
          aria-label="Published specifications"
        >
          <p className="machine-motion__label">Key specifications</p>
          <dl>
            {machine.specs.map((spec, index) => (
              <div key={spec.label}>
                <dt>
                  <span>0{index + 1}</span>
                  {spec.label}
                </dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
          {machine.suitableFor && (
            <div className="machine-motion__suitable">
              <span className="machine-motion__label">Suitable for</span>
              <p>{machine.suitableFor}</p>
            </div>
          )}
          <Link href={quoteHref} className="machine-motion__arrow-link">
            Discuss this machine <ArrowLeft size={15} aria-hidden="true" />
          </Link>
        </aside>
      </div>
      <p className="machine-motion__disclaimer">
        Preview only · Machine copy and specifications come from Autopack’s
        published catalogue. The three selectable framings use the same
        published product photograph.
      </p>
    </section>
  );
}
