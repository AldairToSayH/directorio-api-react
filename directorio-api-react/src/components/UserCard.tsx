import { Button, Card, CardContent, Stack, Typography } from "@mui/material";
import type { User } from "../types/User";

type UserCardProps = {
    user: User;
    onSelect: (user: User) => void;
    };

    export function UserCard({ user, onSelect }: UserCardProps) {
        return (
          <Card variant="outlined">
            <CardContent>
              <Stack spacing={1}>
                <Typography variant="h6">{user.name}</Typography>
                <Typography color="text.secondary">{user.email}</Typography>
                <Typography>{user.phone}</Typography>
                <Button
            variant="contained"
            onClick={() => onSelect(user)}
          >
            Seleccionar
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}