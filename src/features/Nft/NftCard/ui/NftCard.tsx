import { useEffect, useMemo, useState } from "react";
import { Button } from "shared/ui/Button";
import styles from "./NftCard.module.scss";
import { Flex } from "shared/ui/Flex";
import EthIcon from "shared/assets/eht.svg?react";

type NftCardProps = {
  title: string;
  imageUrl?: string;
  endsInSeconds?: number;
  initialBid?: number;
};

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

export const NftCard = ({
  title,
  imageUrl,
  endsInSeconds,
  initialBid,
}: NftCardProps) => {
  const [secondsLeft, setSecondsLeft] = useState(
    Math.floor(endsInSeconds ?? randomBetween(2 * 3600, 12 * 3600)),
  );

  const currentBid = useMemo(() => {
    const value = initialBid ?? randomBetween(0.5, 3.5);
    return Math.round(value * 100) / 100;
  }, [initialBid]);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={styles.card}>
      <div className={styles.image}>
        {imageUrl && <img src={imageUrl} alt={title} />}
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
};
