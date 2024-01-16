import * as React from 'react';
import ListItemButton from '@mui/material/ListItemButton';
import CollectionsIcon from '@mui/icons-material/Collections';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { Link } from 'react-router-dom';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import SupervisorAccountRoundedIcon from '@mui/icons-material/SupervisorAccountRounded';
import ChildCareRoundedIcon from '@mui/icons-material/ChildCareRounded';
import ImportContactsRoundedIcon from '@mui/icons-material/ImportContactsRounded';
import AlternateEmailRoundedIcon from '@mui/icons-material/AlternateEmailRounded';
import HandshakeRoundedIcon from '@mui/icons-material/HandshakeRounded';
import LocalLibraryRoundedIcon from '@mui/icons-material/LocalLibraryRounded';
import Groups2RoundedIcon from '@mui/icons-material/Groups2Rounded';
import QuizIcon from '@mui/icons-material/Quiz';
import HomeIcon from '@mui/icons-material/Home';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import PaymentsTwoToneIcon from '@mui/icons-material/PaymentsTwoTone';
import { Menu, MenuItem } from '@mui/material';

export const mainListItems = (
  <>
  <Link to="/user">
      <ListItemButton>
        <ListItemIcon>
          <SupervisorAccountRoundedIcon />
        </ListItemIcon>
        <ListItemText primary="Users" />
      </ListItemButton>
    </Link>
    {/* <Link to="/teacher">
      <ListItemButton>
        <ListItemIcon>
          <Groups2RoundedIcon />
        </ListItemIcon>
        <ListItemText primary="Teachers" />
      </ListItemButton>
    </Link> */}
    <Link to="/payment">
      <ListItemButton>
        <ListItemIcon>
          {/* <ForumIcon /> */}
          <PaymentsTwoToneIcon />
        </ListItemIcon>
        <ListItemText primary="Payments" />
      </ListItemButton>
    </Link>
    <Link to="/contact">
      <ListItemButton>
        <ListItemIcon>
          <AlternateEmailRoundedIcon />
        </ListItemIcon>
        <ListItemText primary="Contact Us" />
      </ListItemButton>
    </Link>
  </>
);
