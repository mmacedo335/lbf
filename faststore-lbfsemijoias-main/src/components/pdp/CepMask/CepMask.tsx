import React, { ChangeEvent } from "react";

interface Props {
  value: string
  placeholder: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const MASK = "99999-999";
const MAX_LENGTH = clear(MASK).length;

function clear(value: string) {
  return value?.replace(/[^0-9]/g, "");
}

function applyMask(value: string | Iterable<unknown> | ArrayLike<unknown>, mask: string | string[]) {
  let result = "";

  let inc = 0;
  Array.from(value).forEach((letter, index) => {
    if (!mask[index + inc].match(/[0-9]/)) {
      result += mask[index + inc];
      inc++;
    }
    result += letter;
  });
  return result;
}

export default function CepInput(props: Props) {

  const { onChange } = props;

  let value = clear(props.value);

  if (value) {
    value = applyMask(value, MASK);
  }

  function onLocalChange(ev: ChangeEvent<HTMLInputElement>) {
    let newValue = clear(ev.target.value);

    let nextLength = newValue.length;

    if (nextLength > MAX_LENGTH) return;

    const maskedValue = applyMask(newValue, MASK);
    onChange({...ev, currentTarget: {...ev.currentTarget, value: maskedValue}} as ChangeEvent<HTMLInputElement>);
  }

  return <input {...props} type="tel" value={value} onChange={onLocalChange} />;
};