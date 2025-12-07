import React from "react";
import Button from '@mui/material/Button';
import { SxProps } from "@mui/system";
import { IconButton, Typography } from "@mui/material";
import { FC } from "react";
import { Color } from "@/@core/theme/theme";

interface CustomButtonProps {
  sx?: SxProps;
  text: string;
  endIcon: JSX.Element;
  onClick: () => void;
  onChange: () => void;
  color: Color['color'];
  children?: React.ReactNode;
  variant: "contained" | "text" | "outlined";
}

const CustomButton: FC<CustomButtonProps> = ({ sx,onChange, text, onClick ,endIcon , variant, color, children }) => {
  return (
    <Button sx={sx} variant={variant} color={color} onChange={onChange}  endIcon={endIcon} onClick={onClick}>
      {children}
      <Typography>{text}</Typography>

    </Button>
  );
};

export default CustomButton;
