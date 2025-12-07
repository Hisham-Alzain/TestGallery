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
import { useParentIDStore } from "./store/useParentIDStore";
import { useMediByFilter } from "../hooks/useMediByFilter";
import { shallow } from "zustand/shallow";
import { CloseCircleOutline, Download, ImageAlbum, Video } from "mdi-material-ui";
import { useGradeStore } from "./store/useGradeStore";
import { useMediaDataStore } from "./store/useMediaDataStore";
import { useSelectedMediaStore } from "./store/useSelectedMediaStore";

import axios from "axios";
import { useSearchStore } from "./store/useSearchValue";
import { useSearchFilter } from "../hooks/useSearchFilter";

const SearchImages = () => {
    const [selectedMedia, setSelectedMedia] = useState(null);
    // const { data: filters_search, isLoading } = useFetchAllFiles();

    const [images, setImages] = useState([]);
    const [currentVideo, setCurrentVideo] = useState<HTMLVideoElement | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState(-1);
    const [filteredImages, setFilteredImages] = useState([]);
    const [isSearchClicked, setIsSearchClicked] = useState(false);
    const [selectedFileType, setSelectedFileType] = useState("all");
    const [checkedItems, setCheckedItems] = useState({});
    // const [media_ids, setSelectedMediaForDownload] = useState([]);
    const  setSelectedMediaIds = useSelectedMediaStore((state) => state.setSelectedMediaIds);

    const  selectedMediaIds = useSelectedMediaStore((state) => state.selectedMediaIds);
    const searchValue = useSearchStore((state) => state.searchValue);

  const { data: filters_search, isLoading } = useSearchFilter(searchValue);

    const [loading, setLoading] = useState(false);
    // const media_ids = [30]
    const downloadFile = async () => {
        setLoading(true);

        try {
          // إرسال طلب POST لاسترجاع ملف الميديا بصيغة ZIP
          const response = await axios.post('http://127.0.0.1:8000/api/media/download_selected', {
            media_ids: selectedMediaIds

                  }, {
            responseType: 'arraybuffer' // نوع الاستجابة المتوقع (ملف مضغوط)
          });

          // تحويل البيانات إلى Blob لملف ZIP
          const blob = new Blob([response.data], { type: 'application/zip' });

          // إنشاء رابط لتحميل الملف
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', 'data.zip'); // اسم الملف الذي سيتم تنزيله
          document.body.appendChild(link);
          link.click();
          link.remove();
        } catch (error) {
          console.error('Error downloading file:', error);
        }
        finally {
            setLoading(false);
          }
      };

    useEffect(() => {
        if (isSearchClicked) {
            setFilteredImages(filters_search || []);
        } else {
            setFilteredImages([]);
        }
    }, [isSearchClicked, filters_search]);

    // Function to handle hover event
    const handleHover = (index) => {
        setHoveredIndex(index);
    };

    const handleMouseOut = () => {
        setHoveredIndex(-1);
    };
    const handleSelectMedia = (mediaId) => {
        setSelectedMediaIds((prevState) => {
            if (prevState.includes(mediaId)) {
                return prevState.filter((id) => id !== mediaId);
            } else {
                return [...prevState, mediaId];
            }
        });
    };

    const handleMediaClick = (media , index) => {
        setSelectedMedia(media);
        const newCheckedItems = { ...checkedItems };
        newCheckedItems[media] = !checkedItems[media];
        setCheckedItems(newCheckedItems);
        handleSelectMedia(index);


    };

    const handleCloseModal = () => {
        setSelectedMedia(null);
    };



    useEffect(() => {
        if (filters_search && filters_search.data) {
            const filteredUrls = selectedFileType === "all"
                ? filters_search.data.map((file) => file.path)
                : filters_search.data.filter((file) => file.type === selectedFileType).map((file) => file.path);
<<<<<<< HEAD
    
            setImages(filteredUrls);
        }
    }, [filters_search, selectedFileType]);
    
    
=======

            setImages(filteredUrls);
        }
    }, [filters_search, selectedFileType]);


>>>>>>> eef96cc (gggfggfttcg)

    const isSmallScreen = useMediaQuery("(max-width: 1024px)");
    const isExtraSmallScreen = useMediaQuery("(max-width: 580px)");
    const [fileTypeFilter, setFileTypeFilter] = useState("all");

    return (
        <Box sx={{ padding: "8px" }}>
            <Box sx={{ padding: "8px", display: "flex", gap: "1rem" }}>
                <Button endIcon={<Video/>} variant='outlined' sx={{display:"flex"}} color='secondary' onClick={() => setSelectedFileType("video")}>
                    الفيديوهات
                </Button>
                <Button endIcon={<ImageAlbum/>} variant='outlined' color='secondary' onClick={() => setSelectedFileType("image")}>الصور</Button>
                <Button
    variant="contained"
    color="primary"
    onClick={downloadFile} // استدعاء دالة تنزيل الملف عند النقر على الزر

>
<Download/>
</Button>
            </Box>

            <ImageList variant='masonry' cols={isSmallScreen ? (isExtraSmallScreen ? 1 : 2) : 2} gap={6}>
                {(filteredImages.length > 0 ? filteredImages : images).map((item: string, index: number) => (

 <>


 <ImageListItem key={index}>


                        {item.endsWith(".mp4") ? (

                            <video
                                ref={(videoElement) => {
                                    if (videoElement) {
                                        videoElement.addEventListener("click", () => {
                                            if (currentVideo === videoElement) {
                                                videoElement.pause();
                                                setCurrentVideo(null);
                                            } else {
                                                videoElement.play();
                                                setCurrentVideo(videoElement);
                                            }
                                        });
                                    }
                                }}
                                controls
                                muted
                                className='transform rounded-lg brightness-90 transition will-change-auto group-hover:brightness-110'
                                style={{
                                    transform: "translate3d(0, 0, 0)",
                                    width: "100%",
                                    maxWidth: "720px",
                                    height: "auto",
                                    borderRadius: "0.5rem"
                                }}
                            >
                                <source src={`http://127.0.0.1:8000/${item}`} type='video/mp4' />
                            </video>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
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
                                        onMouseLeave={handleMouseOut}
                                        onClick={() => handleMediaClick(item,index)}
                                    />
                            </div>
                        )}

                        {/* <ImageListItemBar
                                  title={item}
                                  actionIcon={
                                      <IconButton sx={{ color: "white" }} aria-label={`star ${item}`}>
                                          <StarBorderIcon />
                                      </IconButton>
                                  }
                                  actionPosition='left'
                              /> */}
                    </ImageListItem>


              </>
              ))}
            </ImageList>


            <Modal open={selectedMedia !== null} onClose={handleCloseModal}>
                <Box
                    sx={{
                        width: "100vw",
                        height: "100vh",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }}
                >
                    <IconButton
                        onClick={handleCloseModal}
                        sx={{ position: "absolute", top: "10px", right: "10px", color: "white", zIndex: 9999 }}
                        aria-label='Close'
                    >
                        <CloseCircleOutline />
                    </IconButton>

                    {selectedMedia && selectedMedia.endsWith(".mp4") ? (
                        <video controls autoPlay className='max-w-full max-h-full' style={{ borderRadius: "0.5rem" }}>
                            <source src={`http://127.0.0.1:8000/${selectedMedia}`} type='video/mp4' />
                        </video>
                    ) : (
                        <img
                            src={`http://127.0.0.1:8000/${selectedMedia}`}
                            style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: "0.5rem" }}
                        />

                   )}
                </Box>
            </Modal>
        </Box>
    );
};

export default SearchImages;
