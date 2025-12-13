import Procatecate from "@/components/procatecate";

import SearchForm from "@/components/searchForm";
import Image from "next/image";
import Link from "next/link";

function Minemenu() {
    return (
        <div className="py-4 bg-white">
            <div className="my-container">
                <div className="flex items-center justify-between">

                    <div className="w-40">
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

                    <div className="flex items-center gap-4">
                        <div className="">
                            <SearchForm />
                        </div>
                        <div className="">
                            <Procatecate />
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Minemenu;
