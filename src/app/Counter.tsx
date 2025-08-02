import React, { useState, useEffect } from "react";
import { CounterDB, Counter } from "@src/db";

const CounterApp = () => {
  const [counters, setCounters] = useState<Counter[]>([]);
  const [newCounterName, setNewCounterName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCounters();
    window.electronAPI.invoke("say-hello", "Counter App").then(console.log);
  }, []);

  const loadCounters = async () => {
    try {
      const result = await CounterDB.getAll();
      setCounters(result);
    } catch (error) {
      console.error("Failed to load counters:", error);
    }
  };

  const createCounter = async () => {
    if (!newCounterName.trim()) return;

    setLoading(true);
    try {
      const newCounter = await CounterDB.create(newCounterName.trim());
      setCounters((prev) => [...prev, newCounter]);
      setNewCounterName("");
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const incrementCounter = async (id: number) => {
    try {
      const counter = await CounterDB.getById(id);
      if (counter) {
        counter.value += 1;
        const updated = await CounterDB.update(counter);
        setCounters((prev) => prev.map((c) => (c.id === id ? updated : c)));
      }
    } catch (error) {
      console.error("Failed to increment counter:", error);
    }
  };

  const resetCounter = async (id: number) => {
    try {
      const counter = await CounterDB.getById(id);
      if (counter) {
        counter.value = 0;
        const updated = await CounterDB.update(counter);
        setCounters((prev) => prev.map((c) => (c.id === id ? updated : c)));
      }
    } catch (error) {
      console.error("Failed to reset counter:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      createCounter();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Counters</h1>

        {/* Create new counter section */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Create New Counter</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newCounterName}
              onChange={(e) => setNewCounterName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Counter name..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
            <button
              onClick={createCounter}
              disabled={loading || !newCounterName.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </div>

        {/* Counters list */}
        <div className="space-y-4">
          {counters.length === 0 ? (
            <div className="bg-white p-8 rounded-lg shadow text-center text-gray-500">
              No counters yet. Create one above!
            </div>
          ) : (
            counters.map((counter) => (
              <div key={counter.id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {counter.name}
                    </h3>
                    <p className="text-3xl font-bold text-blue-600 mt-2">
                      {counter.value}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => incrementCounter(counter.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    >
                      +1
                    </button>
                    <button
                      onClick={() => resetCounter(counter.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CounterApp;
