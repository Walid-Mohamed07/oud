"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function ReportActions() {
  return (
    <Button
      variant="outline"
      className="gap-2 bg-transparent"
      onClick={() => {
        // toast({
        //   title: "Report Exported",
        //   description: "Analytics report has been downloaded.",
        // });
      }}
    >
      <Download className="h-4 w-4" />
      Export Report
    </Button>
  );
}
