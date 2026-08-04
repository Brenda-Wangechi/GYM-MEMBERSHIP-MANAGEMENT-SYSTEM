import React from "react";

const Loader = ({ size = 40, text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <div
        className="border-4 border-green-200 border-t-green-600 rounded-full animate-spin"
        style={{ width: size, height: size }}
      />
      {text && <p className="text-gray-500">{text}</p>}
    </div>
  );
};

export default Loader;
