"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Users,
    Flag,
    CheckCircle,
    Search,
    MoreVertical,
    ArrowUpDown,
    Filter
} from "lucide-react";
import { Input } from "@/components/ui/input";

const submissions = [
    { id: "SUB-1234", user: "Arnab", type: "Plastic", weight: "1.5kg", status: "PENDING", date: "2024-03-21" },
    { id: "SUB-1235", user: "Sarah", type: "Metal", weight: "0.8kg", status: "VERIFIED", date: "2024-03-20" },
    { id: "SUB-1236", user: "John", type: "Organic", weight: "5.2kg", status: "FLAGGED", date: "2024-03-20" },
    { id: "SUB-1237", user: "Emma", type: "Paper", weight: "2.1kg", status: "VERIFIED", date: "2024-03-19" },
    { id: "SUB-1238", user: "David", type: "Plastic", weight: "3.4kg", status: "PENDING", date: "2024-03-19" },
];

export default function AdminPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-white">Administration</h1>
                <p className="text-muted-foreground">Manage submissions, users, and system health.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">4,284</div>
                        <p className="text-xs text-accent mt-1">+120 this month</p>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approval</CardTitle>
                        <ArrowUpDown className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">24</div>
                        <p className="text-xs text-muted-foreground mt-1">Needs verification</p>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Flagged Items</CardTitle>
                        <Flag className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">7</div>
                        <p className="text-xs text-red-400 mt-1">Potential fraud detected</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="glass-card border-white/5">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg font-medium text-white">Submissions Log</CardTitle>
                    <div className="flex items-center gap-2">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search logs..." className="pl-10 bg-white/5 border-white/10 h-9 text-xs" />
                        </div>
                        <Button variant="outline" size="icon" className="h-9 w-9 border-white/10">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-white/5 text-muted-foreground">
                                    <th className="h-12 px-4 text-left font-medium">Submission ID</th>
                                    <th className="h-12 px-4 text-left font-medium">User</th>
                                    <th className="h-12 px-4 text-left font-medium">Type</th>
                                    <th className="h-12 px-4 text-left font-medium">Weight</th>
                                    <th className="h-12 px-4 text-left font-medium">Date</th>
                                    <th className="h-12 px-4 text-left font-medium">Status</th>
                                    <th className="h-12 px-4 text-right font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {submissions.map((sub) => (
                                    <tr key={sub.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                        <td className="p-4 font-mono text-xs text-primary">{sub.id}</td>
                                        <td className="p-4 text-white font-medium">{sub.user}</td>
                                        <td className="p-4 text-muted-foreground">{sub.type}</td>
                                        <td className="p-4 text-white">{sub.weight}</td>
                                        <td className="p-4 text-muted-foreground">{sub.date}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${sub.status === "VERIFIED" ? "bg-accent/20 text-accent" :
                                                    sub.status === "FLAGGED" ? "bg-red-500/20 text-red-400" :
                                                        "bg-yellow-500/20 text-yellow-500"
                                                }`}>
                                                {sub.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5">
                                                <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
