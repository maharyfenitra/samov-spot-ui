import { useGenericQuery } from "../useGenericQuery";
import { ModuleTypeMap } from "./types";

export const useGetOneQuery = <T extends keyof ModuleTypeMap>(
  module: T,
  id: number,
  params = {}
) => {
  return useGenericQuery(
    (data) => {
      const { data: dataResponse, ...rest } = data;
      return {
        data: (dataResponse?.data || null) as ModuleTypeMap[T],
        ...rest,
      };
    },

    `/${module}/${id}`,
    `details-of-${module}-${id}`,
    params
  );
};
