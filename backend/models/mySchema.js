import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ArticleScheme = new Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  curDate: {
    type: String,
    default: () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Gaza",
        weekday: "short",
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const dateStr = now.toLocaleDateString("en-US", options);
      const timeStr = now.toLocaleTimeString("en-US", options);
      const gmtStr = `GMT+${(-now.getTimezoneOffset() / 60)
        .toString()
        .padStart(2, "0")}00`;
      return `${dateStr} ${timeStr} ${gmtStr} (Palestine Gaza Time)`;
    },
  },
});

const userData = mongoose.model("CustomerData", ArticleScheme);
export default userData;
