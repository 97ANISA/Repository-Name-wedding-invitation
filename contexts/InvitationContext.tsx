"use client";

import { createContext, useContext, useState } from "react";

interface InvitationContextType {
  opened: boolean;
  openInvitation: () => void;
}

const InvitationContext =
  createContext<InvitationContextType | null>(null);

export function InvitationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [opened, setOpened] = useState(false);

  const openInvitation = () => {
    setOpened(true);
  };

  return (
    <InvitationContext.Provider
      value={{
        opened,
        openInvitation,
      }}
    >
      {children}
    </InvitationContext.Provider>
  );
}

export function useInvitation() {
  const context = useContext(InvitationContext);

  if (!context) {
    throw new Error("InvitationProvider tidak ditemukan");
  }

  return context;
}