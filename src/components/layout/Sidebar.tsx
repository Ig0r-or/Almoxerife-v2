import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col">
      <div className="h-16 flex items-center justify-center text-xl font-bold border-b border-slate-700">
        Almoxerife
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavLink className="block px-3 py-2 rounded hover:bg-slate-800" to="/">
          Dashboard
        </NavLink>
        <NavLink className="block px-3 py-2 rounded hover:bg-slate-800" to="/itens">
          Itens
        </NavLink>
        <NavLink className="block px-3 py-2 rounded hover:bg-slate-800" to="/movimentacoes">
          Movimentações
        </NavLink>
        <NavLink className="block px-3 py-2 rounded hover:bg-slate-800" to="/historico">
          Histórico
        </NavLink>
      </nav>
    </aside>
  );
}