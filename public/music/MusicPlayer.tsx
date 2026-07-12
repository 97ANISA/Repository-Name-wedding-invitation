"use client";

import { useEffect, useRef } from "react";
import { useInvitation } from "@/contexts/InvitationContext";
import { wedding } from "@/data/wedding";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { opened } = useInvitation();

  useEffect(() => {
    if (!audioRef.current) return;

    if (opened) {
      audioRef.current
        .play()
        .catch(() => {
          // Browser bisa memblokir autoplay jika tidak dianggap hasil interaksi user.
        });
    } else {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [opened]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
      src={wedding.music.src}
    />
  );
}