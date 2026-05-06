import React from "react";

export default function DropDown({
  options,
  preselectedOption,
  hasArrow = true,
  hasClick = true,
  isColor = "",
  onChange = () => {},
}: {
  options: string[];
  preselectedOption: string;
  hasArrow?: boolean;
  hasClick?: boolean;
  isColor?: string;
  onChange?: (selectedValue: string) => void;
}) {
  return <></>;
}
