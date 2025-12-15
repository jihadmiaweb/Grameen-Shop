"use client";
import Procatecate from "@/components/procatecate";
import SearchForm from "@/components/searchForm";
import { useBear } from "@/store/nevistion.store";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

function MobiallManu() {

    const [active, sitactive] = useState(false)
    const { isactive, ubdataactive } = useBear()
    return (
        <div className="flex justify-end items-center gap-x-3">
            <Search onClick={() => sitactive(!active)} className="hover:text-primary cursor-pointer" />
            <Menu onClick={() => ubdataactive(!isactive)} className="hover:text-primary cursor-pointer" />
            <Procatecate />
            {active &&
                <div className="absolute items-center w-full  h-full top-0 left-0 p-2  bg-white flex justify-center">
                    <SearchForm />
                    <div className="flex justify-center items-center -ml-2.5">
                        <X className="cursor-pointer hover:text-primary" onClick={() => sitactive(false)} />
                    </div>
                </div>
            }
        </div>
    );
}

export default MobiallManu;