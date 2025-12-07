import React, { useState } from "react";
import { Box, Button, InputAdornment, LinearProgress, TextField, Typography, useMediaQuery, Dialog, DialogContent, Snackbar } from "@mui/material";
import axios from "axios";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import MovieIcon from '@mui/icons-material/Movie';
import { useMutation } from "@tanstack/react-query";
import { useGradeStore } from "./store/useGradeStore";
import { useParentIDStore } from "./store/useParentIDStore";
import GradeSelect from "./GradeSelect";
import BasicSelect from "@/shared/BasicSelect";
import MainFiltersSelect from "./MainFiltersSelect";

interface FileUploadProps {}

const FileUpload: React.FC<FileUploadProps> = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [customFilename, setCustomFilename] = useState<string>("");
    
    const [status, setStatus] = useState<string>("");
    const [progress, setProgress] = useState<number>(0);
    const [uploading, setUploading] = useState<boolean>(false);
    const filter_id = 1; // choose any number for the experiment period
    const grade_filter_ids = [1, 2]; // choose any number for the experiment period
    const uploadFilename = customFilename.trim() !== "" ? customFilename : selectedFile?.name?.split(".")[0] || "";
    const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds);
    const selectedGradeTagsIds = useGradeStore((state) => state.selectedGradeTags);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [fileCustomFilenames, setFileCustomFilenames] = useState<string[]>(new Array(selectedFiles.length).fill(""));

    const [uploadInProgress, setUploadInProgress] = useState<boolean>(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const isSmallScreen = useMediaQuery("(max-width: 1024px)");


    const handleCustomFilenameChange = (index: number, value: string) => {
        const updatedCustomFilenames = [...fileCustomFilenames];
        updatedCustomFilenames[index] = value;
        setFileCustomFilenames(updatedCustomFilenames);
    };
    
    const handleCloseUploadDialog = () => {
        setUploading(false);
    };
    const uploadFile = useMutation((formData: FormData) =>
        axios.post("http://127.0.0.1:8000/api/media", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        })
    );

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        setSelectedFiles([...selectedFiles, ...Array.from(files || [])]);
    };

    const removeFile = (index: number) => {
        const updatedFiles = [...selectedFiles];
        updatedFiles.splice(index, 1);
        setSelectedFiles(updatedFiles);
    };

    const handleFileUpload = () => {
        if (selectedFiles.length === 0) {
            alert("Please select one or more files to upload.");
            return;
        }

        // Show the uploading progress pop-up
        setUploading(true);

        selectedFiles.forEach((file, index) => {
            const chunkSize = file.size > 4 * 1024 * 1024 ? 4 * 1024 * 1024 : file.size;
            const totalChunks = Math.ceil(file.size / chunkSize);
            const chunkProgress = 100 / totalChunks;
            let chunkNumber = 0;
            let start = 0;
            let end = chunkSize;

            const uploadNextChunk = async () => {
                if (start < file.size) {
                    const chunk = file.slice(start, end);
                    const formData = new FormData();

                    formData.append(`files[${index}][file]`, chunk);
                    formData.append(`files[${index}][chunkNumber]`, chunkNumber.toString());
                    formData.append(`files[${index}][totalChunks]`, totalChunks.toString());
                    formData.append(`files[${index}][originalname]`, file.name);
                    formData.append(`files[${index}][mimeType]`, file.type);
                    formData.append(`files[${index}][filter_id]`, selectedFilterIds.toString());
                    formData.append(`files[${index}][grade_filter_ids][]`, selectedGradeTagsIds.toString());
                    formData.append(`files[${index}][custom_filename]`, fileCustomFilenames[index]);

                    uploadFile.mutate(formData, {
                        onSuccess: (response) => {
                            console.log(response.data);
                            const temp = `Chunk ${chunkNumber + 1}/${totalChunks} of file ${index + 1} uploaded successfully`;
                            setStatus(temp);
                            setProgress(Number((chunkNumber + 1) * chunkProgress));
                            console.log(temp);
                            chunkNumber++;
                            start = end;
                            end = start + chunkSize;
                            setSnackbarMessage("Files uploaded successfully");
                            setSnackbarOpen(true);
                            uploadNextChunk();
                        },
                        onError: (error) => {
                            console.error("Error uploading chunk:", error);
                        }
                    });
                } else {
                    setProgress(100);
                    setStatus(`File ${index + 1} upload completed`);
                 
                }
            };

            uploadNextChunk();
        });

        setSelectedFiles([]); // Clear selected files after uploading
        
    };

    return (
        <div style={{ padding: "20px", display: "flex", flexDirection: "column", marginBottom: "20px", gap: "2rem", width: "full", minHeight: "300px" }}>
            <Typography variant="subtitle1">{status}</Typography>
            {selectedFile && <LinearProgress variant="determinate" value={progress} />}
            <div style={{ display: "flex", justifyContent: "start", alignItems: "center", gap: "2rem" }}>

                <GradeSelect />

                <TextField
                    label="Custom File Name"
                    sx={{width: 260}}
                    value={customFilename}
                    onChange={(e) => setCustomFilename(e.target.value)}
                />
                <input
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                    id="file-input"
                    multiple={true} 
                />
            
            </div>
            <label htmlFor="file-input">
                    <Button variant="contained" component="span" sx={{fontFamily:"bold"}} color="primary" endIcon={<CloudUploadIcon />}>
                        اختيار ملف
                    </Button>
                </label>
            <div style={{ color: "red", fontSize: "0.75", fontFamily: "bold" }}>
                كل المعلومات التي تم ادخالها سابقا سيتم تعميمها على كل الملفات المختارة مع امكانية التعديل على كل ملف
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {
                    selectedFiles.map((file, index) => (
                        <Box key={index} sx={{ display: "flex", padding: "10px", flexDirection: isSmallScreen ? "column" : "row", border: "1px solid #cbcbd1", borderRadius: "2rem", justifyContent: "start", alignItems: "center", gap: "3rem" }}>
                            <div>
                                {file.type.includes("image") ? (
                                    <img src={URL.createObjectURL(file)} alt="Selected File" style={{ width: 250 }} />
                                ) : (
                                    <video controls src={URL.createObjectURL(file)} style={{ width: 300 }} />
                                )}
                            </div>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                <Typography variant="h6" sx={{ bgColor: "#2f2f2f", color: "orange" }}>Selected File {index + 1}</Typography>
                                <TextField
                                    label="Custom File Name"
                                    value={customFilename}
                            onChange={(e) => setCustomFilename(e.target.value)}
                                />
                                  <TextField
                        label="Custom File Name"
                        value={fileCustomFilenames[index]}
                        onChange={(e) => handleCustomFilenameChange(index, e.target.value)}
                    />
                                <div style={{ display: "flex", justifyContent: "start", gap: "1rem" }}>
                                    <BasicSelect />
                                    <MainFiltersSelect />
                                </div>
                                <GradeSelect />
                                <Button variant="contained" sx={{fontFamily:"bold"}} color="error" onClick={() => removeFile(index)}>الغاء الملف</Button>
                            </Box>
                        </Box>
                    ))
                }
            </div>

            <Button variant="contained" color="primary" sx={{ display: "flex" , fontFamily:"bold", width: "40%", mx: "auto" }} onClick={handleFileUpload}>ارسال الملف</Button>

            {/* Upload progress dialog */}
            <Dialog open={uploading} disableEscapeKeyDown onClose={handleCloseUploadDialog} >

                <DialogContent>
                    <Typography variant="h6">جار رفع الملف.....</Typography>
                    <LinearProgress variant="determinate" value={progress} />
                    <Typography variant="subtitle1">{`${Math.round(progress)}%`}</Typography>
                </DialogContent>
            </Dialog>
            <Snackbar
            open={snackbarOpen}
            autoHideDuration={6000} // Adjust duration as needed
            onClose={() => setSnackbarOpen(false)}
            message={snackbarMessage}
        />
        </div>
    );
};

export default FileUpload;
