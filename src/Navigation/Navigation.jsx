import React from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { navigation } from "./NavigationMenu";

const Navigation = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const navigate = useNavigate();
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const handleLogout = () => {
        console.log("Logout clicked");
        handleClose();
    };

    return (
        <div className="h-screen sticky top-0 flex flex-col justify-between">

            {/* Top section */}
            <div>

                {/* X Logo */}
                <div className="py-5">
                    <svg
                        height="30"
                        width="30"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="fill-current"
                    >
                        <g>
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </g>
                    </svg>
                </div>

                {/* Navigation menu */}
                <div className="space-y-6">

                    {navigation.map((item) => (
                        <div
                            key={item.title}
                            className="cursor-pointer flex space-x-3 items-center"
                            onClick={() => navigate(item.path)}
                        >
                            {item.icon}
                            <p className="text-xl">{item.title}</p>
                        </div>
                    ))}

                </div>

                {/* Tweet button */}
                <div className="py-10">
                    <Button
                        sx={{
                            width: "100%",
                            borderRadius: "29px",
                            py: "15px",
                            bgcolor: "#1e88e5",
                        }}
                        variant="contained"
                    >
                        Tweet
                    </Button>
                </div>

            </div>

            {/* Bottom user section */}
            <div className="flex items-center justify-between">

                <div className="flex items-center space-x-3">

                    <Avatar alt="User" />

                    <div>
                        <p>Ayush</p>
                        <span className="opacity-70">
                            @ayush
                        </span>
                    </div>

                    <Button
                        id="basic-button"
                        aria-controls={open ? "basic-menu" : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? "true" : undefined}
                        onClick={handleClick}
                    >
                        <MoreHorizIcon />
                    </Button>

                    <Menu
                        id="basic-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        MenuListProps={{
                            "aria-labelledby": "basic-button",
                        }}
                    >
                        <MenuItem onClick={handleLogout}>
                            Logout
                        </MenuItem>
                    </Menu>

                </div>

            </div>

        </div>
    );
};

export default Navigation;
