import AddFilters from "@/@core/components/AddFilters";
import ButtonsCrud from "@/@core/components/ButtonsCrud";
import ChipsArray from "@/@core/components/ChipsArray";
import FileUpload from "@/@core/components/FilleUpload";
import GradeSelect from "@/@core/components/GradeSelect";
import MainFiltersSelect from "@/@core/components/MainFiltersSelect";
import RouterBreadcrumbs from "@/@core/components/RouterBreadcrumbs";
import SubFiltersSelect from "@/@core/components/SubFilterSelect";
import BasicSelect from "@/shared/BasicSelect";
import React from "react";

const UploadPage = () => {
    return (
        <div style={{display:"flex" ,flexDirection:"column" ,gap:"1rem",}}>
            <div style={{display:"flex" ,justifyContent:"start", gap:"1rem" , padding:"20px"}}>
            <BasicSelect />
            <MainFiltersSelect />
            </div>

            {/* <SubFiltersSelect/> */}
            {/* <GradeSelect /> */}
            <FileUpload />
            <ButtonsCrud/>
            
        </div>
    );
};

export default UploadPage;
