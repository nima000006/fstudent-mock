import { Loading } from "../loading";

const Div = ({
  children,
  className,
  loading,
  // customHeight = "20vh",
  // isSkeleton = true,
}: {
  children: React.ReactNode;
  className?: string;
  customHeight?: string;
  loading?: boolean;
  isSkeleton?: boolean;
}) => {
  return <div className={className && className}>{loading ? <Loading /> : children}</div>;
};

export default Div;
