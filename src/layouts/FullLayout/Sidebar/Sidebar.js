import React, { useEffect, useState } from "react";
import {
  Box,
  Drawer,
  useMediaQuery,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { SidebarWidth } from "../../../assets/global/Theme-variable";
import LogoIcon from "../Logo/LogoIcon";
import Menuitems from "./data"; // Ensure it contains children if needed
import { getSession } from "../../../views/events/Events";

const Sidebar = (props) => {
  const [pathname, setPathname] = useState(() => window.location.hash.replace(/^#/, "") || "/home");
  const [, setAuthTick] = useState(0);
  useEffect(() => {
    const onHashChange = () => setPathname(window.location.hash.replace(/^#/, "") || "/home");
    const onAuth = () => setAuthTick((t) => t + 1);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("evofy-auth", onAuth);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("evofy-auth", onAuth);
    };
  }, []);
  const sessionUser = getSession();
  const visibleItems = Menuitems.filter((item) => !item.adminOnly || (sessionUser && sessionUser.role === "admin"));
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const [openSubmenus, setOpenSubmenus] = useState(() => {
    const initial = {};
    Menuitems.forEach((item, i) => {
      if (item.children && item.children.some((c) => c.href === pathname)) initial[i] = true;
    });
    return initial;
  });

  const handleToggle = (index) => {
    setOpenSubmenus((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  const SidebarContent = (
    <Box sx={{ p: 3, height: "calc(100vh - 40px)" }}>
      <a href="#/home" style={{ textDecoration: "none" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <LogoIcon />
        </Box>
      </a>

      <List sx={{ mt: 4 }}>
        {visibleItems.map((item, index) => (
          <React.Fragment key={item.title}>
            <ListItem
              button
              component={item.children ? "div" : "a"}
              href={!item.children ? `#${item.href}` : undefined}
              selected={pathname === item.href}
              onClick={() => { if (item.children) handleToggle(index); else if (props.onSidebarClose) props.onSidebarClose(); }}
              sx={{
                mb: 1,
                ...(pathname === item.href && {
                  color: "white",
                  backgroundColor: (theme) => `${theme.palette.primary.main}!important`,
                }),
              }}
            >
              <ListItemIcon sx={{ ...(pathname === item.href && { color: "white" }) }}>
                {React.createElement(item.icon, { width: 20, height: 20 })}
              </ListItemIcon>
              <ListItemText primary={item.title} />
              {item.children && (openSubmenus[index] ? <ExpandLess /> : <ExpandMore />)}
            </ListItem>

            {/* Display Children (Nested Menu) */}
            {item.children && (
              <Collapse in={openSubmenus[index]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding sx={{ pl: 4 }}>
                  {item.children.map((child) => (
                    <ListItem
                      key={child.title}
                      button
                      component="a"
                      href={`#${child.href}`}
                      selected={pathname === child.href}
                      onClick={() => props.onSidebarClose && props.onSidebarClose()}
                      sx={{
                        mb: 1,
                        ...(pathname === child.href && {
                          color: "white",
                          backgroundColor: (theme) => `${theme.palette.primary.light}!important`,
                        }),
                      }}
                    >
                      <ListItemText primary={child.title} />
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  if (lgUp) {
    return (
      <Drawer
        anchor="left"
        open={props.isSidebarOpen}
        variant="persistent"
        PaperProps={{
          sx: { width: SidebarWidth },
        }}
      >
        {SidebarContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      anchor="left"
      open={props.isMobileSidebarOpen}
      onClose={props.onSidebarClose}
      variant="temporary"
      PaperProps={{
        sx: { width: SidebarWidth },
      }}
    >
      {SidebarContent}
    </Drawer>
  );
};

export default Sidebar;
