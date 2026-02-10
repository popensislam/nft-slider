import "./reset.css";
import { Layout } from "./Layout/Layout";
import { Typography } from "shared/ui/Typography/Typography";
import { Flex } from "shared/ui/Flex";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NftSlider } from "features/Nft/NftSlider";

function App() {
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.25, ease: "power1.out" },
    );
  }, []);

  return (
    <Layout>
      <Flex
        direction="column"
        gap={70}
        mobileGap={50}
        style={{ marginTop: "70px" }}
        mobileStyle={{ marginTop: "50px" }}
        className="app-scale"
      >
        <Flex direction="column">
          <div ref={titleRef}>
            <Typography variant="title1" tag="h1" color="#C5C5C5">
              Weekly - Top NFT
            </Typography>
          </div>
        </Flex>

        <NftSlider />
      </Flex>
    </Layout>
  );
}

export default App;
