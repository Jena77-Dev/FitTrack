import React from "react";


const Footer = ({ version = "1.0.0", background, text }) => {
    const [year, setYear] = React.useState()
    React.useEffect(() => {
        const date = new Date();
        const year = date.getFullYear();
        setYear(year)
    }, [])

    return (
        <footer className="fixed bottom-0 left-0 w-full items-center justify-between">
            <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">

                {/* <hr className="my-6  sm:mx-auto border-white lg:my-1" /> */}

                <span className="block text-sm  sm:text-center text-white">
                    © {year}{" "}
                    <a className="hover:underline hover:text-primary ">
                        FitTrack{version} {" "}
                    </a>
                    All Rights Reserved.
                </span>
                {/* <span className="mx-2 text-gray-600">|</span> */}
                {/* <span className="text-gray-600">Version: {version}</span> */}
            </div>
        </footer>
    );
};

export default Footer;
