
function ActiveOvarly({ active, onclike }: { active: boolean, onclike: () => void }) {
    return (
        <>
            {active &&
                <div onClick={onclike} className="w-full   h-screen fixed top-0 left-0 z-1  "></div>
            }
        </>
    );
}

export default ActiveOvarly;