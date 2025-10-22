import { FC } from "react";
import { Cloudinary } from "@cloudinary/url-gen";
import { AdvancedImage } from "@cloudinary/react";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { format, quality } from "@cloudinary/url-gen/actions/delivery";
import { CLOUDINARY_CLOUD_NAME } from "@/resources/cloudinary/CloudinaryConfig";
import { SmartImageProps } from "./types";

const SmartImage: FC<SmartImageProps> = ({
  src,
  alt = "",
  width = 200,
  height = 200,
  className,
  loading = "lazy",
}) => {
  const isCloudinary = src.includes("res.cloudinary.com");

  if (!isCloudinary) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
      />
    );
  }

  const publicId = src
    .split("/")
    .slice(-1)[0]
    .split(".")[0];

  const cld = new Cloudinary({
    cloud: { cloudName: CLOUDINARY_CLOUD_NAME },
  });

  const image = cld
    .image(publicId)
    .resize(auto().width(width).height(height).gravity(autoGravity()))
    .delivery(format("auto"))
    .delivery(quality("auto"));

  return <AdvancedImage cldImg={image} className={className} />;
};

export default SmartImage;