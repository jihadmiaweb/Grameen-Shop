import MobillNabistion from "@/components/public/MobillNabigistion";
import Link from "next/link";

function Navber() {
    return (
        <>
            <div className="border-gray-200 border-b border-t hidden md:block  bg-white pb-4 pt-4 ">
                <div className="my-container">
                    <ul className="flex pl-5 " >
                        <li>
                            <Link className="flex items-center pr-6 font-normal hover:text-primary " href={"/"}>Home</Link>
                        </li>

                        <li>
                            <Link className="flex items-center pr-6 font-normal hover:text-primary " href={"/"}>Girls Frock Set</Link>
                        </li>

                        <li>
                            <Link className="flex items-center pr-6 font-normal hover:text-primary " href={"/"}>Kids Hoodie Set</Link>
                        </li>

                        <li>
                            <Link className="flex items-center pr-6 font-normal hover:text-primary " href={"/"}>Kids Printed Hoodie Set</Link>
                        </li>

                        <li>
                            <Link className="flex items-center pr-6 font-normal hover:text-primary " href={"/"}>Shop</Link>
                        </li>
                    </ul >
                </div >
            </div>
            <MobillNabistion />
        </>
    );
}

export default Navber;