import Procatecate from "@/components/procatecate";
import MobiallManu from "@/components/public/mobialmanu";

import SearchForm from "@/components/searchForm";
import Image from "next/image";
import Link from "next/link";

function Minemenu() {
    return (
        <div className="py-4 bg-white ">
            <div className="my-container relative">
                <div className="flex items-center justify-between">

                    <div className="max-w-40 ">
                        <Link href="/">
                            <Image
                                src="/logo.svg"
                                alt="My logo"
                                width={160}
                                height={60}
                                priority
                            />
                        </Link>
                    </div>

                    <div className=" items-center  hidden md:flex gap-4">

                        <SearchForm />


                        <Procatecate />

                    </div>
                    <div className="flex md:hidden">
                        <MobiallManu />
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Minemenu;
