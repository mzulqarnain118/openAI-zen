import { Loader } from "@/components/ai-elements/loader";

export default function Loading() {
  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="flex items-center space-x-2">
        <Loader className="animate-spin" size={20} />
        <p className="text-primary/70">Loading chat...</p>
      </div>
    </div>
  );
}
