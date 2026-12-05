"use client";

import * as React from "react";
import {
    LayoutDashboard,
    Upload,
    Bot,
    Settings,
    ShieldCheck,
    ChevronLeft,
    ChevronRight,
    Leaf,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarTrigger,
    useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        url: "/",
        isActive: true,
    },
    {
        title: "Upload",
        icon: Upload,
        url: "/upload",
    },
    {
        title: "AI Hub",
        icon: Bot,
        url: "/ai-hub",
    },
    {
        title: "Admin",
        icon: ShieldCheck,
        url: "/admin",
    },
];

export function DashboardSidebar() {
    const { state, toggleSidebar } = useSidebar();

    return (
        <Sidebar variant="sidebar" collapsible="icon" className="border-r border-white/5 bg-sidebar">
            <SidebarHeader className="h-16 flex items-center px-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg blue-gradient flex items-center justify-center cyan-glow">
                        <Leaf className="w-5 h-5 text-white" />
                    </div>
                    {state !== "collapsed" && (
                        <span className="font-bold text-xl tracking-tight text-white">Orbiora</span>
                    )}
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu className="px-2 mt-4">
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={item.isActive}
                                tooltip={item.title}
                                className={`flex items-center gap-3 h-12 px-3 rounded-xl transition-all duration-200 ${item.isActive
                                        ? "bg-white/10 text-white"
                                        : "text-muted-foreground hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <a href={item.url}>
                                    <item.icon className={`w-5 h-5 ${item.isActive ? "text-primary" : ""}`} />
                                    <span>{item.title}</span>
                                </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="p-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton className="text-muted-foreground hover:text-white">
                            <Settings className="w-5 h-5" />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
