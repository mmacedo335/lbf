import React, { useEffect, useState } from "react";

interface UpsellProps {
  upsellTitle: string;
}

interface ActionType {
  isActive: boolean;
  type: "add" | "remove" | null;
}

const Upsell = ({ upsellTitle }: UpsellProps) => {
  return <></>;
};

export default Upsell;
