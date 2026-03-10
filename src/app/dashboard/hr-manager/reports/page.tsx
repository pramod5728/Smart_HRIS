"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, TrendingUp, Users, Calendar, Award, FileText } from "lucide-react";

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("month");

  const reportStats = [
    { title: "Total Employees", value: "248", change: "+12%", icon: Users, color: "text-blue-600" },
    { title: "Attendance Rate", value: "94.5%", change: "+2.3%", icon: Calendar, color: "text-green-600" },
    { title: "Leave Requests", value: "32", change: "-8%", icon: FileText, color: "text-orange-600" },
    { title: "Performance Score", value: "8.2/10", change: "+0.5", icon: Award, color: "text-purple-600" },
  ];

  const handleExport = (type: string) => {
    console.log(`Exporting ${type} report...`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive HR insights and metrics</p>
        </div>
        <div className="flex gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last Week</SelectItem>
              <SelectItem value="month">Last Month</SelectItem>
              <SelectItem value="quarter">Last Quarter</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                {stat.change} from last period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="employees" className="space-y-4">
        <TabsList>
          <TabsTrigger value="employees">Employee Reports</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="leave">Leave Management</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="employees" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Employee Demographics</CardTitle>
              <CardDescription>Breakdown by department, position, and tenure</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">By Department</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between"><span>Engineering</span><span className="font-semibold">85</span></div>
                      <div className="flex justify-between"><span>Sales</span><span className="font-semibold">62</span></div>
                      <div className="flex justify-between"><span>Marketing</span><span className="font-semibold">48</span></div>
                      <div className="flex justify-between"><span>HR</span><span className="font-semibold">32</span></div>
                      <div className="flex justify-between"><span>Finance</span><span className="font-semibold">21</span></div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">By Employment Type</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between"><span>Full-time</span><span className="font-semibold">198</span></div>
                      <div className="flex justify-between"><span>Part-time</span><span className="font-semibold">35</span></div>
                      <div className="flex justify-between"><span>Contract</span><span className="font-semibold">15</span></div>
                    </div>
                  </div>
                </div>
                <Button onClick={() => handleExport("employees")} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Export Employee Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Summary</CardTitle>
              <CardDescription>Monthly attendance patterns and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="border rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Present</p>
                    <p className="text-2xl font-bold text-green-600">94.5%</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Late</p>
                    <p className="text-2xl font-bold text-orange-600">3.2%</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">Absent</p>
                    <p className="text-2xl font-bold text-red-600">2.3%</p>
                  </div>
                </div>
                <Button onClick={() => handleExport("attendance")} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Export Attendance Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leave" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Leave Analytics</CardTitle>
              <CardDescription>Leave patterns and utilization rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 border rounded">
                    <span>Annual Leave</span>
                    <span className="font-semibold">145 days used</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <span>Sick Leave</span>
                    <span className="font-semibold">78 days used</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <span>Emergency Leave</span>
                    <span className="font-semibold">32 days used</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <span>Maternity/Paternity</span>
                    <span className="font-semibold">15 days used</span>
                  </div>
                </div>
                <Button onClick={() => handleExport("leave")} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Export Leave Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Employee performance overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">Average Scores</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between"><span>Excellent (9-10)</span><span className="font-semibold">32%</span></div>
                      <div className="flex justify-between"><span>Good (7-8)</span><span className="font-semibold">45%</span></div>
                      <div className="flex justify-between"><span>Average (5-6)</span><span className="font-semibold">18%</span></div>
                      <div className="flex justify-between"><span>Below Average (&lt;5)</span><span className="font-semibold">5%</span></div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">Goals Achievement</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between"><span>Completed</span><span className="font-semibold">78%</span></div>
                      <div className="flex justify-between"><span>In Progress</span><span className="font-semibold">15%</span></div>
                      <div className="flex justify-between"><span>Pending</span><span className="font-semibold">7%</span></div>
                    </div>
                  </div>
                </div>
                <Button onClick={() => handleExport("performance")} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Export Performance Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
