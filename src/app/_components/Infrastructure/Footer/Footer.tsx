import FooterDescription from "./description/FooterDescription";
import FooterInfo from "./info/FooterInfo";
import FooterNavigation from "./navigation/FooterNavigation";
import FooterSocialIcons from "./socialIcons/FooterSocialIcons";

export const Footer = () => {
  return (
    <footer className="relative max-w-[87%] md:max-w-[80%] mx-auto">
      {/* <span className="absolute top-0 right-0 bg-footerVector h-full w-full opacity-20 bg-no-repeat"></span> */}
      <main className=" flex flex-col gap-12 p-10 rounded-3xl bg-gradient-to-b from-bg-2 to-[rgba(251, 251, 251, 0.10)] dark:bg-gradient-to-b dark:from-bg-2 dark:to-[rgba(2, 6, 16, 0.10)]  w-full   dark:text-white mt-14">
        {/* <FooterMain /> */}
        <FooterDescription />
        <FooterNavigation />
        <FooterInfo />
        <FooterSocialIcons />
      </main>
    </footer>
  );
};
