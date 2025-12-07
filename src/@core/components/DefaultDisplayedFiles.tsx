import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import Image from "next/image";
import { IconButton, Button, Modal, Menu, MenuItem, Snackbar } from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import Skeleton from "@mui/material/Skeleton";
import { useMediaQuery } from "@mui/material";
import { useFetchAllFiles } from "../hooks/useFetchAllFiles";
import { useParentIDStore } from "./store/useParentIDStore";
import { useMediByFilter } from "../hooks/useMediByFilter";
import { shallow } from "zustand/shallow";
import { CloseCircleOutline, DeleteCircleOutline, Download, DownloadCircleOutline, ImageAlbum, Video } from "mdi-material-ui";
import { useGradeStore } from "./store/useGradeStore";
import { useMediaDataStore } from "./store/useMediaDataStore";
import { useSelectedMediaStore } from "./store/useSelectedMediaStore";
import DeleteIcon from '@mui/icons-material/Delete';
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiAlert from "@mui/material/Alert";


const DefaultDisplayFiles = () => {
    const [selectedMedia, setSelectedMedia] = useState(null);
    const selectedGradeTagsIds = useGradeStore((state) => state.selectedGradeTags);
    const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds, shallow);
    const [images, setImages] = useState([]);
    const [currentVideo, setCurrentVideo] = useState<HTMLVideoElement | null>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(-1);
    const [filteredImages, setFilteredImages] = useState([]);
    const [isSearchClicked, setIsSearchClicked] = useState(false);
    const [selectedFileType, setSelectedFileType] = useState("all");
    const [checkedItems, setCheckedItems] = useState({});
    // const [media_ids, setSelectedMediaForDownload] = useState([]);
    const  setSelectedMediaIds = useSelectedMediaStore((state) => state.setSelectedMediaIds);

    const  selectedMediaIds = useSelectedMediaStore((state) => state.selectedMediaIds);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [loading, setLoading] = useState(false);
    const [selectedImages, setSelectedImages] = useState([]);
    const [selectedImages1, setSelectedImages1] = useState([]);
    const { data: all_files, isLoading } = useFetchAllFiles();

    const [snackbarOpen, setSnackbarOpen] = useState(false);
const [snackbarMessage, setSnackbarMessage] = useState("");
<<<<<<< HEAD
=======
const [selectedMode, setSelectedMode] = useState(false);

>>>>>>> eef96cc (gggfggfttcg)

const handleSnackbarOpen = (message) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
};



    const updateMedia = useMutation(async (id) => {
        const response = await axios.delete(`http://127.0.0.1:8000/api/media/${id}`);
        return response.data;
    });
    const [anchorEl, setAnchorEl] = useState(null);

    const handleClick = (event, item, index) => {
        setSelectedIndex(index); // Set the selected index
        setAnchorEl(event.currentTarget);
      // handleClose(item)
    };

    const handleClick4 = (item:number , media) => {
        if (selectedImages1.includes(item)) {
            setSelectedImages1(selectedImages1.filter((selectedItem) => selectedItem !== item));
        } else {
            setSelectedImages1([...selectedImages1, item]);
        }
        if (selectedImages.includes(media)) {
            setSelectedImages(selectedImages.filter((selectedItem) => selectedItem !== media));
        } else {
            setSelectedImages([...selectedImages, media]);
        }
    };

const handleClose2 =(media ,id) => {
    setSelectedMedia(media);
    console.log("شسيشسي" + id)

}
const handleClose3 =(media) => {
    setAnchorEl(null);

}
const handleClose = async(media) => {
    if (media) {
        const selectedMedia2 = all_files.data.data.find((item) => item.path === media);
        if (selectedMedia2) {
            const mediaId = selectedMedia2.id;
            try {
                // Delete the media item
                await updateMedia.mutate(mediaId);

                // Update the images array state to remove the deleted item
                setImages((prevImages) => prevImages.filter((item) => item !== media));

                handleSnackbarOpen("Media deleted successfully!");
            } catch (error) {
                console.error('Error deleting media:', error);
            }
        }
    }
    setAnchorEl(null);
};


    // const media_ids = [30]
    const downloadFile = async () => {
        setLoading(true);

        try {
          // إرسال طلب POST لاسترجاع ملف الميديا بصيغة ZIP
          const response = await axios.post('http://127.0.0.1:8000/api/media/download_selected', {
            media_ids: selectedImages1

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
            setFilteredImages(all_files || []);
        } else {
            setFilteredImages([]);
        }
    }, [isSearchClicked, all_files]);

    // Function to handle hover event
    const handleHover = (index) => {
        setHoveredIndex(index);
    };

<<<<<<< HEAD
=======
    const handleSelectMode = () => {
setSelectedMode(!selectedMode)
    }

>>>>>>> eef96cc (gggfggfttcg)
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
<<<<<<< HEAD
        setSelectedMedia(media);
=======
>>>>>>> eef96cc (gggfggfttcg)
        const selectedMedia2 = all_files.data.data.find((item) => item.path === media);

        const newCheckedItems = { ...checkedItems };
        newCheckedItems[media] = !checkedItems[media];
        setCheckedItems(newCheckedItems);
        handleSelectMedia(index);
<<<<<<< HEAD
=======
        if(selectedMode){
            handleClick4(all_files?.data?.data[index]?.id , media)

        }
>>>>>>> eef96cc (gggfggfttcg)
        // if (selectedMedia2) {

        //     const mediaId = selectedMedia2.id;
        //     updateMedia.mutate(mediaId); // Pass the ID or index of the clicked media
        //     setImages((prevImages) => prevImages.filter((item) => item !== media));

        // }


    };

    const handleCloseModal = () => {
        setSelectedMedia(null);
    };
    const [isImageActive, setIsImageActive] = useState(false);
    const [isVideoActive, setIsVideoActive] = useState(false);

    const handleImageClick = () => {
        setIsImageActive((prevState) => !prevState);
        setIsVideoActive(false); // Reset video button state
        setSelectedFileType("image");
    };

    const handleVideoClick = () => {
        setIsVideoActive((prevState) => !prevState);
        setIsImageActive(false); // Reset image button state
        setSelectedFileType("video");
    };


    useEffect(() => {
        if (all_files && all_files.data && all_files.data.data) {
            const filteredFiles =
                selectedFileType === "all"
                    ? all_files.data.data
                    : all_files.data.data.filter((file) => file.type === selectedFileType);

                    const sortedImages = filteredFiles.sort((a, b) => a.id - b.id).map((file) => file.path);
                    setImages(sortedImages as never[]);
                }
    }, [all_files, selectedFileType]);

    const isSmallScreen = useMediaQuery("(max-width: 1024px)");
    const isExtraSmallScreen = useMediaQuery("(max-width: 580px)");
    const [fileTypeFilter, setFileTypeFilter] = useState("all");

useEffect(() => {
    if (!isImageActive && !isVideoActive) {
        setSelectedFileType("all");
    }
}, [isImageActive, isVideoActive]);

<<<<<<< HEAD
=======
if (isLoading) {
    return (
        <Box sx={{ padding: "8px" }}>
            <ImageList variant='masonry' cols={3}  gap={12}>
                {[1, 2, 3, 4, 5 ,6].map((index) => (
                    <Skeleton key={index} variant="rect"  height={200} />
                ))}
            </ImageList>
        </Box>
    );
}

>>>>>>> eef96cc (gggfggfttcg)

    return (
        <Box sx={{ padding: "8px" }}>
            <Box sx={{ padding: "8px", display: "flex", gap: "1rem" , alignItems:"center" }}>
            <Button
                    endIcon={<ImageAlbum />}
                    variant={isImageActive ? 'contained' : 'outlined'}
                    color='secondary'
                    sx={{display:"flex" ,alignItems:"center"}}
                    onClick={handleImageClick}
                >
                    الصور
                </Button>
                <Button
                    endIcon={<Video />}
                    variant={isVideoActive ? 'contained' : 'outlined'}
                    color='secondary'
                    onClick={handleVideoClick}
                >
                    الفيديوهات
                </Button>
<<<<<<< HEAD
=======
                <Button
                    variant={selectedMode ? 'contained' : 'outlined'}
                    color='secondary'
                    onClick={handleSelectMode}
                >
                    تحديد ملفات متعددة
                </Button>
>>>>>>> eef96cc (gggfggfttcg)
                {/* <Button
    variant="contained"
    color="primary"
    endIcon=""
    onClick={downloadFile} // استدعاء دالة تنزيل الملف عند النقر على الزر

>
</Button> */}
<Download  sx={{cursor:"pointer"}}    onClick={downloadFile} // استدعاء دالة تنزيل الملف عند النقر على الزر
/>


{selectedImages.length} {selectedImages.length ? " Files" : "Files"}

            </Box>

            <ImageList variant='masonry' cols={isSmallScreen ? (isExtraSmallScreen ? 1 : 2) : 3} gap={12}>
                {(filteredImages.length > 0 ? filteredImages : images).map((item: string, index: number) => (

 <>

 <ImageListItem key={item}>
                            {/* <>
                                <IconButton
                                    aria-label='Delete'
                                >
                                    <DeleteIcon sx={{ color: "red" }} />
                                </IconButton>
                                <input
                                    type="checkbox"
                                    checked={checkedItems[item]}
                                />
                            </> */}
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
<<<<<<< HEAD
=======
                                controlsList="nodownload" // Disable download button
>>>>>>> eef96cc (gggfggfttcg)
                                muted
                                className='transform rounded-lg brightness-90 transition will-change-auto group-hover:brightness-110'
                                style={{
                                    transform: "translate3d(0, 0, 0)",
                                    width: "100%",
                                    maxWidth: "720px",
                                    height: "auto",
                                    borderRadius: "0.5rem",
                                    border: selectedImages.includes(item) ? '3px solid blue' : ''

                                }}
<<<<<<< HEAD
=======
                                onClick={() => handleMediaClick(item,index)}

>>>>>>> eef96cc (gggfggfttcg)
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
                                            width: "100%"
                                            ,height: "100%", objectFit: "cover",
                                            border: selectedImages.includes(item) ? '3px solid blue' : ''
                                        }}
                                        placeholder='blur' // Use a blurred image as a placeholder
                                        blurDataURL={`http://127.0.0.1:8000/${item}?w=10`} // Set the blurred image URL
                                        onMouseEnter={() => handleHover(index)}
                                        onMouseLeave={handleMouseOut}
                                        onClick={() => handleMediaClick(item,index)}
                                    />

                            </div>
                        )}
  <ImageListItemBar
  position="top"
  sx={{ backgroundColor: "rgba(0, 0, 0, 0)" }} // Change the background color to transparent white (adjust the transparency as needed)

      title={all_files?.data?.data[index]?.filename} // Display the real name of the media item
      actionIcon={
        <>
            {selectedImages.includes(item) && (
                <input
                    style={
                        { padding:"10px"}
                    }
                    type="checkbox"
                    checked={selectedImages.includes(item)}
                    onChange={() => handleSelectMedia(index)}
                />
            )}
            <IconButton
    onClick={(event) => handleClick(event, item, index)}
    sx={{ color: "white" }}
    aria-label={`more options`}
            >
                <MoreVertIcon />

            </IconButton>

            <Menu
                                        id={`menu-${index}`}
                                        anchorEl={anchorEl}
                                        open={Boolean(anchorEl) && selectedIndex === index} // Check if the Menu should be open at the current index
                                        onClose={handleClose3}

            >
                <MenuItem onClick={() => handleClose(item)}>حذف الصورة</MenuItem>
                <MenuItem onClick={() => handleClose2(item, index)} >تكبير الصورة</MenuItem>
                <MenuItem onClick={() => handleClick4(all_files?.data?.data[index]?.id , item)}>تحديد الصورة</MenuItem>
            </Menu>
        </>
    }
      actionPosition='right'
    />

                        {/* <ImageListItemBar
                                  title={item}
                                  actionIcon={
                                      <IconButton sx={{ color: "white" }} aria-label={`star ${item}`}>
                                          <StarBorderIcon />
                                      </IconButton>
                                  }
                                  actionPosition='left'
                              /> */}
                                                      {/* <div style={{margin:"0.5rem"}}> تم النشر بتاريخ :{all_files?.data?.data[index]?.created_at}  </div> */}
                                                      <Snackbar
    open={snackbarOpen}
    autoHideDuration={6000}
    onClose={() => setSnackbarOpen(false)}
>
    <MuiAlert
        onClose={() => setSnackbarOpen(false)}
        severity="info"
        sx={{ width: '100%' }}
    >
        {snackbarMessage}
    </MuiAlert>
</Snackbar>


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

export default DefaultDisplayFiles;
