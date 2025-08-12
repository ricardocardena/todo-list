import classNames from "classnames";

type MainLayoutClassesOpt = {
    isOpen?: boolean;
}

export const mainLayoutClasses = ({ isOpen }: MainLayoutClassesOpt) => ({
    sideBarContainer: classNames("fixed md:static top-0 left-0 h-full w-64 bg-white shadow-md z-40 transform transition-transform duration-200 md:translate-x-0 border-r-1 border-black md:h-screen", {
        "translate-x-0": isOpen,
        "-translate-x-full": !isOpen
    }),
    outletContainer: classNames("flex-1 md:ml-0 ml-0 w-full"),
    mobileToggleButton: classNames("absolute top-4 left-4 md:hidden z-50 bg-white p-2 rounded shadow")
})