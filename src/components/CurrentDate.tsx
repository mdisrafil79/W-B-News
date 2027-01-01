"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function getFormattedDate() {
  return new Date().toLocaleDateString("bn-BD", {
    dateStyle: "full",
  });
}

const CurrentDate = () => {
  const date = useSyncExternalStore(
    emptySubscribe,
    getFormattedDate,
    () => ""
  );

  return <p>{date || "\u00A0"}</p>;
};

export default CurrentDate;
