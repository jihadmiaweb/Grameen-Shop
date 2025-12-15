"use client"

import ActiveOvarly from "@/components/ui/activeOverlay";
import { useBear } from "@/store/nevistion.store";
import { X } from "lucide-react";
import Link from "next/link";


function MobillNabistion() {

    const { isactive, ubdataactive } = useBear()
    return (
        <>
            {isactive &&
                <div className="w-[260px] shadow-lg fixed top-0 left-0 h-100 z-3 bg-white md:hidden">
                    <div className="h-16 flex justify-between items-center p-2 text-2xl text-white w-full bg-primary">
                        <h3>Navigation</h3>
                        <X onClick={() => ubdataactive(!isactive)} className="-mt-7 cursor-pointer" />
                    </div>
                    <div>
                        <ul className="flex  flex-col px-2 " >
                            <li>
                                <Link className="flex items-center border-b pb-2 pt-4 font-normal hover:text-primary " href={"/"}>Home</Link>
                            </li>

                            <li>
                                <Link className="flex items-center pt-3 border-b pb-2 font-normal hover:text-primary " href={"/"}>Girls Frock Set</Link>
                            </li>

                            <li>
                                <Link className="flex items-center pt-3 border-b pb-2 font-normal hover:text-primary " href={"/"}>Kids Hoodie Set</Link>
                            </li>

                            <li>
                                <Link className="flex items-center pt-3 border-b pb-2 font-normal hover:text-primary " href={"/"}>Kids Printed Hoodie Set</Link>
                            </li>

                            <li>
                                <Link className="flex items-center pt-3 border-b pb-2 font-normal hover:text-primary " href={"/"}>Shop</Link>
                            </li>
                        </ul >
                    </div>

                </div>

            }
            <ActiveOvarly active={isactive} onclike={() => ubdataactive(false)} />
        </>
    );
}

export default MobillNabistion;