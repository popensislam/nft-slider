import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Draggable from "gsap/Draggable";

gsap.registerPlugin(Draggable);

export type Slide = { name: string };

type Params = {
  items: Slide[];
  cardWidth: number;
  gap: number;
  onReady?: () => void;
};

export function useInfinitySlider({ items, cardWidth, gap, onReady }: Params) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const draggableRef = useRef<Draggable | null>(null);

  const safeItems: Slide[] = items.length ? items : [{ name: "" }];
  const len = safeItems.length;

  const [cloneCount, setCloneCount] = useState(8);
  const indexRef = useRef(0);

  // scale коэффициент (1 на обычных экранах, 1.25/1.5 и т.п. на 2K/4K если ты скейлишь)
  const getScale = () => {
    const vp = viewportRef.current;
    if (!vp) return 1;

    // clientWidth/offsetWidth — "layout px" (до transform scale)
    const layoutW = vp.clientWidth || vp.offsetWidth || 0;
    if (!layoutW) return 1;

    // rect.width — уже "визуальные px" (после scale)
    const visualW = vp.getBoundingClientRect().width;
    const s = visualW / layoutW;

    return Number.isFinite(s) && s > 0 ? s : 1;
  };

  const getViewportCenterX = () => {
    const vp = viewportRef.current;
    if (!vp) return 0;
    const r = vp.getBoundingClientRect();
    return r.left + r.width / 2; // визуальные координаты
  };

  const extended = useMemo(() => {
    const c = Math.min(cloneCount, len);
    return [...safeItems.slice(-c), ...safeItems, ...safeItems.slice(0, c)];
  }, [safeItems, cloneCount, len]);

  const minIdx = cloneCount;
  const maxIdx = cloneCount + len - 1;

  const normalizeIndex = (idx: number) => {
    if (idx < minIdx) return idx + len;
    if (idx > maxIdx) return idx - len;
    return idx;
  };

  const finishExactCenter = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const card = cards[idx];
    if (!card) return;

    const vpC = getViewportCenterX();
    const cr = card.getBoundingClientRect();
    const cc = cr.left + cr.width / 2;

    const scale = getScale();
    const deltaVisual = vpC - cc;
    const delta = Math.round(deltaVisual / scale); // ✅ переводим в "layout px"

    if (delta !== 0) {
      const xNow = (gsap.getProperty(track, "x") as number) || 0;
      gsap.set(track, { x: xNow + delta });
    }

    draggableRef.current?.update(true);
  };

  const centerToIndex = (idx: number, animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const card = cards[idx];
    if (!card) return;

    const vpC = getViewportCenterX();
    const cardRect = card.getBoundingClientRect();
    const cardCenter = cardRect.left + cardRect.width / 2;

    const scale = getScale();
    const deltaVisual = vpC - cardCenter;
    const delta = Math.round(deltaVisual / scale); // ✅ визуальное -> layout px

    const currentX = ((gsap.getProperty(track, "x") as number) || 0) as number;
    const targetX = currentX + delta;

    const after = () => {
      // 1) микродоводка в пиксель
      finishExactCenter(idx);

      // 2) телепорт из хвостов в основную зону
      const fixed = normalizeIndex(idx);
      if (fixed !== idx) {
        const cards2 = Array.from(track.children) as HTMLElement[];
        const fixedCard = cards2[fixed];
        if (fixedCard) {
          const vpC2 = getViewportCenterX();
          const fr = fixedCard.getBoundingClientRect();
          const fc = fr.left + fr.width / 2;

          const scale2 = getScale();
          const dVis = vpC2 - fc;
          const d = Math.round(dVis / scale2);

          const xNow2 = ((gsap.getProperty(track, "x") as number) ||
            0) as number;
          gsap.set(track, { x: xNow2 + d });
          draggableRef.current?.update(true);
        }

        indexRef.current = fixed;
      } else {
        indexRef.current = idx;
      }
    };

    if (animate) {
      gsap.to(track, {
        x: targetX,
        duration: 0.35,
        ease: "power2.out",
        onComplete: after,
      });
    } else {
      gsap.set(track, { x: targetX });
      after();
    }
  };

  const move = (dir: number) => {
    if (len <= 1) return;
    centerToIndex(indexRef.current + dir, true);
  };

  // cloneCount под ширину (тоже учитываем scale — используем layout ширину)
  useLayoutEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      if (!vp) return;

      const layoutW = vp.clientWidth || vp.offsetWidth || 0;
      if (!layoutW) return;

      const approxStep = cardWidth + gap; // layout px
      const visible = Math.ceil(layoutW / approxStep);

      const nextClone = Math.max(6, visible + 4);
      setCloneCount((prev) => (prev === nextClone ? prev : nextClone));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [cardWidth, gap]);

  // старт: центральный элемент
  useLayoutEffect(() => {
    const start = cloneCount + Math.floor(len / 2);
    indexRef.current = start;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        centerToIndex(start, false);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cloneCount, len]);

  // intro + ресентр
  useLayoutEffect(() => {
    if (!viewportRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(viewportRef.current, {
        x: 220,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: "power2.out",
        onComplete: () => {
          onReady?.();
          centerToIndex(indexRef.current, false);
        },
      });
    }, viewportRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReady]);

  useLayoutEffect(() => {
    if (!controlsRef.current) return;
    gsap.fromTo(
      controlsRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, delay: 0.5, ease: "power1.out" },
    );
  }, []);

  // drag: ищем ближайшую карточку к центру (по визуальным rect), но сдвиг делаем с поправкой на scale
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onRelease = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      const vpC = getViewportCenterX();

      let closest = 0;
      let minDist = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const r = cards[i].getBoundingClientRect();
        const c = r.left + r.width / 2;
        const dist = Math.abs(c - vpC);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }

      centerToIndex(closest, true);
    };

    const [dr] = Draggable.create(track, {
      type: "x",
      allowContextMenu: true,
      onRelease,
      onDragEnd: onRelease,
    });

    draggableRef.current = dr;

    return () => {
      draggableRef.current?.kill();
      draggableRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extended.length]);

  return {
    extended,
    refs: { viewportRef, trackRef, controlsRef },
    handlers: { move },
    constants: { cardWidth, gap, cloneCount },
  };
}
