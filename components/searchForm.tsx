/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";



import StarGrou from "@/components/starGroup";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


function SearchForm() {



    const [valoue, setvaloue] = useState("")

    const [active, setactive] = useState([])

    useEffect(() => {
        const getdata = async () => {
            const res = await fetch(`https://dummyjson.com/products/search?q=${valoue}`)
            const data = await res.json();

            setactive(data.products)
        }

        const timer = setTimeout(() => {
            getdata();
        }, 3000)

        return () => clearTimeout(timer)
    }, [valoue])


    return (
        <div className="px-6">
            <div className="relative  w-full">
                <Input

                    placeholder="Search products..."
                    value={valoue}
                    onChange={(e) => setvaloue(e.target.value)}
                    className="w-100 border-primary border-2 pr-10"
                />

                {valoue.length > 0 ?
                    <button
                        type="button"

                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                        <X onClick={() => setvaloue("")} size={18} className="opacity-80 text-primary hover:opacity-100 cursor-pointer" />
                    </button>
                    :
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                        <Search size={18} className="opacity-80 hover:opacity-100" />
                    </button>

                }

                {valoue &&
                    <div className="absolute z-2  p-5 bg-white top-full left-0 w-full  border-2 flex flex-col justify-between">
                        <div className="h-78 overflow-y-scroll ">
                            {active.length == 0 && <div className="text-center py-5">No data found</div>}

                            {active.map((data: any) => (
                                <div key={data.id} className="flex items-center border-b pb-2 mb-2 border-gray-300">

                                    <div className="w-24">
                                        <Image
                                            src={data.images[0]}
                                            alt="New French "
                                            width={100}
                                            className=""
                                            height={100}
                                        />
                                    </div>
                                    <div className="pl-4">

                                        <span className="hover:text-primary">{data.title}
                                        </span>
                                        <div>
                                            <StarGrou cont={data.rating} />
                                        </div>
                                        <p className="text-sm font-semibold text-primary">{data.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="py-1.5 border-t flex justify-center items-center">
                            <Link href={"/"} className="hover:text-primary">View all products</Link>
                        </div>
                    </div>
                }

            </div>
        </div>
    );
}

export default SearchForm;
