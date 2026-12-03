import { CategorySelectCardProps } from "./CategorySelectCard.types";

const CategorySelectCard = ({
  Icon,
  title,
  isActive,
  iconWidth,
  iconHeight,
  ...rest
}: CategorySelectCardProps) => {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      className={`flex items-center gap-2 p-1 md:p-2 ${isActive ? "bg-primary-600" : "bg-bg-1"} rounded-xl cursor-pointer`}
      {...rest}
    >
      <Icon
        width={iconWidth}
        height={iconWidth}
        // viewBox={`0 0 ${iconWidth} ${iconWidth}`}
        viewBox="0 0 33 32"
        fill={`${isActive ? "var(--neutral-50)" : "var(--text-50)"} `}
        stroke="0"
      />
      <span className={`${isActive ? "text-neutral-50" : "text-text-50"}`}>{title}</span>
    </button>
  );
};

export default CategorySelectCard;
