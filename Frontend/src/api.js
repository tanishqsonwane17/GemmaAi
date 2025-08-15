import axios from "axios";

const API_URL = "http://localhost:3000/chat"; // change to 3001 if backend switched

export const sendMessage = async (message) => {
  const res = await axios.post(API_URL, { message });
  return res.data.reply;
};
