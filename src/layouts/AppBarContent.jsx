import { InputBase } from "@mui/material";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import ModeToggler from "src/@core/layouts/components/shared-components/ModeToggler";
import Paper from "@mui/material/Paper";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchFilter } from "@/@core/hooks/useSearchFilter";
import { useSearchStore } from "@/@core/components/store/useSearchValue";
import Image from "next/image";
import FilterListIcon from '@mui/icons-material/FilterList';
import useShowDefaultStoreValue from "@/@core/components/store/useShowDefaultStoreValue";
import useShowSideBar from "@/@core/components/store/useShowSideBar";
import FilterAltSharpIcon from '@mui/icons-material/FilterAltSharp';

const AppBarContent = (props) => {
  const { hidden, settings, saveSettings , toggleNavVisibility } = props;
  const hiddenSm = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const setSearchValue = useSearchStore((state) => state.setSearchValue);
  const searchValue = useSearchStore((state) => state.searchValue);
  const setShowDefaultValue = useShowDefaultStoreValue((state) => state.setShowDefaultValue);
  const showDefault = useShowSideBar((state) => state.showDefault);
  const setShowDefault = useShowSideBar((state) => state.setShowDefault);
  const hideSidebar = () => setShowDefault(!showDefault);

  const { data: filters_search, isLoading } = useSearchFilter(searchValue);

  const handleSearch = (e) => {
    const inputValue = e.target.value;
    if (inputValue.trim() === "") {
      setShowDefaultValue(true);
    } else {
      setSearchValue(inputValue);
      setShowDefaultValue(false);
    }
  };

  return (
    <Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Box className='actions-left' sx={{ mr: 2, display: "flex", alignItems: "center" }}>
        {hidden ? (
          <IconButton
            color='inherit'
            onClick={toggleNavVisibility}
            sx={{ ml: -2.75, ...(hiddenSm ? {} : { mr: 3.5 }) }}
          >
            <FilterListIcon />
          </IconButton>
        ) : null}
        
<FilterAltSharpIcon onClick={hideSidebar} sx={{color:"gray" , cusror:"pointer"}}/>
     

      </Box>
      <Paper
          component='form'
          sx={{ p: "1px 2px",borderRadius:"20", display: "flex", alignItems: "center", width: 350, height: 35 }}
        >
          <InputBase
            sx={{ ml: 3, mt: 1, flex: 1 }}
            placeholder='ابحث عن صورة | فيديو'
            inputProps={{ "aria-label": "search google maps" }}
            onChange={handleSearch}
          />

          <IconButton type='button' sx={{ p: "10px" }} aria-label='search'>
            <SearchIcon />
          </IconButton>
        </Paper>
      <Box  className='actions-right' sx={{ display: "flex", alignItems: "center" }}>

        <ModeToggler settings={settings} saveSettings={saveSettings} />

        <div style={{display:"flex", alignItems:"center", justifyContent:"center",gap:"5px",marginRight:"1rem" , fontWeight:"bold", textShadow:"xl",color:"gray"}}>
        <p style={{marginTop:"1rem"}}>
        BDH
        Gallery
            </p>
            <Image
                        src='/logo_BDH.ico'
                        alt=''
                        width={50}
                        height={50}
                        style={{ borderRadius: "20%", objectFit: "contain" }}
                    />
        </div>

        {/* <UserDropdown /> */}
      </Box>




    </Box>
  );
};

export default AppBarContent;
