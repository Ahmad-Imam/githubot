import { UserButton } from "@clerk/nextjs";
import React from "react";
import { SidebarProvider } from "~/components/ui/sidebar";
import AppSidebar from "./AppSidebar";

type LayoutProps = {
  children: React.ReactNode;
};

export default function SideBarLayout({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="m-2 w-full">
        <div className="border-sidebar-border bg-sidebar mb-4 flex w-full justify-between gap-2 rounded-md border p-2 px-4 shadow">
          {/* <SearchBar /> */}
          <div>asd</div>
          <UserButton />
        </div>
        <div className="h-4"></div>
        <div className="border-sidebar-border h-[calc(100vh-6rem)] overflow-y-scroll rounded-md border bg-gray-300 p-4 shadow">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
