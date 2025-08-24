import { FooterShimmer } from "@/shimmers/footer";
import { HeaderShimmer } from "@/shimmers/header";

export const ShimmerLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <HeaderShimmer />
      <div className="container mx-auto mt-2">{children}</div>
      <FooterShimmer />
    </main>
  );
};
