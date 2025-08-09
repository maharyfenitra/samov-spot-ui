import { Terminal } from "@/lib/components"
export const Logs = () => {
    return <>
    <Terminal logs={[ {
        id: "",
        text: "Print",
        type: "success"
    }]}/>
    </>
}