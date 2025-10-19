import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Tag, Languages } from "lucide-react";

export default function ViewReport() {
  const [language, setLanguage] = useState<"en" | "ur">("en");

  const aiSummary = {
    en: "This blood test report shows normal ranges for most parameters. Hemoglobin levels are slightly below normal (11.5 g/dL), suggesting mild anemia. White blood cell count is within normal limits. Blood glucose levels are normal at 95 mg/dL. Recommendation: Consider iron supplementation and follow-up in 3 months.",
    ur: "Is blood test report mein zyada tar parameters normal range mein hain. Hemoglobin level thoda kam hai (11.5 g/dL), jo ke halki anemia ki taraf ishara karta hai. White blood cells normal hain. Blood glucose level bhi normal hai 95 mg/dL par. Mashwara: Iron supplements lein aur 3 mahine baad dobara check karwayen.",
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Blood Test Report</h1>
            <p className="text-muted-foreground">Uploaded on January 15, 2025</p>
          </div>
          <Button variant="outline">Download PDF</Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Report Date</span>
              </div>
              <p className="font-semibold">January 15, 2025</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Tag className="w-4 h-4" />
                <span className="text-sm">Type</span>
              </div>
              <p className="font-semibold">Lab Report</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <FileText className="w-4 h-4" />
                <span className="text-sm">Status</span>
              </div>
              <Badge className="bg-success text-success-foreground">Reviewed</Badge>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Document Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center">
              <div>
                <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">PDF Preview would be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2">
              <Languages className="w-5 h-5" />
              AI Summary
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant={language === "en" ? "default" : "outline"}
                size="sm"
                onClick={() => setLanguage("en")}
              >
                English
              </Button>
              <Button
                variant={language === "ur" ? "default" : "outline"}
                size="sm"
                onClick={() => setLanguage("ur")}
              >
                Roman Urdu
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary/50 rounded-lg p-6">
              <p className="leading-relaxed">{aiSummary[language]}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
