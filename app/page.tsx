"use client";

import Cover from "@/sections/Cover/Cover";
import Hero from "@/sections/Hero/Hero";
import Countdown from "@/sections/Countdown/Countdown";
import Quote from "@/sections/Quote/Quote";
import Couple from "@/sections/Couple/Couple";
import Story from "@/sections/Story/Story";
import Event from "@/sections/Event/Event";
import { useInvitation } from "@/contexts/InvitationContext";

export default function Home() {
  const { opened } = useInvitation();

  if (!opened) {
    return <Cover />;
  }

  return (
    <main>
      <Hero />
      <Countdown />
      <Quote />
      <Couple />
      <Story />
      <Event />
    </main>
  );
}