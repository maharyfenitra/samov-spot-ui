import { PageTitle, Box } from "@/lib/components";
import { useDashboard } from "../hooks/useDashboard"
export const Dashboard = () => {
    const {}  = useDashboard();
    return <>
        <Box>
            <PageTitle label="Indicators config"/>
        </Box>
    </>
}