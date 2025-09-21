import React from "react";
import TitleAndTimeComponent from "./TitleAndTimeComponent";

function ListingComponent({ title, list, showTimeline }) {
  return (
    <div>
      <div className="font-semibold ">{title}</div>
      <div className="my-4 ">
        {list?.map((item, index) => {
          return (
            <div>
              <div
                className={`flex items-start gap-2 ${
                  !showTimeline ? "my-4" : ""
                } w-fit`}
              >
                {item.iconComponent ? (
                  <div
                    className={`${item.classes} dark:bg-gray-700 p-1 rounded-lg`}
                  >
                    {item.iconComponent}
                  </div>
                ) : null}
                {item?.imgAddress ? (
                  <img
                    src={item.imgAddress}
                    alt="profile"
                    className="object-cover rounded-full w-7 h-7"
                  />
                ) : null}
                <TitleAndTimeComponent data={item} />
              </div>
              {showTimeline ? (
                <div
                  className={`w-0.5 h-4 bg-gray-200 ml-3.5 -mt-1.5 mb-1 ${
                    list?.length - 1 === index ? "hidden" : ""
                  } `}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListingComponent;
