import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Heart, Droplet, Weight, FileText, TrendingUp } from "lucide-react";

const vitalsData = [
  { icon: Heart, label: "Blood Pressure", value: "120/80", unit: "mmHg", trend: "normal", color: "text-success" },
  { icon: Droplet, label: "Blood Sugar", value: "95", unit: "mg/dL", trend: "normal", color: "text-info" },
  { icon: Weight, label: "Weight", value: "68", unit: "kg", trend: "down", color: "text-primary" },
  { icon: Activity, label: "Heart Rate", value: "72", unit: "bpm", trend: "normal", color: "text-accent" },
];

const recentReports = [
  { id: 1, title: "Blood Test Report", type: "Lab Report", date: "2025-01-15", status: "reviewed" },
  { id: 2, title: "X-Ray Chest", type: "Imaging", date: "2025-01-10", status: "pending" },
  { id: 3, title: "Annual Checkup", type: "General", date: "2024-12-20", status: "reviewed" },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your health overview.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {vitalsData.map((vital, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{vital.label}</CardTitle>
                <vital.icon className={`w-5 h-5 ${vital.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {vital.value} <span className="text-sm font-normal text-muted-foreground">{vital.unit}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {vital.trend === "normal" ? "Within normal range" : "Trending " + vital.trend}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Recent Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div>
                    <h3 className="font-medium">{report.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {report.type} • {report.date}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      report.status === "reviewed"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
