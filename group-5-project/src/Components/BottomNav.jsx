import * as React from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Paper from '@mui/material/Paper';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import HomeIcon from '@mui/icons-material/Home';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';

import {useNavigate} from 'react-router-dom';

export default function LabelBottomNavigation() {
  const [value, setValue] = React.useState('account');
  const navigate = useNavigate();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  

  // Navigate based on selection. Used switch statements for cleaner, concise code. Put in 'break' to prevent system from running all of the code

  switch (newValue) {
    case 'account':
        navigate('/profile');
        break;
    case 'favorites':
        navigate('./favorites');
        break;
    case 'home':
        navigate('/');
        break;
    case 'notifications':
        navigate('./notifications');
        break;
    case 'settings':
        navigate('./settings');
        break;
        default:
        break;
  }
};
  

  return (

    <Paper
    sx={{ 
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
         }} 
         elevation={3}
          >
         
         <BottomNavigation value={value} onChange={handleChange}>

      <BottomNavigationAction
        label="Account"
        value="account"
        icon={<AccountBoxIcon />}
      />
      <BottomNavigationAction
        label="Favorites"
        value="favorites"
        icon={<FavoriteBorderIcon />}
      />
      <BottomNavigationAction
        label="Home"
        value="home"
        icon={<HomeIcon />}
      />
      <BottomNavigationAction
      label="Notifications"
      value="notifications"
      icon={<NotificationsIcon />}
      />
      <BottomNavigationAction
      label="Settings"
      value="settings"
      icon={<SettingsIcon />}
      />

    </BottomNavigation>
    </Paper>
  );
}
  // Allocated positioning using the custom sx feature. Ensured fixed position & will stack on top of the other elements of the page. 

