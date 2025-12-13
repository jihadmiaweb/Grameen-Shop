import { Star } from "lucide-react";

function StarGrou({ cont }: { cont: number }) {
    return (
        <div className="flex gap-x-1 py-1">
            {[1, 2, 3, 4, 5, 6,].map(item => (
                <div key={item}>
                    {item > Math.floor(cont) ? <Star size={14} /> : <Star className="text-primary" size={14} />}
                </div>
            ))}
        </div>
    );
}

export default StarGrou;