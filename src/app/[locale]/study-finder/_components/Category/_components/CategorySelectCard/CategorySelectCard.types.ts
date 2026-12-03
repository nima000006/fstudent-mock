type customProps = {
  title: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  isActive: boolean;
  iconWidth?: string;
  iconHeight?: string;
};

export type CategorySelectCardProps = customProps & React.ButtonHTMLAttributes<HTMLButtonElement>;
