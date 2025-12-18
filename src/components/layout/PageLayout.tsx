import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
};

export default function PageLayout({ title, children, actions }: Props) {
  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-800">
          {title}
        </h2>

        {actions && (
          <div className="flex gap-2">
            {actions}
          </div>
        )}
      </header>

      <div className="bg-white rounded-lg shadow-sm p-6">
        {children}
      </div>
    </section>
  );
}
