"use client";

import { useAppContext } from "@/context/app-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bookmark, Trash2 } from "lucide-react";

export default function SavedTipsPage() {
  const { savedTips, removeSavedTip } = useAppContext();

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Saved Tips
        </h1>
      </div>

      {savedTips.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-96 border-2 border-dashed rounded-lg">
          <Bookmark className="h-16 w-16 text-muted-foreground" />
          <h2 className="mt-6 text-xl font-semibold">No Tips Saved Yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Go to the dashboard to generate and save strategic tips.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {savedTips.map((tip) => (
            <Card key={tip.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-base">{tip.tip}</CardTitle>
                <CardDescription>
                  For {tip.game} - Saved on {tip.timestamp}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => removeSavedTip(tip.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Remove Tip
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
