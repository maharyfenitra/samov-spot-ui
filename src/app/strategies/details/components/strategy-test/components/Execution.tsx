
import { PortfolioStatus } from "@/lib/components";
export const Execution = ({ portfolioStatus }: { portfolioStatus: any }) => {
  
  return <>
  <PortfolioStatus data={portfolioStatus}/>
  </>;
};
