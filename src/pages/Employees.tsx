export default function Employees() {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Employees</h2>

      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((id) => (
          <div key={id} className="p-4 bg-gray-50 rounded border">
            Employee {id}
          </div>
        ))}
      </div>
    </div>
  );
}