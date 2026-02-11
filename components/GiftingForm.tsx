"use client";

import { useState } from "react";
import { usePotato } from "@/context/PotatoContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function GiftingForm() {
  const { currentUser, allUsers, getUserBalance, giftPotatoes } = usePotato();
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [amount, setAmount] = useState<string>("1");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const currentBalance = getUserBalance(currentUser.id);

  // Filter out current user from recipient list
  const availableRecipients = allUsers.filter((u) => u.id !== currentUser.id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!selectedUserId) {
      setMessage({ type: "error", text: "Please select a recipient" });
      return;
    }

    const giftAmount = parseInt(amount);
    if (isNaN(giftAmount) || giftAmount <= 0) {
      setMessage({ type: "error", text: "Please enter a valid amount" });
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await giftPotatoes(selectedUserId, giftAmount);

      if (result.success) {
        setMessage({ type: "success", text: result.message });
        setAmount("1");
        setSelectedUserId("");
      } else {
        setMessage({ type: "error", text: result.message });
      }
    } catch (error) {
      setMessage({ type: "error", text: "An error occurred" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-lg border-potato-300">
      <CardHeader className="bg-gradient-to-r from-potato-100 to-potato-200">
        <CardTitle className="text-2xl text-potato-800 flex items-center gap-2">
          🥔 Gift Potatoes
        </CardTitle>
        <CardDescription className="text-potato-700">
          You have <span className="font-bold text-potato-900">{currentBalance} potatoes</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="recipient" className="text-sm font-medium text-potato-800">
              Recipient
            </label>
            <Select value={selectedUserId} onValueChange={setSelectedUserId}>
              <SelectTrigger id="recipient" className="w-full">
                <SelectValue placeholder="Select a user..." />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {availableRecipients.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name} ({getUserBalance(user.id)} 🥔)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium text-potato-800">
              Amount
            </label>
            <Input
              id="amount"
              type="number"
              min="1"
              max={currentBalance}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full"
              placeholder="Enter amount..."
            />
            <p className="text-xs text-potato-600">
              Max: {currentBalance} potatoes
            </p>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || currentBalance === 0}
            className="w-full bg-potato-600 hover:bg-potato-700 text-white"
          >
            {isSubmitting ? "Gifting..." : "🎁 Gift Potatoes"}
          </Button>

          {message && (
            <div
              className={`p-3 rounded-md text-sm ${
                message.type === "success"
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="text-xs text-potato-600 mt-4 p-3 bg-potato-50 rounded-md border border-potato-200">
            💡 <strong>Tip:</strong> There's a 30% chance the recipient will gift you 2 potatoes back!
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
