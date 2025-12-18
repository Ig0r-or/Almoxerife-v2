export default function Header() {
  return (
    <header className="h-16 bg-slate-900 border-b flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-slate-100">
        Bem-Vindo(a)
      </h1>

      <div className="text-sm text-slate-400">
        Usuário Logado
      </div>
    </header>
  );
}
