import { Link } from "react-router-dom";

interface UserCardProps {
  id: number;
  name: string;
  email: string;
  companyName: string;
  onDelete: (id: number) => void;
}

export function UserList(props: UserCardProps) {
  return (
    <li
      key={props.id}
      className="p-3  cursor-pointer hover:bg-gray-100  max-w-sm  shadow-md rounded "
    >
      <Link to={`/users/${props.id}`}>
        <h2 className="text-xl font-bold text-gray-900 mb-1">{props.name}</h2>
        <p className="text-gray-600  mb-1">{props.email}</p>
        <p className="text-gray-600  ">{props.companyName}</p>
      </Link>
    </li>
  );
}
