import { Box } from "@mui/material";
import type { User } from "../types/User";
import { UserCard } from "./UserCard";

type UserListProps = {
    users: User[];
    onSelectUser: (user: User) => void;
  };

  export function UserList({ users, onSelectUser }: UserListProps) {
    return (
        <Box
        sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 2,
            }}
            >
            {users.map((user) => (
        <UserCard key={user.id} user={user} onSelect={onSelectUser} />
            ))}
        </Box>
    );
}