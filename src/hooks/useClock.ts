import { useEffect, useState } from "react";
import type { ClockState } from "../types";
import { days } from "../assets/data";

const useClock = (): ClockState => {
  const [time, setTime] = useState<ClockState>({
    hours: "12",
    minutes: "00",
    seconds: "00",
    ampm: "AM",
    dayDate: "Monday, 01/01",
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      let hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;

      const dayName = days[now.getDay()];
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");

      setTime({
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
        ampm,
        dayDate: `${dayName}, ${day}/${month}`,
      });
    };

    updateClock(); 
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return time;
};

export default useClock;
