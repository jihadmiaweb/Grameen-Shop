import { ShoppingCart } from "lucide-react";
import Link from "next/link";

function Procatecate() {
    return (
        <div className="relative flex flex-col  justify-center items-center">
            <Link href={"/"}>
                <span className="absolute -top-2 -right-3.5 min-w-4 h-4 flex items-center justify-center p-1 text-white  bg-primary rounded-2xl ">9</span>
                <ShoppingCart size={22} />
                <span className="text-xs font-semibold hidden md:flex">Cart</span>
            </Link>
        </div>
    );
}

export default Procatecate;