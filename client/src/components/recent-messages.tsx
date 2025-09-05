import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

export function RecentMessages() {
  const { data: messagesData, refetch } = useQuery({
    queryKey: ['/api/messages'],
    refetchInterval: 10000,
  });

const messages = (messagesData as any)?.messages || [];

  const getInitials = (from: string) => {
    // Extract name from phone number or chat ID - simplified for demo
    const parts = from.split('@')[0];
    return parts.slice(-2).toUpperCase();
  };

  const getAvatarColor = (from: string) => {
    const colors = [
      'from-blue-400 to-purple-500',
      'from-green-400 to-teal-500', 
      'from-pink-400 to-red-500',
      'from-yellow-400 to-orange-500',
      'from-indigo-400 to-blue-500',
    ];
    const index = from.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card className="p-6" data-testid="card-recent-messages">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Recent Messages</h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => refetch()}
          data-testid="button-refresh-messages"
        >
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto" data-testid="messages-container">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground py-8" data-testid="text-no-messages">
            No messages yet. Send your first message via the API!
          </div>
        ) : (
          messages.map((message: any) => (
            <div 
              key={message.id} 
              className={cn(
                "flex items-start gap-3",
                message.isFromMe ? "justify-end" : ""
              )}
              data-testid={`message-${message.id}`}
            >
              {!message.isFromMe && (
                <div className={`w-8 h-8 bg-gradient-to-br ${getAvatarColor(message.from)} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                  {getInitials(message.from)}
                </div>
              )}
              
              <div className={cn("flex-1 min-w-0", message.isFromMe ? "text-right" : "")}>
                <div className={cn("flex items-center gap-2 mb-1", message.isFromMe ? "justify-end" : "")}>
                  {!message.isFromMe && <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>}
                  <span className="text-sm font-medium" data-testid={`sender-${message.id}`}>
                    {message.isFromMe ? "Bot" : getInitials(message.from)}
                  </span>
                  {message.isFromMe && <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>}
                </div>
                <div 
                  className={cn(
                    "message-bubble text-sm p-2 rounded-lg max-w-xs",
                    message.isFromMe 
                      ? "message-sent bg-whatsapp text-white ml-auto" 
                      : "message-received bg-secondary"
                  )}
                  data-testid={`body-${message.id}`}
                >
                  {message.body}
                </div>
              </div>
              
              {message.isFromMe && (
                <div className="w-8 h-8 bg-whatsapp rounded-full flex items-center justify-center text-white text-xs font-bold">
                  <Bot className="w-4 h-4" />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
