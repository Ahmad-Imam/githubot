"use client";
import { url } from "inspector";
import { Bot, CpuIcon, CreditCard, LayoutDashboard, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "~/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

export default function AppSidebar() {
  const pathname = usePathname();

  const items = [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Q&A", url: "/qa", icon: Bot },
    { title: "Settings", url: "/settings", icon: CpuIcon },
    { title: "Billing", url: "/billing", icon: CreditCard },
  ];

  const projects = [
    { title: "Project A", url: "/projects/a", icon: LayoutDashboard },
    { title: "Project A", url: "/projects/a", icon: LayoutDashboard },
    { title: "Project A", url: "/projects/a", icon: LayoutDashboard },
    { title: "Project A", url: "/projects/a", icon: LayoutDashboard },
  ];

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader>Logo</SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    className={`${
                      pathname === item.url
                        ? "bg-primary hover:bg-primary text-secondary hover:text-secondary"
                        : ""
                    }`}
                  >
                    <Link
                      href={item.url}
                      className={`flex w-full items-center px-2 py-1`}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {projects.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    className={`${
                      pathname === item.url
                        ? "bg-primary hover:bg-primary text-secondary hover:text-secondary"
                        : ""
                    }`}
                  >
                    <Link
                      href={item.url}
                      className={`flex w-full items-center px-2 py-1`}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              <SidebarMenuItem>
                <Link href="/create" className="w-full">
                  <Button variant="outline" className="my-4">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Project
                  </Button>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
