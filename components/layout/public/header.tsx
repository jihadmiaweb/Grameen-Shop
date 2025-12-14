
import Minemenu from "@/components/public/minumenu";
import Navber from "@/components/public/Navber";
import { MapPin } from "lucide-react";
import Link from "next/link";

function PublicHeader() {
    return (
        <>
            <div className="bg-primary py-2">
                <div className="my-container">
                    <div className="flex flex-col gap-2 text-sm text-white md:flex-row sm:items-center md:justify-between md:text-base">


                        <Link
                            href="/"
                            className="flex items-center justify-center gap-1 md:justify-start"
                        >
                            <MapPin size={16} />
                            <span>Track order</span>
                        </Link>


                        <div className="flex items-center justify-center gap-3">
                            <a
                                href="tel:01940386783"
                                className="border-r pr-3 border-white/40"
                            >
                                01940386783
                            </a>

                            <Link href="/">Login</Link>
                        </div>

                    </div>
                </div>
            </div>

            <Minemenu />
            <Navber />
        </>
    );
}

export default PublicHeader;