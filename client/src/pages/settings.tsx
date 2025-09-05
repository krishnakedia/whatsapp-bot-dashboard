import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Save, RotateCcw, Smartphone, Bot, Bell, Shield } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  
  // Bot Settings State
  const [autoReply, setAutoReply] = useState(false);
  const [autoReplyMessage, setAutoReplyMessage] = useState("Thank you for your message! We'll get back to you soon.");
  const [welcomeMessage, setWelcomeMessage] = useState("Hello! Welcome to our WhatsApp bot.");
  const [workingHours, setWorkingHours] = useState(true);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [timezone, setTimezone] = useState("America/New_York");
  
  // Notification Settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [soundNotifications, setSoundNotifications] = useState(false);
  const [newMessageAlerts, setNewMessageAlerts] = useState(true);
  const [errorAlerts, setErrorAlerts] = useState(true);
  
  // API Settings
  const [apiRateLimit, setApiRateLimit] = useState("100");
  const [allowCors, setAllowCors] = useState(true);
  const [logLevel, setLogLevel] = useState("INFO");
  const [sessionTimeout, setSessionTimeout] = useState("30");

  const handleSave = () => {
    // In a real app, this would save to the backend
    toast({
      title: "Settings Saved",
      description: "Your settings have been updated successfully.",
    });
  };

  const handleReset = () => {
    // Reset to defaults
    setAutoReply(false);
    setAutoReplyMessage("Thank you for your message! We'll get back to you soon.");
    setWelcomeMessage("Hello! Welcome to our WhatsApp bot.");
    setWorkingHours(true);
    setStartTime("09:00");
    setEndTime("17:00");
    setTimezone("America/New_York");
    setEmailNotifications(true);
    setSoundNotifications(false);
    setNewMessageAlerts(true);
    setErrorAlerts(true);
    setApiRateLimit("100");
    setAllowCors(true);
    setLogLevel("INFO");
    setSessionTimeout("30");
    
    toast({
      title: "Settings Reset",
      description: "All settings have been reset to default values.",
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
            <h1 className="text-2xl font-bold" data-testid="page-title">Settings</h1>
            <p className="text-muted-foreground">Configure your WhatsApp bot behavior and preferences</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset} data-testid="button-reset">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} data-testid="button-save">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bot Behavior */}
        <Card className="p-6" data-testid="card-bot-behavior">
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Bot Behavior</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Auto Reply</Label>
                <div className="text-sm text-muted-foreground">
                  Automatically respond to new messages
                </div>
              </div>
              <Switch
                checked={autoReply}
                onCheckedChange={setAutoReply}
                data-testid="switch-auto-reply"
              />
            </div>

            {autoReply && (
              <div className="space-y-2">
                <Label htmlFor="auto-reply-message">Auto Reply Message</Label>
                <Textarea
                  id="auto-reply-message"
                  value={autoReplyMessage}
                  onChange={(e) => setAutoReplyMessage(e.target.value)}
                  placeholder="Enter your auto-reply message..."
                  rows={3}
                  data-testid="input-auto-reply-message"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="welcome-message">Welcome Message</Label>
              <Textarea
                id="welcome-message"
                value={welcomeMessage}
                onChange={(e) => setWelcomeMessage(e.target.value)}
                placeholder="Enter welcome message for new contacts..."
                rows={3}
                data-testid="input-welcome-message"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Working Hours</Label>
                <div className="text-sm text-muted-foreground">
                  Only respond during business hours
                </div>
              </div>
              <Switch
                checked={workingHours}
                onCheckedChange={setWorkingHours}
                data-testid="switch-working-hours"
              />
            </div>

            {workingHours && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start-time">Start Time</Label>
                  <Input
                    id="start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    data-testid="input-start-time"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-time">End Time</Label>
                  <Input
                    id="end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    data-testid="input-end-time"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger data-testid="select-timezone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                  <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                  <SelectItem value="Europe/London">GMT (London)</SelectItem>
                  <SelectItem value="Europe/Berlin">CET (Berlin)</SelectItem>
                  <SelectItem value="Asia/Tokyo">JST (Tokyo)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6" data-testid="card-notifications">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Notifications</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Email Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Receive email alerts for important events
                </div>
              </div>
              <Switch
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
                data-testid="switch-email-notifications"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Sound Notifications</Label>
                <div className="text-sm text-muted-foreground">
                  Play sounds for new messages
                </div>
              </div>
              <Switch
                checked={soundNotifications}
                onCheckedChange={setSoundNotifications}
                data-testid="switch-sound-notifications"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">New Message Alerts</Label>
                <div className="text-sm text-muted-foreground">
                  Get notified when new messages arrive
                </div>
              </div>
              <Switch
                checked={newMessageAlerts}
                onCheckedChange={setNewMessageAlerts}
                data-testid="switch-message-alerts"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Error Alerts</Label>
                <div className="text-sm text-muted-foreground">
                  Get notified about system errors
                </div>
              </div>
              <Switch
                checked={errorAlerts}
                onCheckedChange={setErrorAlerts}
                data-testid="switch-error-alerts"
              />
            </div>
          </div>
        </Card>

        {/* API Configuration */}
        <Card className="p-6" data-testid="card-api-config">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5" />
            <h2 className="text-lg font-semibold">API Configuration</h2>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="api-rate-limit">Rate Limit (requests/minute)</Label>
              <Input
                id="api-rate-limit"
                type="number"
                value={apiRateLimit}
                onChange={(e) => setApiRateLimit(e.target.value)}
                placeholder="100"
                data-testid="input-rate-limit"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Allow CORS</Label>
                <div className="text-sm text-muted-foreground">
                  Enable cross-origin requests
                </div>
              </div>
              <Switch
                checked={allowCors}
                onCheckedChange={setAllowCors}
                data-testid="switch-cors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="log-level">Log Level</Label>
              <Select value={logLevel} onValueChange={setLogLevel}>
                <SelectTrigger data-testid="select-log-level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DEBUG">Debug</SelectItem>
                  <SelectItem value="INFO">Info</SelectItem>
                  <SelectItem value="WARN">Warning</SelectItem>
                  <SelectItem value="ERROR">Error</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <Input
                id="session-timeout"
                type="number"
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                placeholder="30"
                data-testid="input-session-timeout"
              />
            </div>
          </div>
        </Card>

        {/* WhatsApp Connection */}
        <Card className="p-6" data-testid="card-whatsapp-connection">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-5 h-5" />
            <h2 className="text-lg font-semibold">WhatsApp Connection</h2>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-base">Session Management</Label>
              <p className="text-sm text-muted-foreground">
                Manage your WhatsApp session and authentication
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" data-testid="button-clear-session">
                Clear Session
              </Button>
              <Button variant="outline" className="flex-1" data-testid="button-reconnect">
                Reconnect
              </Button>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label className="text-base">Advanced Settings</Label>
              <p className="text-sm text-muted-foreground">
                Configure advanced WhatsApp client options
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="client-name">Client Name</Label>
              <Input
                id="client-name"
                value="WhatsApp Bot"
                placeholder="Enter client name..."
                data-testid="input-client-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-agent">User Agent</Label>
              <Input
                id="user-agent"
                value="Mozilla/5.0 (WhatsApp Bot)"
                placeholder="Enter user agent..."
                data-testid="input-user-agent"
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}