"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { AIPlayerProfile } from "@/lib/types";
import { Bot } from "lucide-react";

interface AIPlayerCardProps {
  player: AIPlayerProfile;
}

export default function AIPlayerCard({ player }: AIPlayerCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="text-primary" /> {player.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div>
          <h4 className="font-semibold text-sm mb-1 text-muted-foreground">Description</h4>
          <p className="text-sm">{player.description}</p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-1 text-muted-foreground">Grinding Strategy</h4>
          <p className="text-sm">{player.strategy}</p>
        </div>
      </CardContent>
    </Card>
  );
}
