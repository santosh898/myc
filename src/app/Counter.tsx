import React, { useState, useEffect } from "react";
import { CounterDB, Counter } from "@src/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2Icon } from "lucide-react";

const CounterDemo = () => {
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
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Counters</h1>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Create New Counter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                type="text"
                value={newCounterName}
                onChange={(e) => setNewCounterName(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Counter name..."
                className="flex-1"
                disabled={loading}
              />
              <Button
                onClick={createCounter}
                disabled={loading || !newCounterName.trim()}
              >
                {loading && <Loader2Icon className="animate-spin" />}
                {loading ? "Creating..." : "Create"}
              </Button>
            </div>
          </CardContent>
        </Card>
        <div className="space-y-4">
          {counters.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">
                  No counters yet. Create one above!
                </p>
              </CardContent>
            </Card>
          ) : (
            counters.map((counter) => (
              <Card key={counter.id}>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {counter.name}{" "}
                        <Badge
                          variant="secondary"
                          className="text-xl font-bold ml-2"
                        >
                          {counter.value}
                        </Badge>
                      </h3>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={() => incrementCounter(counter.id)}>
                        +1
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => resetCounter(counter.id)}
                      >
                        Reset
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CounterDemo;
