import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  MessageCircle, 
  Code, 
  FileText, 
  Settings,
  Clock
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export function Sidebar() {
  const [location] = useLocation();
  
  const { data: status } = useQuery({
    queryKey: ['/api/status'],
    refetchInterval: 5000,
  });

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/messages", label: "Messages", icon: MessageCircle },
    { href: "/api", label: "API Endpoints", icon: Code },
    { href: "/logs", label: "Logs", icon: FileText },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  const uptime = "2h 34m"; // This would be calculated from server start time

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-whatsapp rounded-lg flex items-center justify-center">
            <MessageCircle className="text-white h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold" data-testid="text-app-name">WhatsApp Bot</h1>
            <p className="text-xs text-muted-foreground">v1.33.2</p>
          </div>
        </div>
      </div>
      
      {/* Status Section */}
      <div className="p-4 border-b border-border">
        <h2 className="text-sm font-medium mb-3">Connection Status</h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">WhatsApp Client</span>
            <span 
              className={cn(
                "status-indicator text-xs font-medium pl-3",
(status as any)?.ready ? "status-connected text-whatsapp" : "status-disconnected text-red-500"
              )}
              data-testid="status-whatsapp-client"
            >
{(status as any)?.ready ? "Connected" : "Disconnected"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Express Server</span>
            <span 
              className="status-indicator status-connected text-xs text-whatsapp font-medium pl-3"
              data-testid="status-express-server"
            >
              Running
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Session</span>
            <span className="text-xs text-muted-foreground" data-testid="text-session-status">
{(status as any)?.connected ? "Persistent" : "Not Available"}
            </span>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href === "/" && location === "/dashboard");
            const Icon = item.icon;
            
            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <span 
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer",
                      isActive 
                        ? "bg-accent text-accent-foreground" 
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground space-y-1">
          <div data-testid="text-server-info">Server: localhost:5000</div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span data-testid="text-uptime">Uptime: {uptime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
