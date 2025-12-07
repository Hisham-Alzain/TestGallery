import React from "react";
import  LinearProgressWithLabel  from "@mui/material/LinearProgress";

const Progress = ({ value }) => {
  return <LinearProgressWithLabel variant="determinate"  value={value} />;
};

export default Progress;
