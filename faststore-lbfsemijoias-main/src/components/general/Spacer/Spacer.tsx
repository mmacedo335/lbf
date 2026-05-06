import { SpacerProps } from "./types";

const Spacer = ({ heightDesktop = 100, heightMobile = 100 }: SpacerProps) => {

  return (
    <>
      <div
        style={{
          height: `${heightDesktop}px`,
          width: "100%",
        }}
        className="desktop"
      />
      <div
        style={{
          height: `${heightMobile}px`,
          width: "100%",
        }}
        className="mobile"
      />
    </>
  );
};

export default Spacer;
