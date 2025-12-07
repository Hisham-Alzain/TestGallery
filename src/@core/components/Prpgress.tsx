import React from "react";
import  LinearProgressWithLabel  from "@mui/material/LinearProgress";

interface ProgressProps {
  value: number;
}

const Progress: React.FC<ProgressProps> = ({ value }) => {
  return <LinearProgressWithLabel variant="determinate"  value={value} />;
};

export default Progress;
