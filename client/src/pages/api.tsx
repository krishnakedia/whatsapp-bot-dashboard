import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, ExternalLink, ArrowLeft, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { useState } from "react";

export default function API() {
  const { toast } = useToast();
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  const endpoints = [
    {
      method: "POST",
      methodColor: "bg-whatsapp",
      path: "/api/send-message",
      description: "Send a WhatsApp message to a specific phone number",
      parameters: [
        { name: "to", type: "string", required: true, description: "Phone number (e.g., +1234567890)" },
        { name: "message", type: "string", required: true, description: "Message content" }
      ],
      example: {
        request: `{
  "to": "+1234567890",
  "message": "Hello from WhatsApp Bot!"
}`,
        response: `{
  "success": true,
  "message": "Message sent successfully"
}`
      },
      testId: "endpoint-send-message"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500",
      path: "/api/status",
      description: "Get the current status of the WhatsApp bot",
      parameters: [],
      example: {
        response: `{
  "ready": true,
  "connected": true,
  "status": {
    "id": "...",
    "isReady": true,
    "isConnected": true,
    "lastUpdated": "2025-01-05T..."
  }
}`
      },
      testId: "endpoint-status"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500",
      path: "/api/chats",
      description: "List all active WhatsApp chats",
      parameters: [],
      example: {
        response: `{
  "chats": [
    {
      "id": "1234567890@c.us",
      "name": "John Doe",
      "isGroup": false,
      "unreadCount": 2,
      "lastMessage": "Hello!"
    }
  ],
  "count": 1
}`
      },
      testId: "endpoint-chats"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500",
      path: "/api/messages",
      description: "Get recent messages history",
      parameters: [
        { name: "limit", type: "number", required: false, description: "Number of messages to return (default: 50)" }
      ],
      example: {
        response: `{
  "messages": [
    {
      "id": "...",
      "from": "1234567890@c.us",
      "to": "...",
      "body": "Hello!",
      "timestamp": "2025-01-05T...",
      "type": "text",
      "isFromMe": false
    }
  ]
}`
      },
      testId: "endpoint-messages"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500",
      path: "/api/logs",
      description: "Get system logs with optional filtering",
      parameters: [
        { name: "limit", type: "number", required: false, description: "Number of logs to return (default: 100)" },
        { name: "level", type: "string", required: false, description: "Filter by log level (INFO, WARN, ERROR)" }
      ],
      example: {
        response: `{
  "logs": [
    {
      "id": "...",
      "level": "INFO",
      "message": "WhatsApp client is ready!",
      "timestamp": "2025-01-05T..."
    }
  ]
}`
      },
      testId: "endpoint-logs"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500",
      path: "/api/stats",
      description: "Get bot statistics and metrics",
      parameters: [],
      example: {
        response: `{
  "stats": {
    "messagesSent": 42,
    "messagesReceived": 123,
    "activeChats": 15,
    "apiRequests": 456,
    "lastUpdated": "2025-01-05T..."
  }
}`
      },
      testId: "endpoint-stats"
    },
    {
      method: "GET",
      methodColor: "bg-blue-500",
      path: "/api/qr-code",
      description: "Get QR code for WhatsApp authentication",
      parameters: [],
      example: {
        response: `{
  "qrCode": "data:image/png;base64,iVBORw0KGgoAAAA..."
}`
      },
      testId: "endpoint-qr-code"
    },
    {
      method: "POST",
      methodColor: "bg-orange-500",
      path: "/api/restart",
      description: "Restart the WhatsApp client connection",
      parameters: [],
      example: {
        response: `{
  "success": true,
  "message": "WhatsApp client restart initiated"
}`
      },
      testId: "endpoint-restart"
    }
  ];

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(`${type}-${text}`);
    setTimeout(() => setCopiedEndpoint(null), 2000);
    toast({
      title: "Copied!",
      description: `${type} copied to clipboard`,
    });
  };

  const baseUrl = window.location.origin;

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
            <h1 className="text-2xl font-bold" data-testid="page-title">API Documentation</h1>
            <p className="text-muted-foreground">Complete REST API reference for WhatsApp Bot</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-whatsapp/20 text-whatsapp border-whatsapp">
          REST API v1.0
        </Badge>
      </div>

      {/* Base URL */}
      <Card className="p-6" data-testid="card-base-url">
        <h2 className="text-lg font-semibold mb-4">Base URL</h2>
        <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
          <code className="text-sm font-mono">{baseUrl}</code>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(baseUrl, "Base URL")}
            data-testid="button-copy-base-url"
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      {/* Endpoints */}
      <div className="space-y-4">
        {endpoints.map((endpoint) => (
          <Card key={endpoint.testId} className="p-6" data-testid={`card-${endpoint.testId}`}>
            <div className="space-y-4">
              {/* Method and Path */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge className={`${endpoint.methodColor} text-white`}>
                    {endpoint.method}
                  </Badge>
                  <code className="text-lg font-mono" data-testid={`path-${endpoint.testId}`}>
                    {endpoint.path}
                  </code>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(`${baseUrl}${endpoint.path}`, "Endpoint")}
                    data-testid={`button-copy-${endpoint.testId}`}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(`${baseUrl}${endpoint.path}`, '_blank')}
                    disabled={endpoint.method !== "GET"}
                    data-testid={`button-test-${endpoint.testId}`}
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground" data-testid={`description-${endpoint.testId}`}>
                {endpoint.description}
              </p>

              {/* Parameters */}
              {endpoint.parameters.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Parameters:</h4>
                  <div className="space-y-2">
                    {endpoint.parameters.map((param) => (
                      <div key={param.name} className="flex items-start gap-3 text-sm">
                        <code className="bg-secondary px-2 py-1 rounded text-xs">
                          {param.name}
                        </code>
                        <Badge variant={param.required ? "destructive" : "secondary"} className="text-xs">
                          {param.type}
                        </Badge>
                        {param.required && (
                          <Badge variant="outline" className="text-xs">
                            required
                          </Badge>
                        )}
                        <span className="text-muted-foreground">{param.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Examples */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {endpoint.example.request && (
                  <div>
                    <h4 className="font-medium mb-2">Request Example:</h4>
                    <pre className="bg-secondary p-3 rounded-lg overflow-x-auto text-xs">
                      <code>{endpoint.example.request}</code>
                    </pre>
                  </div>
                )}
                <div>
                  <h4 className="font-medium mb-2">Response Example:</h4>
                  <pre className="bg-secondary p-3 rounded-lg overflow-x-auto text-xs">
                    <code>{endpoint.example.response}</code>
                  </pre>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Additional Information */}
      <Card className="p-6" data-testid="card-additional-info">
        <h2 className="text-lg font-semibold mb-4">Additional Information</h2>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-medium">Authentication:</h4>
            <p className="text-muted-foreground">
              Currently, no authentication is required for API access. In production, consider implementing API key authentication.
            </p>
          </div>
          <div>
            <h4 className="font-medium">Rate Limiting:</h4>
            <p className="text-muted-foreground">
              No rate limiting is currently implemented. Be mindful of WhatsApp's rate limits when sending messages.
            </p>
          </div>
          <div>
            <h4 className="font-medium">Error Handling:</h4>
            <p className="text-muted-foreground">
              All endpoints return standard HTTP status codes. Error responses include a descriptive message in JSON format.
            </p>
          </div>
          <div>
            <h4 className="font-medium">CORS:</h4>
            <p className="text-muted-foreground">
              Cross-origin requests are allowed. The API can be accessed from any domain.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}