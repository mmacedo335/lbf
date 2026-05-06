import style from "./Flag.module.scss";
import { CollectionProps } from "./types";

const CollectionFlag = ({ id, name, highlight }: CollectionProps) => {

  if(typeof(highlight) === 'undefined') {
    highlight = true;
  }

  if (!highlight) {
    return null;
  }

  const collectionUniqueClass = `collectionFlag-${id}`;

  return (
    <p className={`${style.collectionFlag} ${style[collectionUniqueClass]}`}>{name}</p>
  );
};

export default CollectionFlag;
