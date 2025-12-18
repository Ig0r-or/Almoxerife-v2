import { Outlet } from 'react-router-dom'
import type { ReactNode } from "react";
import Header from './Header'
import Sidebar from './Sidebar'

type Props = {
  children: ReactNode;
};

export default function AppLayout({ children }: Props) {
  return (
    <div className="flex h-full">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
          {children}
        </main>
      </div>
    </div>
  )
}


