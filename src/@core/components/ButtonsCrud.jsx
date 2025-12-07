import * as React from 'react';
import Link from 'next/link';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import SaveIcon from '@mui/icons-material/Save';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import HomeSharpIcon from '@mui/icons-material/HomeSharp';

const StyledSpeedDial = styled(SpeedDial)(({ theme }) => ({
  position: 'absolute',
  '&.MuiSpeedDial-directionUp, &.MuiSpeedDial-directionLeft': {
    bottom: theme.spacing(2),
    right: theme.spacing(2),
  },
  '&.MuiSpeedDial-directionDown, &.MuiSpeedDial-directionRight': {
    top: theme.spacing(2),
    left: theme.spacing(2),
  },
}));

const actions = [
    { icon: <HomeSharpIcon />, name: 'الصفحة الريئيسية', link: '/' },

  { icon: <SaveIcon  />, name: 'اضافة فلتر', link: '/upload-files' },
  { icon: <FilterAltIcon />, name: 'اضافة ملف', link: '/upload-filters' },
];

export default function ButtonsCrud() {
  const [direction, setDirection] = React.useState('up');
  const [hidden, setHidden] = React.useState(false);

  const handleDirectionChange = (event) => {
    setDirection(event.target.value);
  };

  const handleHiddenChange = (event) => {
    setHidden(event.target.checked);
  };

  return (
    <Box sx={{ transform: 'translateZ(0px)', flexGrow: 1, position: "fixed", bottom: "14%", right: "1.5%", zIndex: "9999" }}>
      <Box>
        <StyledSpeedDial
          ariaLabel="SpeedDial playground example"
          hidden={hidden}
          icon={<SpeedDialIcon />}
          direction={direction}
        >
         {actions.map((action) => (
      <Link href={action.link} key={action.name}>
      <SpeedDialAction
        icon={action.icon}
        tooltipTitle={action.name}
        onClick={() => {
          // Perform any additional actions here if needed
        }}
      />
    </Link>
))}

        </StyledSpeedDial>
      </Box>
    </Box>
  );
}
