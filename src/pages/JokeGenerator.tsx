import { useEffect, useState } from "react";

interface Joke {
  setup: string;
  punchline: string;
}

const JokeGenerator = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch joke");
      }

      const data = await response.json();
      setJoke(data);
    } catch {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-slate-800 rounded-xl p-8 shadow-lg text-center">
        <h1 className="text-3xl font-bold text-white mb-6">
          Random Joke Generator
        </h1>

        {loading && (
          <p className="text-blue-400 text-lg">
            Loading joke...
          </p>
        )}

        {error && (
          <p className="text-red-400 text-lg">
            {error}
          </p>
        )}

        {joke && !loading && (
          <div>
            <p className="text-xl text-white font-medium mb-4">
              {joke.setup}
            </p>

            <p className="text-slate-300 mb-6">
              {joke.punchline}
            </p>
          </div>
        )}

        <button
          onClick={fetchJoke}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
        >
          New Joke
        </button>
      </div>
    </div>
  );
};

export default JokeGenerator;