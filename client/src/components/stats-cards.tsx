import { useQuery } from "@tanstack/react-query";
import { Send, Inbox, Users, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

export function StatsCards() {
  const { data: stats } = useQuery({
    queryKey: ['/api/stats'],
    refetchInterval: 30000,
  });

  const cards = [
    {
      title: "Messages Sent",
value: (stats as any)?.stats?.messagesSent || 0,
      change: "+12% from yesterday",
      changeColor: "text-whatsapp",
      icon: Send,
      iconBg: "bg-whatsapp/20",
      iconColor: "text-whatsapp",
      testId: "stat-messages-sent"
    },
    {
      title: "Messages Received", 
value: (stats as any)?.stats?.messagesReceived || 0,
      change: "+8% from yesterday",
      changeColor: "text-blue-500",
      icon: Inbox,
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-500",
      testId: "stat-messages-received"
    },
    {
      title: "Active Chats",
value: (stats as any)?.stats?.activeChats || 0,
      change: "+3 new today",
      changeColor: "text-purple-500",
      icon: Users,
      iconBg: "bg-purple-500/20", 
      iconColor: "text-purple-500",
      testId: "stat-active-chats"
    },
    {
      title: "API Requests",
value: (stats as any)?.stats?.apiRequests || 0,
      change: "+24% from yesterday",
      changeColor: "text-orange-500",
      icon: TrendingUp,
      iconBg: "bg-orange-500/20",
      iconColor: "text-orange-500",
      testId: "stat-api-requests"
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        
        return (
          <Card key={card.testId} className="p-4" data-testid={`card-${card.testId}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.title}</p>
                <p 
                  className="text-2xl font-bold text-foreground" 
                  data-testid={`text-${card.testId}-value`}
                >
                  {card.value.toLocaleString()}
                </p>
              </div>
              <div className={`w-8 h-8 ${card.iconBg} rounded-lg flex items-center justify-center`}>
                <Icon className={`${card.iconColor} w-4 h-4`} />
              </div>
            </div>
            <p className={`text-xs ${card.changeColor} mt-2`} data-testid={`text-${card.testId}-change`}>
              {card.change}
            </p>
          </Card>
        );
      })}
    </div>
  );
}
