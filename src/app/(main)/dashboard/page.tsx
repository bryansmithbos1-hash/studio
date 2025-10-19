"use client";

import React, { useState, useTransition, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import {
  Bot,
  ChevronRight,
  Loader,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getAIPlayerProfiles, getStrategicTips } from "@/app/actions";
import AIPlayerCard from "@/components/ai-player-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function DashboardPage() {
  const {
    selectedGame,
    setSelectedGame,
    gameState,
    setGameState,
    aiPlayers,
    setAiPlayers,
    addSavedTip,
  } = useAppContext();
  const { toast } = useToast();

  const [gameTitle, setGameTitle] = useState("Stratego Prime");
  const [developer, setDeveloper] = useState("");

  const [isSyncing, setIsSyncing] = useState(false);
  const [isGeneratingPlayers, startGeneratingPlayers] = useTransition();
  const [isGeneratingTips, startGeneratingTips] = useTransition();
  const [profileDescription, setProfileDescription] = useState("");
  const [strategicTips, setStrategicTips] = useState<string[]>([]);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [tipsError, setTipsError] = useState<string | null>(null);

  useEffect(() => {
    if (gameTitle) {
      const gameName = developer ? `${gameTitle} by ${developer}` : gameTitle;
      setSelectedGame(gameName);
    } else {
      setSelectedGame(null);
    }
  }, [gameTitle, developer, setSelectedGame]);


  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setGameState({
        level: 12,
        playerHealth: 85,
        playerPosition: { x: 120, y: 250 },
        enemiesRemaining: 5,
        objective: "Capture the enemy's flag.",
      });
      setIsSyncing(false);
      toast({
        title: "Game Progress Synced",
        description: `Successfully synced with ${selectedGame}.`,
      });
    }, 1500);
  };

  const handleGeneratePlayers = () => {
    if (!selectedGame) return;
    startGeneratingPlayers(async () => {
      setGenerationError(null);
      setAiPlayers([]);
      const result = await getAIPlayerProfiles({
        gameName: selectedGame,
        numberOfProfiles: 3,
        profileDescription,
      });
      if (result.success) {
        setAiPlayers(result.profiles);
      } else {
        setGenerationError(result.error || "An unknown error occurred.");
      }
    });
  };

  const handleGenerateTips = () => {
    if (!selectedGame || !gameState) return;
    startGeneratingTips(async () => {
      setTipsError(null);
      setStrategicTips([]);
      const result = await getStrategicTips({
        gameName: selectedGame,
        gameState: JSON.stringify(gameState),
        playerProfile: JSON.stringify(aiPlayers[0] || {}),
      });
      if (result.success) {
        setStrategicTips(result.tips);
      } else {
        setTipsError(result.error || "An unknown error occurred.");
      }
    });
  };

  const handleSaveTip = (tip: string) => {
    if(!selectedGame) return;
    addSavedTip({ tip, game: selectedGame });
    toast({
      title: "Tip Saved!",
      description: "You can review your saved tips later.",
    });
  };

  const handleGameTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGameTitle(e.target.value);
    setGameState(null);
    setAiPlayers([]);
    setStrategicTips([]);
  }

  const handleDeveloperChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDeveloper(e.target.value);
    setGameState(null);
    setAiPlayers([]);
    setStrategicTips([]);
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Dashboard
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Game Setup</CardTitle>
            <CardDescription>
              Enter your game and sync your progress.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="game-title">Game Title</Label>
              <Input
                id="game-title"
                placeholder="e.g., Stratego Prime"
                value={gameTitle}
                onChange={handleGameTitleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="developer">Developer (Optional)</Label>
              <Input
                id="developer"
                placeholder="e.g., Hasbro"
                value={developer}
                onChange={handleDeveloperChange}
              />
            </div>
            <Button
              onClick={handleSync}
              disabled={!selectedGame || isSyncing}
              className="w-full"
            >
              {isSyncing ? (
                <Loader className="animate-spin" />
              ) : (
                <RefreshCw />
              )}
              {isSyncing ? "Syncing..." : "Sync Game Progress"}
            </Button>
            {gameState && (
              <div className="p-3 rounded-lg bg-secondary text-secondary-foreground text-xs font-mono">
                <p className="font-bold mb-2">Synced State:</p>
                <pre>
                  <code>{JSON.stringify(gameState, null, 2)}</code>
                </pre>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users /> AI Player Generation
            </CardTitle>
            <CardDescription>
              Create unique AI opponents or teammates for {selectedGame || "your game"}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="profile-desc">Player Style (Optional)</Label>
              <Textarea
                id="profile-desc"
                placeholder="e.g., 'Aggressive rush style', 'Defensive turtle', 'Unpredictable wildcard'"
                value={profileDescription}
                onChange={(e) => setProfileDescription(e.target.value)}
                rows={2}
              />
            </div>
            <Button
              onClick={handleGeneratePlayers}
              disabled={isGeneratingPlayers || !selectedGame}
            >
              {isGeneratingPlayers ? (
                <Loader className="animate-spin" />
              ) : (
                <Sparkles />
              )}
              Generate AI Players
            </Button>

            {isGeneratingPlayers && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-48 rounded-lg" />
              </div>
            )}
            
            {generationError && (
                 <Alert variant="destructive">
                   <AlertTitle>Generation Failed</AlertTitle>
                   <AlertDescription>{generationError}</AlertDescription>
                 </Alert>
            )}

            {!isGeneratingPlayers && aiPlayers.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in-50 duration-500">
                {aiPlayers.map((player) => (
                  <AIPlayerCard key={player.name} player={player} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot /> Strategic Suggestions
            </CardTitle>
            <CardDescription>
              Get real-time strategic tips based on your current game state.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleGenerateTips}
              disabled={isGeneratingTips || !gameState}
              size="lg"
            >
              {isGeneratingTips ? (
                <Loader className="animate-spin" />
              ) : (
                <Sparkles />
              )}
              Suggest Strategies
            </Button>
            
            {tipsError && (
                 <Alert variant="destructive">
                   <AlertTitle>Suggestion Failed</AlertTitle>
                   <AlertDescription>{tipsError}</AlertDescription>
                 </Alert>
            )}

            {isGeneratingTips && (
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-4/5" />
              </div>
            )}

            {!isGeneratingTips && strategicTips.length > 0 && (
              <div className="space-y-3 animate-in fade-in-50 duration-500">
                {strategicTips.map((tip, index) => (
                  <div key={index} className="group flex items-center gap-2">
                    <div className="flex-1 p-3 bg-secondary rounded-lg flex items-center justify-between">
                      <p className="text-secondary-foreground">{tip}</p>
                      <Button variant="ghost" size="sm" onClick={() => handleSaveTip(tip)}>Save Tip</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
