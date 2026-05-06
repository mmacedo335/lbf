import { MasterDataProps } from "../general/CountDownCollection/CountDownCollection";
import { CollectionProps } from "../ui/Flag/types";

export const getClosestMatchedCollection = (
  productCollections: CollectionProps[],
  resultMasterDataCountdowns?: MasterDataProps[]
) => {
  const matched = productCollections?.flatMap((collection) => {
    return resultMasterDataCountdowns?.filter(
      (item: MasterDataProps) => item.collectionId === collection.id
    );
  });

  const filtered = matched
    .filter((item) => item?.showCountdown)
    .sort((a, b) => {
      const dateA = new Date(a?.endDate ? a.endDate : "0");
      const dateB = new Date(b?.endDate ? b.endDate : "0");
      return dateA.getTime() - dateB.getTime();
    });

  return filtered;
};
