import {
  Alert,
  CircularProgress,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { SelectedUser } from "./components/SelectedUser";
import { UserList } from "./components/UserList";
import type { User } from "./types/User";

const USERS_API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(USERS_API_URL);
        if (!response.ok) {
          throw new Error("No se pudo cargar la lista de usuarios.");
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch {
        setErrorMessage("Ocurrió un error al consultar la API.");
      } finally {
        setIsLoading(false);
      }
    }

    loadUsers();
  }, []);

  function handleSelectUser(user: User) {
    setSelectedUser(user);
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          Directorio académico
        </Typography>

        <Typography color="text.secondary">
          Comunicación entre componentes y consumo de API REST.
        </Typography>

        <TextField
          label="Buscar por nombre o correo"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        {isLoading && <CircularProgress />}

        {errorMessage !== "" && (
          <Alert severity="error">{errorMessage}</Alert>
        )}

        {!isLoading && errorMessage === "" && (
          <UserList
            users={filteredUsers}
            onSelectUser={handleSelectUser}
          />
        )}
        <SelectedUser user={selectedUser} />
      </Stack>
    </Container>
  );
}

export default App;
