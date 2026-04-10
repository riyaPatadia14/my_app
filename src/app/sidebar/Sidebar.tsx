import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from 'react-router';

export const index = () => {
  return (
    <div className="position-fixed start-0 vh-100">
      <Sidebar
        className="h-100"
        style={{ backgroundColor: "#ffffff",  }} // 👈 white background
      >
        <Menu
          menuItemStyles={{
            button: {
              color: "#000000", // 👈 default text black

              "&:hover": {
                color: "#D4AF37", // 👈 gold on hover
                backgroundColor: "#ffffff", // keep background white
              },

              "&.active": {
                color: "#D4AF37", // 👈 active also gold
                backgroundColor: "#ffffff",
              },
            },
            label: {
              color: "#000000",
            },
          }}
        >
          <SubMenu
            label={
              <>
                <i className="fa fa-tachometer"></i> &nbsp; Charts
              </>
            }
          >
            <MenuItem> Pie charts </MenuItem>
            <MenuItem> Line charts </MenuItem>
          </SubMenu>

          <MenuItem component={<Link to="/documentation" />}>
            Documentation
          </MenuItem>

          <MenuItem component={<Link to="/calendar" />}>
            Calendar
          </MenuItem>

          <MenuItem component={<Link to="/e-commerce" />}>
            E-commerce
          </MenuItem>
        </Menu>
      </Sidebar>
    </div>
  );
};