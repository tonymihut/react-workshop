import { useUser } from '../../context/UserContext.tsx';

function UserCard() {
  const { user } = useUser();

  return (
    <div className="border rounded p-4 bg-gray-50">
      <h2 className="font-bold text-lg">{user.name}</h2>
      <p className="text-gray-500 text-sm">{user.role}</p>
    </div>
  );
}

export default UserCard;