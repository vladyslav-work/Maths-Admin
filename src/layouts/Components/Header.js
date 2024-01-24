import * as React from 'react';
import { styled } from '@mui/material/styles';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import moment from 'moment';
import AccountPopover from '../../components/AccountPopover';
const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: 'white',

  // boxShadow: 'none',
  boxShadow: 'rgba(0, 0, 0, 0.1) 4px 4px 12px',

  // borderRadius:'20px',

  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

function Header({open, setOpen}) {
  const toggleDrawer = () => {
    setOpen(!open);
  };
  return (
    <AppBar position="absolute" open={open}>
          <Toolbar
            sx={{
              pr: '24px', // keep right padding when drawer closed
              justifyContent: 'space-between'
            }}
          >
            <IconButton
              edge="start"
              color="default"
              aria-label="open drawer"
              onClick={toggleDrawer}
              sx={{
                marginRight: '36px',
                padding: '4px',
                // ...(open && { display: 'none' }),
              }}
            >
              <MenuIcon />
            </IconButton>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Typography
                color="#707070"
                sx={{
                  display: 'flex',
                  marginRight: '20px',
                  fontFamily: 'Open Sans',
                  fontSize: '17px',
                }}
              >
                <AccessTimeIcon style={{ marginRight: '10px' }} />{' '}
                {moment().format("MMM Do, h:mm a")}
              </Typography>
              <AccountPopover />
            </div>
          </Toolbar>
    </AppBar>
  );
}

export default Header;