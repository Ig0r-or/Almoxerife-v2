import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

export default function Card({ children }: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {children}
    </div>
  );
}
