import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function APIEndpoints() {
  const { toast } = useToast();

  const endpoints = [
    {
      method: "POST",
      methodColor: "bg-whatsapp",
      path: "/api/send-message",
      description: "Send message to WhatsApp number",
      example: `{"to": "1234567890", "message": "Hello!"}`,
      testId: "endpoint-send-message"
    },
    {
      method: "GET", 
      methodColor: "bg-blue-500",
      path: "/api/status",
      description: "Get bot connection status",
      example: `{"status": "connected", "ready": true}`,
      testId: "endpoint-status"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500", 
      path: "/api/chats",
      description: "List all active chats",
      example: `{"chats": [...], "count": 42}`,
      testId: "endpoint-chats"
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Endpoint copied to clipboard",
    });
  };

  return (
    <Card className="p-6" data-testid="card-api-endpoints">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">API Endpoints</h2>
        <span className="text-xs bg-whatsapp/20 text-whatsapp px-2 py-1 rounded-full">
          REST API
        </span>
      </div>
      
      <div className="space-y-4">
        {endpoints.map((endpoint) => (
          <div 
            key={endpoint.testId} 
            className="border border-border rounded-lg p-4"
            data-testid={`card-${endpoint.testId}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span 
                  className={`text-xs text-white px-2 py-1 rounded font-mono ${endpoint.methodColor}`}
                  data-testid={`method-${endpoint.testId}`}
                >
                  {endpoint.method}
                </span>
                <span 
                  className="text-sm font-mono"
                  data-testid={`path-${endpoint.testId}`}
                >
                  {endpoint.path}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(endpoint.path)}
                data-testid={`button-copy-${endpoint.testId}`}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>
            <p 
              className="text-xs text-muted-foreground mb-2"
              data-testid={`description-${endpoint.testId}`}
            >
              {endpoint.description}
            </p>
            <div 
              className="text-xs font-mono text-muted-foreground bg-secondary p-2 rounded"
              data-testid={`example-${endpoint.testId}`}
            >
              {endpoint.example}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="link" className="text-whatsapp p-0 h-auto" data-testid="link-full-api-docs">
          <ExternalLink className="w-4 h-4 mr-2" />
          View full API documentation
        </Button>
      </div>
    </Card>
  );
}
