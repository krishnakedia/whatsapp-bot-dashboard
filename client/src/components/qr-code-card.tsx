import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function QRCodeCard() {
  const { data: status } = useQuery({
    queryKey: ['/api/status'],
    refetchInterval: 3000,
  });

  const { data: qrCodeData } = useQuery({
    queryKey: ['/api/qr-code'],
refetchInterval: (status as any)?.ready ? false : 3000,
  });

const isAuthenticated = (status as any)?.ready;
const qrCodeUrl = (qrCodeData as any)?.qrCode;

  return (
    <Card className="p-6" data-testid="card-qr-code">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">WhatsApp Authentication</h2>
        <div 
          className={cn(
            "status-indicator text-sm font-medium pl-3",
            isAuthenticated ? "status-connected text-whatsapp" : "status-disconnected text-yellow-500"
          )}
          data-testid="status-authentication"
        >
          {isAuthenticated ? "Authenticated" : "Waiting for QR Scan"}
        </div>
      </div>
      
      <div className="text-center">
        <div className="w-48 h-48 mx-auto mb-4 bg-secondary border border-border rounded-lg flex items-center justify-center relative overflow-hidden">
          {qrCodeUrl && !isAuthenticated ? (
            <img 
              src={qrCodeUrl} 
              alt="WhatsApp QR Code" 
              className="w-40 h-40 rounded-lg"
              data-testid="img-qr-code"
            />
          ) : isAuthenticated ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <CheckCircle className="text-whatsapp text-4xl w-12 h-12" data-testid="icon-authenticated" />
            </div>
          ) : (
            <div className="qr-code-placeholder w-40 h-40 rounded-lg opacity-20" data-testid="placeholder-qr-loading" />
          )}
        </div>
        
        <p className="text-sm text-muted-foreground mb-2" data-testid="text-auth-status">
          {isAuthenticated ? "Session authenticated successfully" : "Scan QR code with WhatsApp"}
        </p>
        
        <p className="text-xs text-muted-foreground mb-4" data-testid="text-last-auth">
          {isAuthenticated ? "Last authenticated: 2 hours ago" : "Waiting for authentication"}
        </p>
        
        <Button 
          variant="secondary" 
          size="sm"
          data-testid="button-regenerate-qr"
        >
          <QrCode className="w-4 h-4 mr-2" />
          Re-generate QR Code
        </Button>
      </div>
    </Card>
  );
}
