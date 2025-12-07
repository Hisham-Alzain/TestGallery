import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import { Button, Link, Typography } from "@mui/material";

const LeftSidebar = ({ isOpen, onClose }) => {
  const [open, setOpen] = useState(isOpen);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  const handleClose = () => {
    setOpen(false);
    onClose();
  };

  const handleItemClick = (itemName) => {
    setActiveItem(itemName);
  };

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        right: open ? 0 : "-300px",
        bottom: 0,
        width: "250px",
        backgroundColor: "#fff",
        boxShadow: "2px 0px 5px rgba(0, 0, 0, 0.2)",
        transition: "left 0.3s ease-in-out",
        zIndex: 10
      }}
    >
      <Box p={2}>
        <button onClick={handleClose}>Close</button>
        <div>
            <Link href="/upload-filters">
          <p
            style={{ cursor: "pointer", color: activeItem === "upload-filter" ? "blue" : "black"}}
            onClick={() => handleItemClick("upload-filter")}
          >
            اضافة فلتر
          </p>
          </Link>
          <Link href="/upload-files">

          <p
            style={{ cursor: "pointer", color: activeItem === "upload-file" ? "blue" : "black"}}
            onClick={() => handleItemClick("upload-file")}
          >
اضافة ملف          </p>
</Link>
<Link href="/delete">

          <p
            style={{ cursor: "pointer", color: activeItem === "delete-file" ? "blue" : "black"}}
            onClick={() => handleItemClick("delete-file")}
          >
   حذف ملف
          </p>
          </Link>

          <Button
                variant='outlined'
                color='secondary'
                sx={{ mt: "auto", mx: 4, mb: 6 , width:"full" }}
                onClick={() => {
                    router.push("/login");
                    setUser(undefined);
                }}
            >
                تسجيل الخروج
            </Button>
        </div>
      </Box>
    </Box>
  );
};

export default LeftSidebar;