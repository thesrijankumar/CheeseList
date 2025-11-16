import React from "react";

const Navbar = () => {
    return(
        <div className="flex bg-white gap-5 p-5 pb-0">
            <div className="logo md:pl-15">
                <img className="h-50 w-auto" src="/logo.jpg" alt="logo" />
            </div>
            <div className="justify-start w-[75%]">
                <form action="" className="p-5">
                    <input className="h-10 border border-[#f2f2f2] border-default-medium rounded-xl pl-3 w-[100%]" type="text" placeholder="Search..." />
                </form>
                <hr />
                <ul className="flex pt-5 gap-[8%] text-xl justify-center">
                    <li><a href="./">Home</a></li>
                    <li><a href="https://github.com/thesrijankumar/CheeseList">src code ↵</a></li>
                    <li><a href="https://www.linkedin.com/in/thesrijankumar/">LinkedIn</a></li>
                </ul>
            </div>
        </div>
    )
}

export default Navbar;