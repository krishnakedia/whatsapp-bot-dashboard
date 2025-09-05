import { Sidebar } from "@/components/sidebar";
import { StatsCards } from "@/components/stats-cards";
import { QRCodeCard } from "@/components/qr-code-card";
import { APIEndpoints } from "@/components/api-endpoints";
import { RecentMessages } from "@/components/recent-messages";
import { SystemLogs } from "@/components/system-logs";
import { QuickActions } from "@/components/quick-actions";
import { useQuery } from "@tanstack/react-query";
import { Play, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { data: status } = useQuery({
    queryKey: ['/api/status'],
    refetchInterval: 5000,
  });

  const lastUpdated = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="border-b border-border bg-card px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold" data-testid="page-title">Dashboard</h1>
              <p className="text-sm text-muted-foreground">Monitor and manage your WhatsApp bot</p>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                className="bg-whatsapp hover:bg-whatsapp-dark text-white"
                data-testid="button-start-bot"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Bot
              </Button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span data-testid="text-last-updated">Last updated: {lastUpdated}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Stats Cards */}
            <StatsCards />
            
            {/* QR Code & API Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <QRCodeCard />
              <APIEndpoints />
            </div>
            
            {/* Recent Messages & Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentMessages />
              <SystemLogs />
            </div>
            
            {/* Quick Actions */}
            <QuickActions />
          </div>
        </main>
      </div>
    </div>
  );
}
