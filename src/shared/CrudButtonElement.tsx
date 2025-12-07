import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Color } from "@/@core/theme/theme";
import CustomButton from "./CustomButton";
import AddIcon from "@mui/icons-material/Add";
import { Box } from "@mui/material";

type Button = {
    id: number;
    text: string;
    icon: JSX.Element;
    color: Color["color"];
};

const buttonData: Button[] = [
    { id: 1, text: "اضافة قلتر", icon: <AddIcon />, color: "primary" },
    { id: 3, text: "تعديل فلتر", icon: <DeleteIcon />, color: "warning" },
    { id: 4, text: "اضافة صورة", icon: <AddIcon />, color: "primary" },
    { id: 5, text: "حذف صورة", icon: <DeleteIcon />, color: "error" },
    { id: 6, text: "اضافة فيديو", icon: <AddIcon />, color: "primary" },
    { id: 6, text: "حذف فيديو", icon: <AddIcon />, color: "error" }
];

const CrudButtonElements: React.FC = () => {
    return (
        <>
            <Box
                sx={{
                    display: "grid",
                    overflowX: "scroll",
                    gridAutoFlow: "column",
                    gridAutoColumns: "18%",
                    padding: "8px",
                    marginRight: "8px",
                    marginBottom: "2rem",
                    gap: "1rem",
                    "@media (max-width: 1200px)": {

                        gridAutoColumns: "40%",

                    }
                }}
            >
                {buttonData.map((button) => (
                    <CustomButton
                        key={button.id}
                        color={button.color}
                        variant='contained'
                        text={button.text}
                        sx={{
                            width: "auto",
                            color: "black",
                            fontSize: 4,
                            bgcolor: "#E5E4E2",
                            gap: "1px",
                            height: "5.5vh"
                        }}
                        endIcon={button.icon}
                    />
                ))}
            </Box>
        </>
    );
};

export default CrudButtonElements;
