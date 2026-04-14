import { h as useActor, i as useQuery, k as useQueryClient, l as useMutation, m as createActor } from "./index-DLRoGmhg.js";
function useWorkOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["workOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWorkOrders();
    },
    enabled: !!actor && !isFetching
  });
}
function useWorkOrder(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["workOrder", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getWorkOrder(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useCreateWorkOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createWorkOrder(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workOrders"] });
    }
  });
}
function useUpdateWorkOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateWorkOrder(input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["workOrders"] });
      queryClient.invalidateQueries({
        queryKey: ["workOrder", variables.id.toString()]
      });
    }
  });
}
export {
  useCreateWorkOrder as a,
  useWorkOrder as b,
  useUpdateWorkOrder as c,
  useWorkOrders as u
};
