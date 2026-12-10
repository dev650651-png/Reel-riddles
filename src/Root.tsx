import { Composition } from "remotion";
import { Test, TEST_DURATION } from "./videos/Test/Test";
import { ScooterProfit, SCOOTER_PROFIT_DURATION } from "./videos/ScooterProfit/ScooterProfit";
import { ScooterAnswer, SCOOTER_ANSWER_DURATION } from "./videos/ScooterAnswer/ScooterAnswer";
import { MelaBridge, MELA_BRIDGE_DURATION } from "./videos/MelaBridge/MelaBridge";
import { MelaAnswer, MELA_ANSWER_DURATION } from "./videos/MelaAnswer/MelaAnswer";
import { TijoriWeight, TIJORI_WEIGHT_DURATION } from "./videos/TijoriWeight/TijoriWeight";
import { TijoriAnswer, TIJORI_ANSWER_DURATION } from "./videos/TijoriAnswer/TijoriAnswer";
import { MohallaCup, MOHALLA_CUP_DURATION } from "./videos/MohallaCup/MohallaCup";
import { MohallaAnswer, MOHALLA_ANSWER_DURATION } from "./videos/MohallaAnswer/MohallaAnswer";
import { DiwaliChor, DIWALI_CHOR_DURATION } from "./videos/DiwaliChor/DiwaliChor";
import { DiwaliAnswer, DIWALI_ANSWER_DURATION } from "./videos/DiwaliAnswer/DiwaliAnswer";
import { CanteenRupee, CANTEEN_RUPEE_DURATION } from "./videos/CanteenRupee/CanteenRupee";
import { CanteenAnswer, CANTEEN_ANSWER_DURATION } from "./videos/CanteenAnswer/CanteenAnswer";

// Every video lives in src/videos/<name>/ and is registered here.
const V = { width: 1080, height: 1920, fps: 30 } as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Test" component={Test} durationInFrames={TEST_DURATION} {...V} />
      <Composition id="ScooterProfit" component={ScooterProfit} durationInFrames={SCOOTER_PROFIT_DURATION} {...V} />
      <Composition id="ScooterAnswer" component={ScooterAnswer} durationInFrames={SCOOTER_ANSWER_DURATION} {...V} />
      <Composition id="MelaBridge" component={MelaBridge} durationInFrames={MELA_BRIDGE_DURATION} {...V} />
      <Composition id="MelaAnswer" component={MelaAnswer} durationInFrames={MELA_ANSWER_DURATION} {...V} />
      <Composition id="TijoriWeight" component={TijoriWeight} durationInFrames={TIJORI_WEIGHT_DURATION} {...V} />
      <Composition id="TijoriAnswer" component={TijoriAnswer} durationInFrames={TIJORI_ANSWER_DURATION} {...V} />
      <Composition id="MohallaCup" component={MohallaCup} durationInFrames={MOHALLA_CUP_DURATION} {...V} />
      <Composition id="MohallaAnswer" component={MohallaAnswer} durationInFrames={MOHALLA_ANSWER_DURATION} {...V} />
      <Composition id="DiwaliChor" component={DiwaliChor} durationInFrames={DIWALI_CHOR_DURATION} {...V} />
      <Composition id="DiwaliAnswer" component={DiwaliAnswer} durationInFrames={DIWALI_ANSWER_DURATION} {...V} />
      <Composition id="CanteenRupee" component={CanteenRupee} durationInFrames={CANTEEN_RUPEE_DURATION} {...V} />
      <Composition id="CanteenAnswer" component={CanteenAnswer} durationInFrames={CANTEEN_ANSWER_DURATION} {...V} />
    </>
  );
};
