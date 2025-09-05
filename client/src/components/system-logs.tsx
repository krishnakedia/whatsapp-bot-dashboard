import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function SystemLogs() {
  const [logLevel, setLogLevel] = useState("All");
  
  const { data: logsData } = useQuery({
    queryKey: ['/api/logs', { level: logLevel }],
    refetchInterval: 5000,
  });

  const logs = logsData?.logs || [];

  const getLevelColor = (level: string) => {
    switch (level.toUpperCase()) {
      case 'ERROR': return 'text-red-500';
      case 'WARN': return 'text-yellow-500';
      case 'INFO': return 'text-whatsapp';
      case 'DEBUG': return 'text-blue-500';
      default: return 'text-muted-foreground';
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit", 
      second: "2-digit",
      hour12: false,
    });
  };

  const downloadLogs = () => {
    const logsText = logs.map(log => 
      `${formatTime(log.timestamp)} ${log.level.toUpperCase()} ${log.message}`
    ).join('\n');
    
    const blob = new Blob([logsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-bot-logs-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="p-6" data-testid="card-system-logs">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">System Logs</h2>
        <div className="flex gap-2">
          <Select value={logLevel} onValueChange={setLogLevel}>
            <SelectTrigger className="w-24 h-8 text-xs" data-testid="select-log-level">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Info">Info</SelectItem>
              <SelectItem value="Warn">Warning</SelectItem>
              <SelectItem value="Error">Error</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={downloadLogs}
            data-testid="button-download-logs"
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto font-mono text-xs" data-testid="logs-container">
        {logs.length === 0 ? (
          <div className="text-center text-muted-foreground py-8" data-testid="text-no-logs">
            No logs available for the selected level.
          </div>
        ) : (
          logs.map((log: any) => (
            <div 
              key={log.id} 
              className="flex items-start gap-3 py-1"
              data-testid={`log-${log.id}`}
            >
              <span 
                className="text-muted-foreground whitespace-nowrap"
                data-testid={`time-${log.id}`}
              >
                {formatTime(log.timestamp)}
              </span>
              <span 
                className={cn("font-medium", getLevelColor(log.level))}
                data-testid={`level-${log.id}`}
              >
                {log.level.toUpperCase()}
              </span>
              <span 
                className="text-muted-foreground flex-1"
                data-testid={`message-${log.id}`}
              >
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
