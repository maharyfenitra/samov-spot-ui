import { useGenericMutation } from "../useGenericMutation";
import { ModuleType } from "./type";

export const useUpdateMutation = (
  modules: ModuleType,
  id: number,
  method = "PUT"
) => {
  return useGenericMutation(`/${modules}/${id}`, method);
};
