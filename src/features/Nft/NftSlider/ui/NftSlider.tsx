import styles from "./NftSlider.module.scss";
import { NftCard } from "features/Nft/NftCard";

import ArrowIcon from "shared/assets/arrow-right.svg?react";
import { useInfinitySlider } from "../hooks/useInfinitySlider";
import { classNames } from "shared/lib/classNames";
import { useAppDispatch, useAppSelector } from "shared/store/store";
import { useEffect } from "react";
import { fetchNfts } from "features/Nft/model/nftSlice";

const CARD_WIDTH = 281;

export const NftSlider = () => {
  const nftList = useAppSelector((s) => s.nft.list);
  const dispatch = useAppDispatch();

  const { extended, refs, handlers, isReady } = useInfinitySlider({
    items: nftList,
    cardWidth: CARD_WIDTH,
    gap: 28,
  });

  const { viewportRef, trackRef, controlsRef } = refs;
  const { move } = handlers;

  useEffect(() => {
    if (!nftList.length) {
      dispatch(fetchNfts());
    }
  }, [dispatch]);

  return (
    <div className={classNames(styles.slider, {}, ["app-scale"])}>
      <div
        className={styles.viewport}
        ref={viewportRef}
        style={{ visibility: isReady ? "visible" : "hidden" }}
      >
        <div ref={trackRef} className={styles.track}>
          {extended.map((slide, i) => (
            <div
              key={`${slide.name}-${i}`}
              className={`${styles.cardWrap} nftCard`}
              style={{ width: CARD_WIDTH }}
            >
              <NftCard title={slide.name} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.controls} ref={controlsRef}>
        <button
          className={styles.arrowBtn}
          aria-label="Previous"
          onClick={() => move(-1)}
        >
          <ArrowIcon className={styles.arrowLeft} direction="left" />
        </button>
        <div className={styles.divider} />
        <button
          className={styles.arrowBtn}
          aria-label="Next"
          onClick={() => move(1)}
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
};
