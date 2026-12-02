"use client";

import { Show } from "@clerk/nextjs";
import { Dashboard } from "@/components/Dashboard";
import { PublicBoard } from "@/components/tools/PublicBoard";

export default function HomePage() {
  return (
    <>
      <Show when="signed-out">
        <PublicBoard />
      </Show>
      <Show when="signed-in">
        <Dashboard />
      </Show>
    </>
  );
}
