import { memo, useEffect, useMemo, useState } from "react";
import { Button } from "shared/ui/Button";
import styles from "./NftCard.module.scss";
import { Flex } from "shared/ui/Flex";
import EthIcon from "shared/assets/eht.svg?react";

import ImgUrl from "shared/assets/image.png";
import Img2Url from "shared/assets/image-2.png";
import Img3Url from "shared/assets/image-3.png";
import Img4Url from "shared/assets/image-4.png";

const images = [ImgUrl, Img2Url, Img3Url, Img4Url];

type NftCardProps = {
  title: string;
  imageUrl?: string;
  endsInSeconds?: number;
  initialBid?: number;
};

const getRandomImage = () => images[Math.floor(Math.random() * images.length)];

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const formatTime = (totalSeconds: number) => {
  const clamped = Math.max(0, totalSeconds);
  const hours = Math.floor(clamped / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((clamped % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor(clamped % 60)
    .toString()
    .padStart(2, "0");
  return `${hours}h ${minutes}m ${seconds}s`;
};

export const NftCard = memo(({ title }: NftCardProps) => {
  const [secondsLeft, setSecondsLeft] = useState(
    Math.floor(randomBetween(2 * 3600, 12 * 3600)),
  );

  const [src] = useState(getRandomImage);

  const currentBid = useMemo(() => {
    const value = randomBetween(0.5, 3.5);
    return Math.round(value * 100) / 100;
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.card}>
      <div className={styles.image}>
        <img src={src} alt={title} loading="lazy" decoding="async" />
        <div className={styles.badge}>{formatTime(secondsLeft)}</div>
      </div>

      <h3 title={title} className={styles.title}>
        {title}
      </h3>

      <Flex justify="between" gap={6}>
        <Flex direction="column" align="start">
          <p className={styles.label}>Current bid</p>
          <div className={styles.bidRow}>
            <EthIcon />
            {currentBid.toFixed(2)}
          </div>
        </Flex>

        <Button style={{ height: "50px" }}>Place bid</Button>
      </Flex>
    </div>
  );
});
