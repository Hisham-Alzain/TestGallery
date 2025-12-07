import { CircularProgress, TextField, TextFieldProps } from "@mui/material";
import { forwardRef } from "react";

export type CustomTextFieldProps = TextFieldProps & {
    isLoading?: boolean;
};

export const CustomTextField = forwardRef<any, CustomTextFieldProps>(({ isLoading, ...props }, ref) => {
    return (
        <TextField
            inputRef={ref}
            InputProps={{ startAdornment: isLoading ? <CircularProgress size={20} /> : undefined }}
            disabled={isLoading}
            {...props}
        />
    );
});
