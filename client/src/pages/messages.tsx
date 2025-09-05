import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendMessageSchema, type SendMessage } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Send, Users, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

export default function Messages() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<SendMessage>({
    resolver: zodResolver(sendMessageSchema),
    defaultValues: {
      to: "",
      message: "",
    },
  });

  const { data: messagesData } = useQuery({
    queryKey: ['/api/messages'],
    refetchInterval: 5000,
  });

  const { data: chatsData } = useQuery({
    queryKey: ['/api/chats'],
    refetchInterval: 30000,
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: SendMessage) => apiRequest("POST", "/api/send-message", data),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Message sent successfully",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
      queryClient.invalidateQueries({ queryKey: ['/api/stats'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: SendMessage) => {
    sendMessageMutation.mutate(data);
  };

const messages = (messagesData as any)?.messages || [];
const chats = (chatsData as any)?.chats || [];

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold" data-testid="page-title">Messages</h1>
            <p className="text-muted-foreground">Send and manage WhatsApp messages</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Send Message Form */}
        <div className="lg:col-span-1">
          <Card className="p-6" data-testid="card-send-message">
            <h2 className="text-lg font-semibold mb-4">Send Message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="to"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="+1234567890"
                          {...field}
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Type your message here..."
                          rows={4}
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={sendMessageMutation.isPending}
                  data-testid="button-send"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {sendMessageMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </Card>

          {/* Active Chats */}
          <Card className="p-6 mt-6" data-testid="card-active-chats">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Active Chats ({chats.length})
            </h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {chats.length === 0 ? (
                <p className="text-muted-foreground text-sm" data-testid="text-no-chats">
                  No active chats yet
                </p>
              ) : (
                chats.map((chat: any) => (
                  <div
                    key={chat.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-accent cursor-pointer"
                    onClick={() => form.setValue("to", chat.id.replace("@c.us", ""))}
                    data-testid={`chat-${chat.id}`}
                  >
                    <div>
                      <p className="font-medium text-sm">{chat.name || "Unknown"}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-48">
                        {chat.lastMessage || "No messages"}
                      </p>
                    </div>
                    {chat.unreadCount > 0 && (
                      <span className="bg-whatsapp text-white text-xs px-2 py-1 rounded-full">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* Message History */}
        <div className="lg:col-span-2">
          <Card className="p-6" data-testid="card-message-history">
            <h2 className="text-lg font-semibold mb-4">Message History</h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto" data-testid="messages-list">
              {messages.length === 0 ? (
                <div className="text-center text-muted-foreground py-8" data-testid="text-no-messages">
                  No messages yet. Send your first message!
                </div>
              ) : (
                messages.map((message: any) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      message.isFromMe ? "justify-end" : "justify-start"
                    )}
                    data-testid={`message-${message.id}`}
                  >
                    <div
                      className={cn(
                        "max-w-xs lg:max-w-md p-3 rounded-lg",
                        message.isFromMe
                          ? "bg-whatsapp text-white rounded-br-sm"
                          : "bg-secondary rounded-bl-sm"
                      )}
                    >
                      <p className="text-sm">{message.body}</p>
                      <p
                        className={cn(
                          "text-xs mt-1",
                          message.isFromMe ? "text-whatsapp-dark" : "text-muted-foreground"
                        )}
                      >
                        {formatTime(message.timestamp)} • {message.isFromMe ? "You" : message.from.split("@")[0]}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}