import type { StoreProductRoot } from "@faststore/core/api";

//* A tipagem da vtex está errada, está como "Videos" porém o correto é "videos"
interface IProductVideos extends StoreProductRoot {
    videos: string[]
};

export const productVideos = (root: IProductVideos) => {
  return root.videos;
};
