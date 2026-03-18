import { useUser } from '../../context/UserContext.tsx';

function Navbar() {
  const { user } = useUser();

  return (
    <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="font-semibold text-lg">Employee Portal</h1>

      <div className="text-sm bg-slate-700 px-3 py-1 rounded">
        {user.name} ({user.role})
      </div>
    </div>
  );
}

export default Navbar;
