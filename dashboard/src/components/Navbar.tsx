
export const Navbar = () => {
    return (
        <>
            <div className="fixed top-0 left-0 w-full h-16 bg-gradient-to-b from-secondary dark:from-black flex items-center  border border-secondary">
                <div className="w-half max-w-2xl flex items-center  text-sm font-mono p-4">
                    <h1 className="font-title font-bold text-4xl leading-none flex items-center text-center tracking-tighter text-white mix-blend-exclusion" style={{
                        letterSpacing: '-0.1em'

                    }}>
                        SQUIDWARD
                    </h1>
                </div>
            </div>
        </>
    )
}