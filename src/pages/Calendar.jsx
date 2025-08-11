import { useState } from "react";
import { Gift } from "lucide-react";
import GiftModal from "../components/GiftModal";



const Calendar = () => {
  const daysInSept = 30;
  const today = new Date();
  const year = 2025;
  const month = 7; // September (0-indexed)
  const todayDate =
    today.getFullYear() === year && today.getMonth() === month
      ? today.getDate()
      : null;

  const [selectedDay, setSelectedDay] = useState(null);
  const [revealDone, setRevealDone] = useState(false);
  const [showRevealTap, setShowRevealTap] = useState(false);

  const handleBoxClick = (day) => {
  const isFuture = todayDate && day > todayDate;
  if (isFuture) return;

  setSelectedDay(day);
  };



  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-b from-pink-200 to-pink-400 p-6">
      <h1 className="bg-pink-500 text-white font-dancing text-4xl px-12 py-4 rounded-full shadow-lg mb-12 mt-12">
        Your September Surprises
      </h1>

      <div className="grid grid-cols-6 gap-6 font-dancing">
        {[...Array(daysInSept)].map((_, i) => {
          const day = i + 1;
          const isFuture = todayDate && day > todayDate;
          const isToday = todayDate && day === todayDate;
          const isPast = todayDate && day < todayDate;
          const isSpecial = day === 12 || day === 23;

          let baseStyles = `flex flex-col items-center justify-center w-20 h-20 rounded-2xl shadow-md transition-transform duration-300`;

          // Hover effects only for today or past
          let hoverStyles = !isFuture
            ? isSpecial
              ? "hover:scale-115 hover:shadow-2xl hover:brightness-125 animate-pulse"
              : "hover:scale-110 hover:shadow-xl hover:brightness-110"
            : "";

          // Background styling
          let bgStyles = isSpecial
            ? "bg-gradient-to-br from-purple-400 to-purple-600 text-white border-2 border-purple-300"
            : "bg-gradient-to-br from-pink-300 to-red-300";

          // State-based styling
          let stateStyles = "";
          if (isFuture) {
            stateStyles = "opacity-50 cursor-not-allowed border-2 border-dashed border-pink-500";
          } else if (isToday) {
            stateStyles = "ring-4 ring-yellow-400 font-bold text-white bg-yellow-500";
          } else if (isPast) {
            stateStyles = "opacity-80 bg-pink-200 text-gray-700";
          }

          return (
            <div
              key={day}
              onClick={() => handleBoxClick(day)}
              className={`${baseStyles} ${hoverStyles} ${bgStyles} ${stateStyles}`}
            >
              {/* Emoji Icon */}
              <div className="text-3xl mb-1 font-poppins">
                {day === 12 ? "❤️" : day === 23 ? "🎂" : "🎁"}
              </div>

              <span className="font-semibold">{day}</span>
            </div>
          );
        })}
      </div>

      {/* 🎉 Custom Reveal Animation for Today's Gift */}
      {/* 🎉 Custom Reveal Animation for Today's Gift */}
      {selectedDay && (
        <GiftModal
        day={selectedDay}
         onClose={() => setSelectedDay(null)}
        />
        )}

    </div>
  );
};

export default Calendar;
