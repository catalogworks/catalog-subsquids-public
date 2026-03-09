interface StatusBoxProps {
    status: string;
}

export const StatusBox = ({ status }: StatusBoxProps) => {
    return (
        <div className="flex flex-col items-center mx-4 my-8">
            <div className="box border border-secondary max-h-64">
                <div className="flex items-center justify-center h-1/2 p-4">
                    <h1 className="text-xl font-title font-bold tracking-tighter">status</h1>
                </div>
                <div className={`${status === "OK!" ? 'bg-secondary' : 'bg-red-400'} flex items-center justify-center h-1/2`}>
                    <h1 className="text-2xl font-title font-bold text-background tracking-tighter">{status}</h1>
                </div>
            </div>
        </div>
    )
}
