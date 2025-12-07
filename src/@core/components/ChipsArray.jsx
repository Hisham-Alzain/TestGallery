import * as React from 'react';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import TagFacesIcon from '@mui/icons-material/TagFaces';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

const ListItem = styled('li')(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export default function ChipsArray() {
    
  const allChipData = [
    { key: 0, label: 'Angular' },
    { key: 1, label: 'jQuery' },
    { key: 2, label: 'Polymer' },
    { key: 3, label: 'React' },
    { key: 4, label: 'Vue.js' },
  ];

  const [selectedChips, setSelectedChips] = React.useState([]);
  const [availableChips, setAvailableChips] = React.useState(allChipData);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleChipSelection = (selectedChip) => {
    setSelectedChips([...selectedChips, selectedChip]);
    setAvailableChips(availableChips.filter(chip => chip.key !== selectedChip.key));
    handleCloseMenu();
  };

  const handleDelete = (chipToDelete) => () => {
    setSelectedChips(selectedChips.filter(chip => chip.key !== chipToDelete.key));
    setAvailableChips([...availableChips, chipToDelete]);
  };

  const handleRefillChips = () => {
    setSelectedChips([]);
    setAvailableChips(allChipData);
  };

  return (
    <>
      <Button variant="contained" onClick={handleOpenMenu}>Choose Chips</Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
      >
        {availableChips.map((data) => (
          <MenuItem key={data.key} onClick={() => handleChipSelection(data)}>
            {data.label}
          </MenuItem>
        ))}
      </Menu>
      <Paper
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          listStyle: 'none',
          p: 0.5,
          m: 0,
        }}
        component="ul"
      >
        {selectedChips.map((data) => {
          let icon;

          if (data.label === 'React') {
            icon = <TagFacesIcon />;
          }

          return (
            <ListItem key={data.key}>
              <Chip
                icon={icon}
                label={data.label}
                onDelete={handleDelete(data)}
              />
            </ListItem>
          );
        })}
      </Paper>
      <Button variant="contained" onClick={handleRefillChips}>Clear Chips</Button>
    </>
  );
}
