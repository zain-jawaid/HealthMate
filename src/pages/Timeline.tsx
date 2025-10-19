import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Activity, Calendar } from "lucide-react";

const timelineItems = [
  {
    id: 1,
    type: "report",
    title: "Blood Test Report",
    date: "2025-01-15",
    time: "10:30 AM",
    description: "Complete blood count and metabolic panel",
    status: "reviewed",
  },
  {
    id: 2,
    type: "vitals",
    title: "Vitals Check",
    date: "2025-01-12",
    time: "08:15 AM",
    description: "BP: 120/80, Sugar: 95 mg/dL, Weight: 68 kg",
    status: "normal",
  },
  {
    id: 3,
    type: "report",
    title: "X-Ray Chest",
    date: "2025-01-10",
    time: "02:45 PM",
    description: "Routine chest X-ray examination",
    status: "pending",
  },
  {
    id: 4,
    type: "vitals",
    title: "Morning Vitals",
    date: "2025-01-08",
    time: "07:00 AM",
    description: "BP: 118/78, Sugar: 92 mg/dL, Heart Rate: 72 bpm",
    status: "normal",
  },
  {
    id: 5,
    type: "report",
    title: "Annual Checkup",
    date: "2024-12-20",
    time: "11:00 AM",
    description: "Comprehensive health examination",
    status: "reviewed",
  },
];

export default function Timeline() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Health Timeline</h1>
          <p className="text-muted-foreground">Your complete health history in chronological order</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

          <div className="space-y-6">
            {timelineItems.map((item, index) => (
              <div key={item.id} className="relative pl-20">
                {/* Timeline dot */}
                <div
                  className={`absolute left-6 w-5 h-5 rounded-full border-4 border-background ${
                    item.type === "report" ? "bg-primary" : "bg-accent"
                  }`}
                ></div>

                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {item.type === "report" ? (
                          <FileText className="w-5 h-5 text-primary" />
                        ) : (
                          <Activity className="w-5 h-5 text-accent" />
                        )}
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <Calendar className="w-3 h-3" />
                            <span>
                              {item.date} at {item.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge
                        className={
                          item.status === "reviewed"
                            ? "bg-success/10 text-success"
                            : item.status === "normal"
                            ? "bg-info/10 text-info"
                            : "bg-warning/10 text-warning"
                        }
                      >
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground ml-8">{item.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
