import { useState } from "react";
import quotes from "./quotes.json";
import { Typewriter } from 'react-simple-typewriter';

export default function App() {
  const backgrounds = [
    "from-indigo-900 via-purple-900 to-gray-900",
    "from-pink-500 via-red-500 to-yellow-500",
    "from-teal-400 via-blue-500 to-indigo-600",
    "from-gray-800 via-gray-900 to-black",
    "from-green-700 via-emerald-700 to-cyan-800",
    "from-orange-500 via-amber-600 to-yellow-500",
    "from-blue-900 via-indigo-800 to-purple-900",
    "from-fuchsia-600 via-pink-600 to-rose-500",
    "from-sky-700 via-blue-600 to-cyan-700",
    "from-lime-600 via-emerald-500 to-teal-500",
    "from-slate-800 via-slate-900 to-black",
    "from-rose-700 via-red-600 to-orange-500",
    "from-cyan-600 via-sky-600 to-indigo-600",
    "from-amber-700 via-yellow-600 to-orange-600",
    "from-violet-700 via-purple-700 to-pink-700",
  ];

  const [quote, setQuote] = useState("");
  const [bg, setBg] = useState(backgrounds[0]);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleNewQuote = () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)];

    setQuote(randomQuote);
    setBg(randomBg);
    setCopied(false);
    speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const handleCopy = () => {
    if (quote) {
      navigator.clipboard.writeText(quote);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSpeak = () => {
    if (quote) {
      const utterance = new SpeechSynthesisUtterance(quote);
      utterance.lang = "de-DE";
      utterance.rate = 1;
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleStop = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center
     bg-gradient-to-br ${bg} transition-all duration-700 px-6 text-white`}>

      <div className="flex flex-col items-center mb-8">
        <div className="text-5xl mb-2 animate-bounce">✨</div>
        <p className="text-4xl text-white/90 tracking-wide  selection:bg-blue-200 selection:text-gray-900">
          Inspiration für jeden Tag 💡
        </p>
      </div>

      <div className="min-h-[120px] flex flex-col items-center justify-center mb-6 text-center">
    <p
  style={{ fontFamily: "'Cormorant Garamond', serif" }}
  className="italic text-2xl sm:text-3xl font-light max-w-3xl leading-relaxed
   text-white text-center drop-shadow-md selection:bg-pink-200 selection:text-gray-900"
>
  {quote ? (
    <Typewriter
      key={quote}
      words={[quote]}
      loop={1}
      cursor={false}
      typeSpeed={45}
      deleteSpeed={0}
      delaySpeed={1000}
    />
  ) : (
    "Lass dich inspirieren!"
  )}
</p>



        {quote && (
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 text-white/80
               hover:text-white transition text-sm"
            >
              <i className="fas fa-copy text-lg"></i>
              <span>Kopieren</span>
            </button>

            <button
              onClick={handleSpeak}
              className="flex items-center gap-2 text-white/80
               hover:text-white transition "
              disabled={isSpeaking}
            >
              <i className="fas fa-volume-up text-lg hover:text-green-300"></i>
              <span>Hören</span>
            </button>

            {isSpeaking && (
              <button
                onClick={handleStop}
                className="flex items-center gap-2 text-white/80 hover:text-red-300 transition text-sm"
              >
                <i className="fas fa-stop-circle text-lg"></i>
                <span>Stopp</span>
              </button>
            )}

            {copied && <span className="text-green-300 text-sm">✔️ Kopiert!</span>}
          </div>
        )}
      </div>

      <button
        onClick={handleNewQuote}
        className="mt-4 bg-violet-600 hover:bg-violet-700 text-white 
        font-semibold py-2 px-6 rounded-xl shadow-lg transition duration-300
         cursor-pointer"
      >
        Neue Inspiration anzeigen
      </button>
    </div>
  );
}
