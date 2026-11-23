import Branches from "../_components/pageComponents/Home/Branches/Branches";
import Description from "../_components/pageComponents/Home/Description/Description";
import ExtraDescription from "../_components/pageComponents/Home/ExtraDescription/ExtraDescription";
import LandingPart from "../_components/pageComponents/Home/LandingPart/LandingPart";

export default function Home() {
  
  return (
    <>
      <LandingPart />
      <section className="flex flex-col gap-20">
        <Description />

        <Branches />

        <ExtraDescription />
      </section>
    </>
  );
}
