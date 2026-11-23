import {
  PiTelegramLogoFill,
  PiLinkedinLogoFill,
  PiInstagramLogoFill,
  PiTwitterLogoFill,
} from "react-icons/pi";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";


const FooterSocialIcons = () => {
  const items = [
    {
      icon: <PiTelegramLogoFill />,
      link: "/",
      id: 1,
    },
    {
      icon: <PiLinkedinLogoFill />,
      link: "/",
      id: 3,
    },
    {
      icon: <PiTwitterLogoFill />,
      link: "/",
      id: 4,
    },
    {
      icon: <PiInstagramLogoFill />,
      link: "/",
      id: 2,
    },
  ];
  return (
    <section
      className="flex gap-4 text-center
    justify-center"
    >
      {items.map((item) => (
        <CustomButton shape="circle" key={item?.id} type="primary" size="large">
          {item?.icon}
        </CustomButton>
      ))}
    </section>
  );
};

export default FooterSocialIcons;
