"use client";

import MusicPlayer from "@/components/music/MusicPlayer";
import FlowerPetals from "@/components/effects/FlowerPetals";
import BottomNav from "@/components/navigation/BottomNav";

import { useInvitation } from "@/contexts/InvitationContext";

import Cover from "@/sections/Cover/Cover";
import Hero from "@/sections/Hero/Hero";
import Countdown from "@/sections/Countdown/Countdown";
import Quote from "@/sections/Quote/Quote";
import Couple from "@/sections/Couple/Couple";
import Story from "@/sections/Story/Story";
import Event from "@/sections/Event/Event";
import Gallery from "@/sections/Gallery/Gallery";
import Gift from "@/sections/Gift/Gift";
import RSVP from "@/sections/RSVP/RSVP";
import Wishes from "@/sections/Wishes/Wishes";
import { wedding } from "@/data/wedding";
import PhonePreview from "@/components/preview/PhonePreview";

export default function Home() {
  const { opened } = useInvitation();

  if (!opened) {
    return <Cover />;
  }

    return (
  <PhonePreview>

    <main>

      <MusicPlayer />

      <FlowerPetals />

      <Hero />

      <Countdown />

      <Quote />

      <Couple />

      <Story />

      <Event />

      <RSVP />

      <Wishes />

      <Gallery />

      <BottomNav />

    </main>

  </PhonePreview>
);
}