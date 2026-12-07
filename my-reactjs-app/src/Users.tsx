import UserCard from "./UserCard";

interface User {
  name: string;
  isLoggedIn: boolean;
}

const users: User[] = [
  { name: "Ishtiak Ahmad", isLoggedIn: true },
  { name: "Sakib Khan", isLoggedIn: false },
  { name: "Kamal Hasan", isLoggedIn: true },
  { name: "Omar Sunny", isLoggedIn: true },
  { name: "Rakib Molla", isLoggedIn: false },
];

export default function Users() {
  return (
    <div>
      {
        users.map(user=> <UserCard name={user.name}></UserCard>)
      }
    </div>
  );
}
