import * as React from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import BackupSharpIcon from '@mui/icons-material/BackupSharp';

const drawerWidth = 240;

const menuItems = [
    { label: 'الصفحة الرئيسية', href: '/' },
    { label: 'اضافة ملف', icon: <BackupSharpIcon />, href: '/upload-files' },
    { label: 'اضافة فلتر', icon: <InboxIcon />, href: '/upload-filters' },
    { label: 'حذف فلتر', icon: <MailIcon />, href: '/حذف فلتر' },
    { label: 'تعديل فلتر', icon: <InboxIcon />, href: '/تعديل فلتر' },
  ];
  
export default function PermanentDrawerLeft(props) {

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <Drawer
        {...props}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar />
        <Divider />
        <List>
          {menuItems.map((text, index) => (
          <ListItem key={text.label} disablePadding>
          <Link href={text.href}>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? text.icon : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text.label} />
            </ListItemButton>
          </Link>
        </ListItem>
        
          ))}
        </List>
      </Drawer>

    </Box>
  );
}
