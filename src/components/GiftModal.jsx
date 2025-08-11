import { X } from "lucide-react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import giftData from "../giftData";
import { motion } from "framer-motion";

const FloatingEmojis = ({ emoji, count = 100 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: 0, opacity: 1, x: 0 }}
        animate={{ y: -800 - Math.random() * 100, x: (Math.random()) * 100, opacity: 0 }}
        transition={{ duration: 5, delay: i * 0.1 }}
        className="absolute text-6xl"
        style={{ bottom: 0 }}
      >
        {emoji}
      </motion.div>
    ))}
  </>
);

const GiftModal = ({ day, onClose }) => {
  const { width, height } = useWindowSize();
  const gift = giftData[day];
  if (!gift) return null;

  const isSpecial = gift.special;
  const today = new Date().getDate();
  const isToday = day === today;
  const isAnniversary = day === 12;
  const isBirthday = day === 23;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-hidden">
      {(isSpecial || isToday) && <Confetti width={width} height={height} />}

      {isBirthday && <FloatingEmojis emoji="🎉" count={100} />}
      {isBirthday && <FloatingEmojis emoji="🎈" count={100} />}
      {isAnniversary && <FloatingEmojis emoji="🌹" count={100} />}

      <motion.div
        initial={isToday ? { scale: 0.5, opacity: 0 } : { scale: 1, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
        className={`relative p-8 rounded-2xl shadow-xl max-w-md w-full
          ${isSpecial ? "bg-gradient-to-br from-purple-400 to-purple-600 text-white"
                      : "bg-gradient-to-br from-pink-200 to-red-300 text-red-900"}
        `}
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-3 right-3">
          <X />
        </button>

        {/* Media Content */}
        {gift.type === "image" && (
          <img src={gift.image} alt="Gift" className="rounded-xl mb-4 w-full h-48 object-cover" />
        )}
        {gift.type === "video" && (
          <video controls className="rounded-xl mb-4 w-full">
            <source src={gift.video} type="video/mp4" />
          </video>
        )}

        {/* Title & Message */}
        <h2 className="text-2xl font-dancing mb-2">{gift.title}</h2>
        <p className="font-poppins mb-4">{gift.message}</p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`mt-2 px-4 py-2 rounded-lg shadow font-poppins
            ${isSpecial ? "bg-white text-purple-700 hover:bg-purple-200"
                        : "bg-red-600 text-white hover:bg-red-700"}
          `}
        >
          Close
        </button>
      </motion.div>
    </div>
  );
};

export default GiftModal;
