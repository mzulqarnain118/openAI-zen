"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { AuthRedirect } from "@/components/auth/auth-redirect";
import { Loader } from "@/components/ai-elements/loader";

interface ChatLayoutProps {
  children: React.ReactNode;
}

export default function ChatLayout({ children }: ChatLayoutProps) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AuthLoading>
        <div className="grid w-full place-content-center">
          <Loader size={24} />
        </div>
      </AuthLoading>
      <Authenticated>
        <ChatSidebar />
        <main className="flex flex-1 flex-col">{children}</main>
      </Authenticated>
      <Unauthenticated>
        <AuthRedirect />
      </Unauthenticated>
    </SidebarProvider>
  );
}
