import { useGenericMutation } from "../../useGenericMutation"

export const useCreateOrSaveBacktestParameters = () => {
    return useGenericMutation("/save-backtest-parameters")
}