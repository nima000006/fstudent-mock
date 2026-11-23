import { Form } from "antd";
import React from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import ManagersCard from "./_componenets/ManagersCard/ManagersCard";
import AboutBranches from "./_componenets/AboutBranches/AboutBranches";
import {
  IconEnvelopeOpen,
  IconMapPinLine,
  IconPhoneCall,
} from "@/app/_components/core/icons/icons";
import ContactUs from "./_componenets/ContactUs/ContactUs";
import CustomInput from "@/app/_components/core/antdComponents/CustomInput/CustomInput";
import { CUSTOM_REQUIRED_RULE, REQUIRED_RULE } from "@/lib/validationSchema";
import CustomButton from "@/app/_components/core/antdComponents/CustomButton/CustomButton";
import { LeftOrRightArrowIcon } from "@/app/_components/core/leftOrRightIcon";

const cardMockData = [
  {
    id: 1,
    img: "/images/about/mohammadMehdiTehranchi.png",
    name: "Dr. Mohammad Mehdi Tehranchi",
    position: "President",
    grade: "Doctorate in Theoretical Physics",
  },
  {
    id: 2,
    img: "/images/about/mahmoudMohammadi.png",
    name: "Dr. Mahmoud Mohammadi",
    position: "Head of the International Affairs Department",
    grade: "Doctorate in International Politics",
  },
  {
    id: 3,
    img: "/images/about/azizNajafpour.png",
    name: "Dr. Aziz Najafpour",
    position: "Head of Azad University, Electronic Branch",
    grade: "Doctorate in Science and Technology Studies",
  },
  {
    id: 4,
    img: "/images/about/dariushJavid.png",
    name: "Dr. Dariush Javid",
    position: "Head of Development and Resource Management",
    grade: "_",
  },
  {
    id: 5,
    img: "/images/about/mohammadMehdiJowkar.png",
    name: "Dr. Mohammad mahdi Jowkar",
    position: "Director General of International and Cross-Border Units",
    grade: "Doctorate in Medicinal Plant Biotechnology",
  },
  {
    id: 6,
    img: "/images/about/mohammadMotiee.png",
    name: "Dr. Mohammad Motiee",
    position:
      "Director General of International Cooperation Studies and Scientific Diplomacy",
    grade: "Doctorate in English Literature",
  },
  {
    id: 7,
    img: "/images/about/rezaFadayiVatan.png",
    name: "Dr. Reza Fadayi Vatan",
    position: "President of Azad University, UAE Branch",
    grade: "Doctorate in Gerontology",
  },
  {
    id: 8,
    img: "/images/about/payamNajafi.png",
    name: "Dr. Payam Najafi",
    position: "President of Azad University, Najafabad Branch",
    grade: "_",
  },
];

const BranchesData = [
  {
    id: 1,
    icon: (
      <Image src="/images/countries/germany.svg" width="32" height="33" alt="germany" />
    ),
    country: "Germany",
  },
  {
    id: 2,
    icon: <Image src="/images/countries/egypt.svg" width="32" height="33" alt="egypt" />,
    country: "Egypt",
  },
  {
    id: 3,
    icon: (
      <Image src="/images/countries/Turkey.svg" width="32" height="33" alt="turkey" />
    ),
    country: "Turkey",
  },
  {
    id: 4,
    icon: <Image src="/images/countries/UAE.svg" width="32" height="33" alt="uae" />,
    country: "United Arab Emirates",
  },
  {
    id: 5,
    icon: <Image src="/images/countries/Iran.svg" width="32" height="33" alt="iran" />,
    country: "Iran",
  },
];

const contactData = [
  {
    id: 1,
    icon: (
      <IconMapPinLine
        width="24"
        height="24"
        viewBox="0 0 24 24"
        stroke="0"
        fill="var(--primary-600)"
      />
    ),
    info: "Tehran - the end of Sattari highway - North - Hesarak Blvd - Central Organization of Islamic Azad University - Block 2, 4th floor",
  },
  {
    id: 2,
    icon: (
      <IconEnvelopeOpen
        width="24"
        height="24"
        viewBox="0 0 24 24"
        stroke="0"
        fill="var(--primary-600)"
      />
    ),
    info: "info@intl.iau.ir",
  },
  {
    id: 3,
    icon: (
      <IconPhoneCall
        width="24"
        height="24"
        viewBox="0 0 24 24"
        stroke="0"
        fill="var(--primary-600)"
      />
    ),
    info: "+98-21-44867100",
  },
];

const About = () => {
  const t = useTranslations("");

  //* ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ Main TSX ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ */
  return (
    <div className="py-6 px-4 md:p-8 2xl:py-10 2xl:px-[124px] flex flex-col gap-20">
      <section className="flex flex-col gap-8">
        <h1 className="text-2xl md:text-3xl 2xl:text-[38px] font-bold text-center">
          {t("international_deputy")}
        </h1>
        <div>
          <h2 className="mb-4 text-lg md:text-xl 2xl:text-2xl font-bold">
            {t("about_us_sub_title")}
          </h2>
          <article>{t("about_us_desc_first_paragraph")}</article>
          <article>{t("about_us_desc_second_paragraph")}</article>
          <article>{t("about_us_desc_third_paragraph")}</article>
          <article>{t("about_us_desc_fourth_paragraph")}</article>
          <article>{t("about_us_desc_fifth_paragraph")}</article>
        </div>
      </section>

      {/* senior university managers */}
      <section>
        <h2 className="text-text-50 text-lg md:text-xl 2xl:text-2xl mb-3">
          {t("senior_university_manager")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2  2xl:grid-cols-4 gap-3">
          {cardMockData?.map((item) => {
            return <ManagersCard key={item?.id} data={item} />;
          })}
        </div>
      </section>

      {/* branches */}
      <section>
        <h2 className="text-text-50 text-lg md:text-xl 2xl:text-2xl mb-4">
          {t("branches")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3  2xl:grid-cols-5  md:gap-x-6 gap-3">
          {BranchesData?.map((item) => {
            return <AboutBranches key={item?.id} data={item} />;
          })}
        </div>
      </section>

      {/* contact us */}
      <section>
        <h2 className="text-text-50 text-lg md:text-xl 2xl:text-2xl mb-6">
          {t("contact_us")}
        </h2>
        <div className=" flex flex-col gap-4">
          {contactData?.map((item) => {
            return <ContactUs key={item?.id} data={item} />;
          })}
        </div>
      </section>

      {/* send email */}
      <section className="p-4 rounded-xl bg-bg-1 flex flex-col gap-6">
        <h2 className="text-text-50 text-lg md:text-xl 2xl:text-2xl">
          {t("send_us_an_email")}
        </h2>
        <Form layout="vertical" className="fle fle-col gap-4">
          <CustomInput
            name={t("email")}
            label={t("email")}
            placeholder={t("enter_your_email_here")}
            className="email-contact-us"
            rules={[
              CUSTOM_REQUIRED_RULE(t("please_enter_your_email")),
              {
                type: "email",
                message: t("this_is_not_a_valid_email"),
              },
            ]}
            disabled
          />

          <CustomInput
            name={t("description")}
            label={t("description")}
            placeholder={t("share_your_thoughts_with_us")}
            rules={[REQUIRED_RULE]}
            disabled
          />

          <CustomButton
            type="primary"
            size="large"
            className="w-full mt-6"
            iconPosition="end"
            icon={<LeftOrRightArrowIcon position="right" />}
            disabled
          >
            {t("send")}
          </CustomButton>
        </Form>
      </section>

      {/* goals */}
      <section className="flex flex-col gap-4">
        <h2 className="text-text-50 text-lg md:text-xl 2xl:text-2xl">{t("goals")}</h2>
        <article>{t("goals_first_paragraph")}</article>
        <ul>
          {t("key_objectives_include")}
          <li>{t("about_goals_first_desc")}</li>
          <li>{t("about_goals_second_desc")}</li>
          <li>{t("about_goals_third_desc")}</li>
          <li>{t("about_goals_forth_desc")}</li>
          <li>{t("about_goals_fifth_desc")}</li>
        </ul>
        <article>{t("goals_end_paragraph")}</article>
      </section>
    </div>
  );
};

export default About;
