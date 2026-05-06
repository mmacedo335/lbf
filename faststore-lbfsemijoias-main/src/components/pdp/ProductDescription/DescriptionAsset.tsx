import { DescriptionAssetProps, DescriptionAssetTypeProps } from "./types";

const DescriptionAsset = ({
  type,
  image,
  contextImage,
}: DescriptionAssetProps & DescriptionAssetTypeProps) => {
  if (type === "imageCustom" && image && image.url) {
    return (
      <div>
        <img src={image.url} alt={image.alt} />
      </div>
    );
  }

  return (
    <div>
      <img src={contextImage?.url} alt={contextImage?.alt} />
    </div>
  );
};

export default DescriptionAsset;
