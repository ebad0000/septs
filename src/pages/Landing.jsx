import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({});
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Set target date
  const targetDate = new Date("2025-09-01T00:00:00");

  // Countdown logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Handle Enter
  const handleEnter = () => {
    if (password === "mySecretPassword") { // change this password
      navigate("/home");
    } else {
      setError("Incorrect password. Try again ❤️");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-pink-200 via-red-200 to-yellow-100">
      <h1 className="text-6xl font-dancing text-pink-600 mb-4">
        Your Month of Surprises Unlocks Soon ❤️
      </h1>

      {/* Countdown */}
      <div className="text-5xl font-dancing text-gray-800 mb-8">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </div>

      {/* Password Field */}
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter password"
        className="border p-3 rounded-lg mb-4 text-center "
      />
      {error && <p className="text-red-500 mb-2">{error}</p>}
      {/* Enter Button */}
      <button
        onClick={handleEnter}
        className="bg-pink-600 font-poppins text-white px-10 py-2 rounded-xl shadow-lg hover:bg-red-700 transition"
      >
        Enter
      </button>
    </div>
  );
};

export default Landing;
