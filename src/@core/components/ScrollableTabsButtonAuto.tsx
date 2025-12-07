import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Link from 'next/link';

export default function ScrollableTabsButtonAuto() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: { xs: 720, sm: 980 } ,width:"full", bgcolor: 'background.paper' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="scrollable auto tabs example"
      >
        <Link href="/upload-files">
        <Tab label="اضافة ملف " />

        </Link>
        <Link href="/delete-files">
        <Tab label="حذف ملف" />
        </Link>
        <Link href="/">
        <Tab label="اضافة فلتر" />
        </Link>
        <Link href="/">
        <Tab label="حذف فلتر" />
        </Link>
        <Link href="/">
        <Tab label="تعديل فلتر" />
        </Link>



      </Tabs>
    </Box>
  );
}
