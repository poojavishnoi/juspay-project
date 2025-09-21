import React from "react";

function TitleAndTimeComponent({ data }) {
  return (
    <div className="flex flex-col w-48 gap-0.5">
      <div className="truncate">{data.title}</div>
      <div className="text-xs text-neutral-400">{data.time}</div>
    </div>
  );
}

export default TitleAndTimeComponent;
