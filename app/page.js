"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useTheme } from "next-themes";

export default function Home() {
  const { setTheme } = useTheme();
  return (
    <div>
      <h2>Subscribe to OrangeRide</h2>
      <Button variant="outline">Subscribe</Button>
      <Button variant="outline" onClick={() => setTheme("light")}>
        Light mode
      </Button>
      <Button variant="outline" onClick={() => setTheme("dark")}>
        Dark mode
      </Button>
    </div>
  );
}
