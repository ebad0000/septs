import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MemoryArchive from "../components/MemoryArchive";


const Home = () => {
  const navigate = useNavigate();

  const [anniversaryCountdown, setAnniversaryCountdown] = useState({});
  const [birthdayCountdown, setBirthdayCountdown] = useState({});

  // Target dates
  const anniversaryDate = new Date("2025-09-12T00:00:00");
  const birthdayDate = new Date("2025-09-23T00:00:00");

  // Countdown function
  const calculateTimeLeft = (targetDate) => {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setAnniversaryCountdown(calculateTimeLeft(anniversaryDate));
      setBirthdayCountdown(calculateTimeLeft(birthdayDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-tr from-red-300 to-pink-100 p-6">
      <h1 className="text-6xl font-dancing text-red-700 mt-20 mb-8">
        Welcome to Your September of Surprises
      </h1>

      {/* Countdown Widgets */}
      <div className="flex gap-12 mb-8">
        <div className="bg-white shadow-lg p-6 rounded-xl max-w-6xl">
          <h2 className="text-3xl font-dancing text-red-600">Anniversary ❤️</h2>
          <p className="text-lg font-poppins text-gray-700">
            {anniversaryCountdown.days}d {anniversaryCountdown.hours}h{" "}
            {anniversaryCountdown.minutes}m {anniversaryCountdown.seconds}s
          </p>
        </div>

        <div className="bg-white shadow-lg p-6 rounded-xl max-w-6xl">
          <h2 className="text-3xl font-dancing text-red-600">Birthday 🎂</h2>
          <p className="text-lg font-poppins text-gray-700">
            {birthdayCountdown.days}d {birthdayCountdown.hours}h{" "}
            {birthdayCountdown.minutes}m {birthdayCountdown.seconds}s
          </p>
        </div>
      </div>



      {/* Gift Box Button */}
      <button
        onClick={() => navigate("/calendar")}
        className="bg-red-600 mb-8 text-4xl font-dancing text-white px-12 py-6 rounded-2xl shadow-2xl hover:bg-red-700 transition transform hover:scale-105"
      >
        Open Your Surprises!
      </button>
      
      <MemoryArchive />
       
       
    </div>
    
  );
};

export default Home;
