"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { useQuery, useMutation } from "convex/react";
import { SideBarUser } from "../auth/sidebar-user";
import { NewChat } from "./new-chat";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

function HistorySection() {
  const chatHistory = useQuery(api.chats.listUserChats);
  const pathname = usePathname();
  const deleteChatMutation = useMutation(api.chats.deleteChat);

  return (
    <SidebarGroup>
      <SidebarGroupLabel>History</SidebarGroupLabel>
      <SidebarGroupContent>
        {chatHistory === undefined ? (
          <div className="p-2 text-sm text-gray-500">Loading...</div>
        ) : chatHistory && chatHistory.length > 0 ? (
          chatHistory.map(chat => {
            const isActive = pathname === `/chat/${chat._id}`;
            return (
              <div
                key={chat._id}
                className="relative hover:[&>button]:opacity-100"
              >
                <Link
                  href={`/chat/${chat._id}`}
                  prefetch={true}
                  className={cn(
                    "hover:bg-accent block w-full cursor-pointer overflow-hidden rounded-md p-2 text-ellipsis whitespace-nowrap transition-colors duration-150",
                    isActive && "bg-accent"
                  )}
                >
                  {chat.title}
                </Link>
                <button
                  className="absolute top-1/2 right-2 -translate-y-1/2 transform rounded p-1 opacity-0 transition-opacity duration-150 hover:bg-red-100"
                  onClick={e => {
                    e.stopPropagation();
                    deleteChatMutation({ chatId: chat._id });
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })
        ) : (
          <div className="p-2 text-sm text-gray-500">No chats yet</div>
        )}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function ChatSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <h1 className="m-1.5 text-2xl font-bold text-black">Zen</h1>
      </SidebarHeader>
      <SidebarSeparator />

      <SidebarContent>
        <NewChat />

        <HistorySection />
      </SidebarContent>

      <SidebarFooter>
        <SideBarUser />
      </SidebarFooter>
    </Sidebar>
  );
}
