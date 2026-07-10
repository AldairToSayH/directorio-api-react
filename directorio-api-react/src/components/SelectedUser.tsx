import { Alert, Card, CardContent, Stack, Typography } from "@mui/material";
import type { User } from "../types/User";

type SelectedUserProps = {
    user: User | null;
    };

export function SelectedUser({ user }: SelectedUserProps) {
        if (user === null) {
        return (
        <Alert severity="info">
                Todavía no se seleccionó ningún usuario.
        </Alert>
    );
}
        return (
            <Card variant="outlined">
                <CardContent>
                    <Stack spacing={1}>
                        <Typography variant="h6">Usuario seleccionado</Typography>
                        <Typography><strong>Nombre:</strong> {user.name}</Typography>
                        <Typography><strong>Correo:</strong> {user.email}</Typography>
                        <Typography><strong>Empresa:</strong> {user.company.name}</Typography>
                    </Stack>
                </CardContent>
            </Card>
    );
}