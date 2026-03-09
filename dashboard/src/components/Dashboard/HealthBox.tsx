import HasuraHealthStatus from "@/components/HasuraHealthStatus"
import BlockStatus from "@/components/BlockStatus"
import InfoBox from "./InfoBox"

export const HealthBox = () => {
    return (
        <>
            <div className="flex flex-grid mr-4 ml-4 content-start border border-secondary">
                <div className="flex flex-col h-1/2 w-3/4 p-4">
                    <HasuraHealthStatus />
                    <BlockStatus />
                </div>
                <InfoBox />

            </div>
        </>
    )
}