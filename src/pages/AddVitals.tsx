import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AddVitals() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Vitals recorded successfully!",
      description: "Your health vitals have been saved.",
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Add Manual Vitals</h1>
          <p className="text-muted-foreground">Record your health measurements</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Health Vitals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bp-systolic">Blood Pressure (Systolic)</Label>
                  <Input id="bp-systolic" type="number" placeholder="120" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bp-diastolic">Blood Pressure (Diastolic)</Label>
                  <Input id="bp-diastolic" type="number" placeholder="80" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sugar">Blood Sugar (mg/dL)</Label>
                <Input id="sugar" type="number" placeholder="95" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" step="0.1" placeholder="58.5" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heart-rate">Heart Rate (bpm)</Label>
                <Input id="heart-rate" type="number" placeholder="65" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="temperature">Temperature (°C)</Label>
                <Input id="temperature" type="number" step="0.1" placeholder="30.0" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date & Time</Label>
                <Input id="date" type="datetime-local" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any observations or symptoms..."
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full">
                Save Vitals
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
