import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, RotateCcw, Download, Settings } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export function QuickActions() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const restartMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/restart"),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "WhatsApp client restart initiated",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/status'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to restart client",
        variant: "destructive",
      });
    },
  });

  const actions = [
    {
      title: "Send Test Message",
      description: "Quick message test",
      icon: Send,
      iconBg: "bg-whatsapp/20",
      iconColor: "text-whatsapp",
      hoverBg: "group-hover:bg-whatsapp/30",
      testId: "action-send-test",
      onClick: () => {
        toast({
          title: "Test Message",
          description: "This would open a test message dialog",
        });
      },
    },
    {
      title: "Restart Client", 
      description: "Reconnect WhatsApp",
      icon: RotateCcw,
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-500",
      hoverBg: "group-hover:bg-blue-500/30",
      testId: "action-restart",
      onClick: () => restartMutation.mutate(),
      loading: restartMutation.isPending,
    },
    {
      title: "Export Logs",
      description: "Download system logs", 
      icon: Download,
      iconBg: "bg-purple-500/20",
      iconColor: "text-purple-500",
      hoverBg: "group-hover:bg-purple-500/30",
      testId: "action-export-logs",
      onClick: () => {
        // This would be handled by the SystemLogs component's download function
        const event = new CustomEvent('downloadLogs');
        window.dispatchEvent(event);
      },
    },
    {
      title: "Bot Settings",
      description: "Configure responses",
      icon: Settings,
      iconBg: "bg-orange-500/20", 
      iconColor: "text-orange-500",
      hoverBg: "group-hover:bg-orange-500/30",
      testId: "action-settings",
      onClick: () => {
        toast({
          title: "Settings",
          description: "Settings panel would open here",
        });
      },
    },
  ];

  return (
    <Card className="p-6" data-testid="card-quick-actions">
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          
          return (
            <Button
              key={action.testId}
              variant="outline"
              className="flex flex-col items-center gap-3 p-4 h-auto hover:bg-accent transition-colors group"
              onClick={action.onClick}
              disabled={action.loading}
              data-testid={`button-${action.testId}`}
            >
              <div className={`w-12 h-12 ${action.iconBg} rounded-lg flex items-center justify-center ${action.hoverBg} transition-colors`}>
                <Icon className={`${action.iconColor} text-xl w-6 h-6`} />
              </div>
              <div className="text-center">
                <div className="text-sm font-medium">{action.title}</div>
                <div className="text-xs text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
