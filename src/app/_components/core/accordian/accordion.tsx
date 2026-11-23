"use client";
import React, { useState } from "react";
import { AccordionProps } from "./accordion.types";
import { FaChevronCircleUp, FaChevronCircleDown } from "react-icons/fa";

export const Accordion: React.FC<AccordionProps> = ({ data }: AccordionProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <div className="accordion">
      {data.map((item, index) => (
        <div key={`accordion-${item.id}`}>
          <h2 className="accordion-title">
            <button
              onClick={() => toggleAccordion(index)}
              type="button"
              className={`${index === activeIndex ? "text-white" : "text-base-content"}`}
            >
              <span>{item.title}</span>
              {activeIndex === index ? (
                <FaChevronCircleUp width={18} />
              ) : (
                <FaChevronCircleDown width={18} />
              )}
            </button>
          </h2>
          {activeIndex === index && (
            <div className={`accordion-content`}>{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};
