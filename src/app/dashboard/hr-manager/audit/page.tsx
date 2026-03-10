"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Download, Shield, AlertCircle, CheckCircle, Info } from "lucide-react";

type AuditLog = {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  status: "success" | "warning" | "error" | "info";
};

export default function AuditPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModule, setFilterModule] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const auditLogs: AuditLog[] = [
    {
      id: "1",
      timestamp: "2024-01-15 14:32:15",
      user: "john.doe@company.com",
      action: "Updated Employee Record",
      module: "Employee Management",
      details: "Modified salary information for EMP-2024-001",
      ipAddress: "192.168.1.100",
      status: "success",
    },
    {
      id: "2",
      timestamp: "2024-01-15 14:15:42",
      user: "jane.smith@company.com",
      action: "Approved Leave Request",
      module: "Leave Management",
      details: "Approved annual leave for 5 days (Feb 1-5, 2024)",
      ipAddress: "192.168.1.101",
      status: "success",
    },
    {
      id: "3",
      timestamp: "2024-01-15 13:45:23",
      user: "admin@company.com",
      action: "Failed Login Attempt",
      module: "Authentication",
      details: "Multiple failed login attempts detected",
      ipAddress: "203.45.67.89",
      status: "error",
    },
    {
      id: "4",
      timestamp: "2024-01-15 13:30:10",
      user: "hr.manager@company.com",
      action: "Generated Report",
      module: "Reports",
      details: "Exported attendance report for December 2023",
      ipAddress: "192.168.1.102",
      status: "success",
    },
    {
      id: "5",
      timestamp: "2024-01-15 12:20:55",
      user: "system@company.com",
      action: "Automated Backup",
      module: "System",
      details: "Daily database backup completed",
      ipAddress: "localhost",
      status: "info",
    },
    {
      id: "6",
      timestamp: "2024-01-15 11:45:33",
      user: "john.doe@company.com",
      action: "Updated Policy Settings",
      module: "Settings",
      details: "Modified leave policy - Annual leave increased to 20 days",
      ipAddress: "192.168.1.100",
      status: "warning",
    },
    {
      id: "7",
      timestamp: "2024-01-15 10:30:18",
      user: "jane.smith@company.com",
      action: "Deleted Record",
      module: "Employee Management",
      details: "Removed terminated employee EMP-2023-456",
      ipAddress: "192.168.1.101",
      status: "warning",
    },
    {
      id: "8",
      timestamp: "2024-01-15 09:15:07",
      user: "payroll@company.com",
      action: "Processed Payroll",
      module: "Payroll",
      details: "January 2024 payroll processed for 248 employees",
      ipAddress: "192.168.1.103",
      status: "success",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "warning":
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Info className="h-4 w-4 text-blue-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      success: "default",
      warning: "secondary",
      error: "destructive",
      info: "outline",
    };
    return <Badge variant={variants[status] || "default"}>{status.toUpperCase()}</Badge>;
  };

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch = log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModule = filterModule === "all" || log.module === filterModule;
    const matchesStatus = filterStatus === "all" || log.status === filterStatus;
    return matchesSearch && matchesModule && matchesStatus;
  });

  const handleExport = () => {
    console.log("Exporting audit logs...");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Audit Trail</h1>
          <p className="text-muted-foreground">System activity logs and security monitoring</p>
        </div>
        <Button onClick={handleExport} variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Logs
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{auditLogs.length}</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Successful</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {auditLogs.filter((l) => l.status === "success").length}
            </div>
            <p className="text-xs text-muted-foreground">Actions completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {auditLogs.filter((l) => l.status === "warning").length}
            </div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {auditLogs.filter((l) => l.status === "error").length}
            </div>
            <p className="text-xs text-muted-foreground">Failed actions</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Activity Logs
          </CardTitle>
          <CardDescription>Detailed system activity and user actions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={filterModule} onValueChange={setFilterModule}>
              <SelectTrigger className="w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Module" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modules</SelectItem>
                <SelectItem value="Employee Management">Employee Management</SelectItem>
                <SelectItem value="Leave Management">Leave Management</SelectItem>
                <SelectItem value="Authentication">Authentication</SelectItem>
                <SelectItem value="Reports">Reports</SelectItem>
                <SelectItem value="System">System</SelectItem>
                <SelectItem value="Settings">Settings</SelectItem>
                <SelectItem value="Payroll">Payroll</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="border rounded-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-3 text-sm font-medium">Timestamp</th>
                    <th className="text-left p-3 text-sm font-medium">User</th>
                    <th className="text-left p-3 text-sm font-medium">Action</th>
                    <th className="text-left p-3 text-sm font-medium">Module</th>
                    <th className="text-left p-3 text-sm font-medium">Details</th>
                    <th className="text-left p-3 text-sm font-medium">IP Address</th>
                    <th className="text-left p-3 text-sm font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="border-t hover:bg-muted/30 transition-colors">
                      <td className="p-3 text-sm">{log.timestamp}</td>
                      <td className="p-3 text-sm font-medium">{log.user}</td>
                      <td className="p-3 text-sm">{log.action}</td>
                      <td className="p-3 text-sm">
                        <Badge variant="outline">{log.module}</Badge>
                      </td>
                      <td className="p-3 text-sm text-muted-foreground max-w-xs truncate">
                        {log.details}
                      </td>
                      <td className="p-3 text-sm text-muted-foreground">{log.ipAddress}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(log.status)}
                          {getStatusBadge(log.status)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No audit logs found matching your filters.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
