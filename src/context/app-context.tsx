"use client";

import type { AIPlayerProfile, StrategicTip } from "@/lib/types";
import React, { createContext, useContext, useState, ReactNode } from "react";

interface AppContextType {
  selectedGame: string | null;
  setSelectedGame: (game: string | null) => void;
  gameState: object | null;
  setGameState: (state: object | null) => void;
  aiPlayers: AIPlayerProfile[];
  setAiPlayers: (players: AIPlayerProfile[]) => void;
  savedTips: StrategicTip[];
  setSavedTips: (tips: StrategicTip[]) => void;
  addSavedTip: (tip: Omit<StrategicTip, "id" | "timestamp">) => void;
  removeSavedTip: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [selectedGame, setSelectedGame] = useState<string | null>("Stratego Prime");
  const [gameState, setGameState] = useState<object | null>(null);
  const [aiPlayers, setAiPlayers] = useState<AIPlayerProfile[]>([]);
  const [savedTips, setSavedTips] = useState<StrategicTip[]>([]);

  const addSavedTip = (tip: Omit<StrategicTip, "id" | "timestamp">) => {
    const newTip: StrategicTip = {
      ...tip,
      id: new Date().toISOString() + Math.random(),
      timestamp: new Date().toLocaleString(),
    };
    setSavedTips((prev) => [newTip, ...prev]);
  };

  const removeSavedTip = (id: string) => {
    setSavedTips((prev) => prev.filter((tip) => tip.id !== id));
  };


  return (
    <AppContext.Provider
      value={{
        selectedGame,
        setSelectedGame,
        gameState,
        setGameState,
        aiPlayers,
        setAiPlayers,
        savedTips,
        setSavedTips,
        addSavedTip,
        removeSavedTip,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
