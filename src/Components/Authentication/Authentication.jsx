import React, { useState } from "react";
import { Button } from "@mui/material";
import { GoogleLogin } from "@react-oauth/google";
import AuthModal from "./AuthModel";

const Authentication = () => {
    const [openAuthModel, setOpenAuthModel] = useState(false);
    const handleOpenAuthModel = () => setOpenAuthModel(true);
    const handleCloseAuthModel = () => setOpenAuthModel(false);

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                minHeight: "100vh",
                overflow: "hidden",
            }}
        >
            {/* LEFT SIDE - IMAGE ase ham X ke img ko left side me krte hai*/}
            <div
                className="hidden lg:block"
                style={{
                    width: "58%",
                    height: "100vh",
                    position: "relative",
                    flexShrink: 0,
                }}
            >
                <img
                    src="https://abs.twimg.com/sticky/illustrations/lohp_en_1302x955.png"
                    alt="X background"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        top: "26%",
                        left: "19%",
                    }}
                >
                    <svg height="300" width="300" viewBox="0 0 24 24">
                        <path
                            fill="black"
                            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                        />
                    </svg>
                </div>
            </div>

            {/* RIGHT SIDE - LOGIN */}
            <div
                style={{
                    flex: 1,
                    minWidth: 0,
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "40px",
                    boxSizing: "border-box",
                }}
            >
                <h1 className="font-bold text-5xl lg:text-7xl">
                    Happening Now
                </h1>

                <h1 className="font-bold text-3xl py-10">
                    Join Twitter Today
                </h1>

                <div style={{ width: "100%", maxWidth: "420px" }}>
                    <GoogleLogin width="330" />

                    <p className="py-5 text-center">OR</p>

                    <Button
                        onClick={handleOpenAuthModel}
                        fullWidth
                        variant="contained"
                        size="large"
                        sx={{ borderRadius: "29px", py: "7px" }}
                    >
                        Create Account
                    </Button>

                    <p className="text-sm mt-2">
                        By signing up, you agree to the Terms of Service and
                        Privacy Policy, including Cookie Use.
                    </p>

                    <div className="mt-10">
                        <h1 className="font-bold text-xl mb-5">
                            Already Have Account?
                        </h1>

                        <Button
                            onClick={handleOpenAuthModel}
                            fullWidth
                            variant="outlined"
                            size="large"
                            sx={{ borderRadius: "29px", py: "7px" }}
                        >
                            Login
                        </Button>
                    </div>
                </div>
            </div>

            <AuthModal
                open={openAuthModel}
                handleClose={handleCloseAuthModel}
            />
        </div>
    );
};

export default Authentication;
