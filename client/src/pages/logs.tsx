import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Download, ArrowLeft, Search, RefreshCw, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Link } from "wouter";

export default function Logs() {
  const [logLevel, setLogLevel] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [limit, setLimit] = useState("100");

  const { data: logsData, refetch, isLoading } = useQuery({
    queryKey: ['/api/logs', { level: logLevel !== "All" ? logLevel : undefined, limit: parseInt(limit) }],
    refetchInterval: 5000,
  });

  const logs = logsData?.logs || [];

  const filteredLogs = logs.filter(log =>
    searchTerm === "" || 
    log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLevelColor = (level: string) => {
    switch (level.toUpperCase()) {
      case 'ERROR': return 'text-red-500 bg-red-500/20 border-red-500/30';
      case 'WARN': return 'text-yellow-500 bg-yellow-500/20 border-yellow-500/30';
      case 'INFO': return 'text-whatsapp bg-whatsapp/20 border-whatsapp/30';
      case 'DEBUG': return 'text-blue-500 bg-blue-500/20 border-blue-500/30';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const downloadLogs = () => {
    const logsText = filteredLogs.map(log => 
      `${formatTime(log.timestamp)} [${log.level.toUpperCase()}] ${log.message}`
    ).join('\n');
    
    const blob = new Blob([logsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-bot-logs-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getLogStats = () => {
    const stats = {
      total: filteredLogs.length,
      error: filteredLogs.filter(log => log.level.toUpperCase() === 'ERROR').length,
      warn: filteredLogs.filter(log => log.level.toUpperCase() === 'WARN').length,
      info: filteredLogs.filter(log => log.level.toUpperCase() === 'INFO').length,
      debug: filteredLogs.filter(log => log.level.toUpperCase() === 'DEBUG').length,
    };
    return stats;
  };

  const stats = getLogStats();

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
            <h1 className="text-2xl font-bold" data-testid="page-title">System Logs</h1>
            <p className="text-muted-foreground">Monitor system activity and troubleshoot issues</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isLoading}
            data-testid="button-refresh"
          >
            <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={downloadLogs}
            data-testid="button-download"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4" data-testid="card-stat-total">
          <div className="text-center">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Logs</div>
          </div>
        </Card>
        <Card className="p-4" data-testid="card-stat-error">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-500">{stats.error}</div>
            <div className="text-sm text-muted-foreground">Errors</div>
          </div>
        </Card>
        <Card className="p-4" data-testid="card-stat-warn">
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-500">{stats.warn}</div>
            <div className="text-sm text-muted-foreground">Warnings</div>
          </div>
        </Card>
        <Card className="p-4" data-testid="card-stat-info">
          <div className="text-center">
            <div className="text-2xl font-bold text-whatsapp">{stats.info}</div>
            <div className="text-sm text-muted-foreground">Info</div>
          </div>
        </Card>
        <Card className="p-4" data-testid="card-stat-debug">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">{stats.debug}</div>
            <div className="text-sm text-muted-foreground">Debug</div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6" data-testid="card-filters">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          <Select value={logLevel} onValueChange={setLogLevel}>
            <SelectTrigger className="w-32" data-testid="select-log-level">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Levels</SelectItem>
              <SelectItem value="ERROR">Error</SelectItem>
              <SelectItem value="WARN">Warning</SelectItem>
              <SelectItem value="INFO">Info</SelectItem>
              <SelectItem value="DEBUG">Debug</SelectItem>
            </SelectContent>
          </Select>
          <Select value={limit} onValueChange={setLimit}>
            <SelectTrigger className="w-24" data-testid="select-limit">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
              <SelectItem value="200">200</SelectItem>
              <SelectItem value="500">500</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2 flex-1 min-w-64">
            <Search className="w-4 h-4" />
            <Input
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              data-testid="input-search"
            />
          </div>
        </div>
      </Card>

      {/* Logs */}
      <Card className="p-6" data-testid="card-logs">
        <div className="space-y-2 max-h-[600px] overflow-y-auto font-mono text-sm" data-testid="logs-container">
          {isLoading ? (
            <div className="text-center text-muted-foreground py-8">
              Loading logs...
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="text-center text-muted-foreground py-8" data-testid="text-no-logs">
              No logs found matching your criteria.
            </div>
          ) : (
            filteredLogs.map((log: any) => (
              <div 
                key={log.id} 
                className="flex items-start gap-3 py-2 border-b border-border/50 hover:bg-accent/50 px-2 rounded"
                data-testid={`log-${log.id}`}
              >
                <span 
                  className="text-xs text-muted-foreground whitespace-nowrap font-mono w-32"
                  data-testid={`time-${log.id}`}
                >
                  {formatTime(log.timestamp)}
                </span>
                <Badge 
                  variant="outline"
                  className={cn("font-mono text-xs w-16 justify-center", getLevelColor(log.level))}
                  data-testid={`level-${log.id}`}
                >
                  {log.level.toUpperCase()}
                </Badge>
                <span 
                  className="text-muted-foreground flex-1 break-words"
                  data-testid={`message-${log.id}`}
                >
                  {log.message}
                </span>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}