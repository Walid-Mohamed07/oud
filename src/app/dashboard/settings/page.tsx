import { Suspense } from "react";
import { getSettings } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  Store,
  CreditCard,
  DollarSign,
  Bell,
  Globe,
  Mail,
  MessageSquare,
} from "lucide-react";

async function SettingsContent() {
  const settings = await getSettings();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your store settings and configurations
          </p>
        </div>
      </div>

      <Tabs defaultValue="store" className="space-y-6">
        <TabsList>
          <TabsTrigger value="store" className="gap-2">
            <Store className="h-4 w-4" />
            Store
          </TabsTrigger>
          <TabsTrigger value="payments" className="gap-2">
            <CreditCard className="h-4 w-4" />
            Payments
          </TabsTrigger>
          <TabsTrigger value="currencies" className="gap-2">
            <DollarSign className="h-4 w-4" />
            Currencies
          </TabsTrigger>
          <TabsTrigger value="integrations" className="gap-2">
            <Globe className="h-4 w-4" />
            Integrations
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        {/* Store Settings Tab */}
        <TabsContent value="store" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
              <CardDescription>
                Update your store details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input id="storeName" defaultValue={settings.store.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue={settings.store.email}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue={settings.store.phone} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue={settings.store.timezone}>
                    <SelectTrigger id="timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Riyadh">
                        Asia/Riyadh (GMT+3)
                      </SelectItem>
                      <SelectItem value="Asia/Dubai">
                        Asia/Dubai (GMT+4)
                      </SelectItem>
                      <SelectItem value="Europe/London">
                        Europe/London (GMT+0)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" defaultValue={settings.store.address} />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    defaultValue={settings.store.taxRate}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="baseCurrency">Base Currency</Label>
                  <Select defaultValue={settings.store.currency}>
                    <SelectTrigger id="baseCurrency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SAR">SAR - Saudi Riyal</SelectItem>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Gateways Tab */}
        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Gateways</CardTitle>
              <CardDescription>
                Manage payment methods and gateway configurations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {settings.paymentGateways.map((gateway) => (
                  <div
                    key={gateway.id}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{gateway.name}</h4>
                        <StatusBadge status={gateway.status} />
                        {gateway.testMode && (
                          <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                            Test Mode
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Fee: {gateway.fee} • Supports:{" "}
                        {gateway.supportedCurrencies.join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={gateway.status === "active"} />
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent">
                  Add Payment Gateway
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Currencies Tab */}
        <TabsContent value="currencies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Multi-Currency Settings</CardTitle>
              <CardDescription>
                Configure supported currencies and exchange rates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {settings.currencies.map((currency) => (
                  <div
                    key={currency.code}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">
                          {currency.symbol} {currency.code}
                        </h4>
                        <StatusBadge status={currency.status} />
                        {currency.isBase && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                            Base Currency
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {currency.name} • Exchange Rate: {currency.exchangeRate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {!currency.isBase && (
                        <>
                          <Switch checked={currency.status === "active"} />
                          <Button variant="outline" size="sm">
                            Edit Rate
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent">
                  Add Currency
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Email Integration
                </div>
              </CardTitle>
              <CardDescription>
                Configure email service provider settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {settings.integrations.email.provider}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {settings.integrations.email.fromName} &lt;
                    {settings.integrations.email.fromEmail}&gt;
                  </p>
                </div>
                <StatusBadge status={settings.integrations.email.status} />
              </div>
              <Button variant="outline">Configure Email Settings</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  WhatsApp Business
                </div>
              </CardTitle>
              <CardDescription>
                Manage WhatsApp automation and notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    Business Number:{" "}
                    {settings.integrations.whatsapp.businessNumber}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    API Status:{" "}
                    {settings.integrations.whatsapp.apiConnected
                      ? "Connected"
                      : "Disconnected"}
                  </p>
                </div>
                <StatusBadge status={settings.integrations.whatsapp.status} />
              </div>
              <Button variant="outline">Configure WhatsApp API</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Media Integration</CardTitle>
              <CardDescription>
                Connect your social media accounts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook Page</Label>
                <Input
                  id="facebook"
                  defaultValue={settings.integrations.socialMedia.facebook}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram Profile</Label>
                <Input
                  id="instagram"
                  defaultValue={settings.integrations.socialMedia.instagram}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter Profile</Label>
                <Input
                  id="twitter"
                  defaultValue={settings.integrations.socialMedia.twitter}
                />
              </div>
              <Button>Save Social Links</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Automated Notifications</CardTitle>
              <CardDescription>
                Configure email and WhatsApp notifications for different events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(settings.notifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div>
                      <h4 className="font-medium capitalize">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Send notifications for this event
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <Switch checked={value.email} />
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                        <Switch checked={value.whatsapp} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div>Loading settings...</div>}>
      <SettingsContent />
    </Suspense>
  );
}
