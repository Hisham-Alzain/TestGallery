import { CircularProgress, TextField } from "@mui/material";
import { forwardRef } from "react";

export const CustomTextField = forwardRef(({ isLoading, ...props }, ref) => {
    return (
        <TextField
            inputRef={ref}
            InputProps={{ startAdornment: isLoading ? <CircularProgress size={20} /> : undefined }}
            disabled={isLoading}
            {...props}
        />
    );
});
