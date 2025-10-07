import React from 'react';

const options = [
  'Full Screen',
  'Show Format',
  'Hide Format',
  'Normal Screen'
];

const ITEM_HEIGHT = 48;

export default function LongMenu3({ top, right, position, handleSetGlobal, handleShowMainAppToolBar, handleShowSideDrawer }) {
  const classes = useStyles()
  const history = useHistory()
  const location = useLocation()

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOptionClick = (e) => {
    if(e.target.innerText === 'Full Screen'){
      handleShowSideDrawer('temporary');
      handleSetGlobal({ drawerWidth: 0});
    }else{
      if(e.target.innerText === 'Normal Screen'){
        handleShowSideDrawer('permanent');
        handleSetGlobal({ drawerWidth: 400});
        handleShowMainAppToolBar('main');
      }else{
        if(e.target.innerText === 'Show Format'){
          handleShowMainAppToolBar('format');
        }else{
          if(e.target.innerText === 'Hide Format'){
            handleShowMainAppToolBar('main');
          }
        }
      }
    }
    setAnchorEl(null);
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (e) => {
    handleShowMainAppToolBar('main');
    setAnchorEl(null);
  };

  return (
    <div style={{ top: top, right: right, position: position }}>
      <IconButton
        aria-label="more"
        aria-controls="long-menu"
        aria-haspopup="true"
        onClick={handleMenuClick}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="long-menu3"
        anchorEl={anchorEl}
        keepMounted
        open={open}
        onClose={(e)=>handleClose(e)}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: '20ch',
          },
        }}
      >
        {options.map((option) => (
          <MenuItem key={option} selected={option === 'Hide Format'} onClick={(e)=>handleMenuOptionClick(e)}>
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}