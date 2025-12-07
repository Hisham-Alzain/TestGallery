import { useTheme } from "@mui/material";

export const FormErrorMessage = ({ error }: { error: any }) => {
    const theme = useTheme();

    if (!error?.message) return null;
    return <p style={{ color: theme.palette.error.main, marginBottom: "10px" }}>{error.message}</p>;
};
