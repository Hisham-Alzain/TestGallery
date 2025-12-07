import { Button, CircularProgress, Dialog, DialogContent, Typography } from "@mui/material";
import CustomImageList from "../@core/components/CustomImageList";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import BasicSelect from "@/shared/BasicSelect";
import GradeSelect from "@/@core/components/GradeSelect";
import { useParentIDStore } from "@/@core/components/store/useParentIDStore";
import { shallow } from "zustand/shallow";
import axios from "axios";
import { useGradeStore } from "@/@core/components/store/useGradeStore";
import DefaultDisplayedFiles from "@/@core/components/DefaultDisplayedFiles";
import useShowDefaultStore from "@/@core/components/store/useShowDefaultStore";
import { useEffect, useState } from "react";
import SearchImages from "@/@core/components/SearchImages";
import useShowDefaultStoreValue from "@/@core/components/store/useShowDefaultStoreValue";
import useDisableGradeFilter from "@/@core/components/store/useDisableGradeFilter";
import useDownload from "@/@core/components/store/useDownload";

const Dashboard = () => {
    const grade_filter_ids = useGradeStore((state) => state.selectedGradeTags);
    const filter_ids = useParentIDStore((state) => state.selectedFilterIds, shallow);
    const showDefault = useShowDefaultStore((state) => state.showDefault);
    const showDefaultValue = useShowDefaultStoreValue((state) => state.showDefaultValue);
    const showDefault1 = useDisableGradeFilter((state) => state.showDefault);
    const showDefaultDownload = useDownload((state) => state.showDefault);

    const [loading, setLoading] = useState(false);
    const [selectedComponent, setSelectedComponent] = useState("");

    useEffect(() => {
        // Watch for changes in selectedComponent and update the state accordingly
        if (showDefault) {
            if (showDefaultValue) {
                setSelectedComponent("DefaultDisplayedFiles");
            } else {
                setSelectedComponent("SearchImages");
            }
        } else {
            if (showDefaultValue) {
                setSelectedComponent("CustomImageList");
            } else {
                setSelectedComponent("SearchImages");
            }
        }
    }, [showDefault, showDefaultValue]);

    const downloadFile = async () => {
        setLoading(true);

        try {
            // إرسال طلب POST لاسترجاع ملف الميديا بصيغة ZIP
            const response = await axios.post(
                "http://127.0.0.1:8000/api/media/download",
                {
                    filter_ids,
                    grade_filter_ids
                },
                {
                    responseType: "arraybuffer" // نوع الاستجابة المتوقع (ملف مضغوط)
                }
            );

            // تحويل البيانات إلى Blob لملف ZIP
            const blob = new Blob([response.data], { type: "application/zip" });

            // إنشاء رابط لتحميل الملف
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "data.zip"); // اسم الملف الذي سيتم تنزيله
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Error downloading file:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginRight: "8px",
                    alignItems: "center",
                    gap: "1rem"
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem" }}>
                    {!showDefaultDownload ? (
                        <Button
                            sx={{
                                bgcolor: "#f2903c",
                                color: "white",
                                display: "flex",
                                alignItems: "center",
                                border: "",
                                height: "6vh"
                            }}
                            endIcon={<CloudDownloadIcon sx={{ marginLeft: "5px" }} />} // Adding margin to adjust alignment
                            variant='contained'
                            onClick={downloadFile}
                        >
                            <span>تنزيل الملفات</span>
                        </Button>
                    ) : (
                        ""
                    )}
                </div>
                <Dialog open={loading}>
                    <DialogContent>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexDirection: "column",
                                gap: "1rem"
                            }}
                        >
                            <Typography variant='h6'>جار التحميل......</Typography>
                            <CircularProgress />
                        </div>
                    </DialogContent>
                </Dialog>
                <div
                    style={{
                        marginLeft: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexWrap: "wrap",
                        gap: "2rem"
                    }}
                >
                    {!showDefault1 ? <GradeSelect /> : ""}
                    <BasicSelect />
                </div>
            </div>

            <div>
                {selectedComponent === "DefaultDisplayedFiles" && <DefaultDisplayedFiles />}
                {selectedComponent === "SearchImages" && <SearchImages />}
                {selectedComponent === "CustomImageList" && <CustomImageList />}
            </div>
        </div>
    );
};

export default Dashboard;
