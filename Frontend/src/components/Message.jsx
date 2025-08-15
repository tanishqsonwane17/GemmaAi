import React from "react";

const Message = ({ role, text }) => {
  const style = {
    backgroundColor: role === "user" ? "#2a7fff22" : "#28c66f22",
    alignSelf: role === "user" ? "flex-end" : "flex-start",
    padding: "8px 12px",
    borderRadius: "12px",
    margin: "4px 0",
    maxWidth: "70%",
    wordBreak: "break-word"
  };

  return <div style={style}>{text}</div>;
};

export default Message;
