import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import Image from "next/image";
import { IconButton, Button, Modal } from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import Skeleton from "@mui/material/Skeleton";
import { useMediaQuery } from "@mui/material";
import { useFetchAllFiles } from "../hooks/useFetchAllFiles";
import { shallow } from "zustand/shallow";
import { CloseCircleOutline } from "mdi-material-ui";
import CustomButton from "@/shared/CustomButton";
import { useMutation } from "@tanstack/react-query";

const FilesPageCrud = () => {
    const [selectedMedia, setSelectedMedia] = useState(null);
    const { data: all_files, isLoading } = useFetchAllFiles();
    const [images, setImages] = useState([]);
    const [currentVideo, setCurrentVideo] = useState<HTMLVideoElement | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState(-1);

    const postMedia = async () => {
        // Logic for posting media
    };



    // Function to handle hover event
    const handleHover = (index) => {
        setHoveredIndex(index);
    };

    const handleMediaClick = (media) => {
        setSelectedMedia(media);
    };

    const handleCloseModal = () => {
        setSelectedMedia(null);
    };

    useEffect(() => {
        if (all_files && all_files.data && all_files.data.data) {
            const mediaFiles = all_files.data.data.map((file) => file.path);
            setImages(mediaFiles as never[]);
        }
    }, [all_files, isLoading]);

    return (
        <Box sx={{ padding: "8px" }}>
            <ImageList variant="masonry" cols={2} gap={6}>
                {isLoading
                    ? Array.from(new Array(10)).map((_, index) => (
                          <ImageListItem key={index}>
                              <Skeleton variant="rounded" width={460} height={300} />
                          </ImageListItem>
                      ))
                    : images.map((item: string, index: number) => (
                          <ImageListItem key={index}>
                              {item.endsWith(".mp4") ? (
                                  <video
                                      controls
                                      muted
                                      className="transform rounded-lg brightness-90 transition will-change-auto group-hover:brightness-110"
                                      style={{
                                          transform: "translate3d(0, 0, 0)",
                                          width: "100%",
                                          maxWidth: "720px",
                                          height: "auto",
                                          borderRadius: "0.5rem"
                                      }}
                                      onClick={() => handleMediaClick(item)}
                                  >
                                      <source src={`http://127.0.0.1:8000/${item}`} type="video/mp4" />
                                  </video>
                              ) : (
                                <Image
                                alt='Image'
                                src={`http://127.0.0.1:8000/${item}`}
                                quality={75} // Set the quality of the image (0 - 100)
                                priority={true} // Set the image loading priority to "true"
                                width={400}
                                height={400}
                                style={{
                                    transform: "translate3d(0, 0, 0)",
                                    borderRadius: "0.5rem",
                                    filter: hoveredIndex === index ? "brightness(110%)" : "none",
                                    width: "100%", height: "100%", objectFit: "cover"
                                }}
                                placeholder='blur' // Use a blurred image as a placeholder
                                blurDataURL={`http://127.0.0.1:8000/${item}?w=10`} // Set the blurred image URL
                                onMouseEnter={() => handleHover(index)}
                            />
                              )}
                          </ImageListItem>
                      ))}
            </ImageList>

            <Modal open={selectedMedia !== null} onClose={handleCloseModal}>
                <Box sx={{ width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <IconButton
                        onClick={handleCloseModal}
                        sx={{ position: "absolute", top: "10px", right: "10px", color: "white", zIndex: 9999 }}
                        aria-label="Close"
                    >
                        <CloseCircleOutline />
                    </IconButton>
                    {selectedMedia && selectedMedia.endsWith(".mp4") ? (
                        <video controls autoPlay className="max-w-full max-h-full" style={{ borderRadius: "0.5rem" }}>
                            <source src={`http://127.0.0.1:8000/${selectedMedia}`} type="video/mp4" />
                        </video>
                    ) : (
                        <img src={`http://127.0.0.1:8000/${selectedMedia}`} style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: "0.5rem" }} />
                    )}
                </Box>
            </Modal>
        </Box>
    );
};

export default FilesPageCrud;

