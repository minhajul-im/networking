import React from "react";
import Lottie from "lottie-react";
import PlayButtonTwo from "../../../../public/video/play-button-two.json";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { VideoShimmer } from "@/shimmers/video";
import { BrandType } from "@/types/brand.type";
import { SectionTitle } from "@/components/common/section-title";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { filterBrands } from "@/helper/helper";
import { NoDataFound } from "@/components/common/no-data-found";
import { useTranslations } from "next-intl";

interface Props {
  isLoading: boolean;
  brands?: BrandType[];
}

export const VideoSection = ({ isLoading, brands }: Props) => {
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();

  const t = useTranslations("Product");
  const videos = filterBrands(brands);

  return (
    <>
      {isLoading ? (
        <VideoShimmer />
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:6 my-4 md:my-8 mx-4 md:mx-0">
          {videos && videos?.length > 0 ? (
            videos?.map((brand: BrandType, i: number) => (
              <AnimationWrapper
                key={brand.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}>
                <VideoPlayButton
                  data={PlayButtonTwo}
                  src={brand?.brandThumbnail as string}
                  title={brand?.brandName}
                  onOpen={() =>
                    onShowModal(
                      "PLAY-ONE",
                      brand?.brandName,
                      "max-w-4xl",
                      brand?.videoUrl as string
                    )
                  }
                />
              </AnimationWrapper>
            ))
          ) : (
            <div className="col-span-2">
              <SectionTitle title={t("our_brands")} />
              <NoDataFound
                title="No brand found"
                description="We will update soon"
              />
            </div>
          )}
        </section>
      )}

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {(modalConfig.type === "PLAY-ONE" ||
          modalConfig.type === "PLAY-TWO") && (
          <VideoPlayModal src={modalConfig.data as string} />
        )}
      </ModalWrapper>
    </>
  );
};

interface PlayButtonProps {
  data: unknown;
  src: string;
  title: string;
  onOpen: () => void;
}

const VideoPlayButton = ({ data, src, title, onOpen }: PlayButtonProps) => {
  return (
    <div>
      <SectionTitle title={title} />
      <div className="relative flex items-center justify-center rounded-lg overflow-hidden p-0 m-0">
        <div
          className="w-full aspect-[16/5] sm:aspect-[16/4] bg-cover bg-center rounded-lg"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}>
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              role="button"
              onClick={onOpen}
              className="w-24 h-24 md:w-40 md:h-40 cursor-pointer hover:scale-110 transition-transform duration-200">
              <Lottie
                animationData={data}
                loop={true}
                autoplay={true}
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VideoPlayModal = ({ src }: { src: string }) => {
  return (
    <div className="aspect-video border-2 border-dashed rounded-lg overflow-hidden">
      <video src={src} controls className="w-full h-full object-cover" />
    </div>
  );
};
